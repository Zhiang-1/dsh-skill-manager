import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import { ZH_DESCRIPTIONS } from './localized-descriptions.js'

export const name = 'dsh-skill-manager'
export const inject = ['webServer', 'connection', 'connection.authentication', 'agents', 'skills', 'workingDirectory']

const ROUTE = '/skill-manager/api'
const MAX_BODY = 64 * 1024
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const STUB_PROVIDER = 'dsh-skill-manager'
const RESERVED = new Set(['__proto__', 'constructor', 'prototype'])
const text = (v) => (typeof v === 'string' ? v.trim() : '')
const cleanPath = (v) => text(v).replace(/^"(.*)"$/, '$1').trim()
const envPath = (key, fallback) => (process.env[key] ? path.resolve(process.env[key]) : fallback)
const nameOf = (skill) => String(skill.name)

class UserError extends Error {}

function isInside(parent, candidate) {
  const rel = path.relative(path.resolve(parent), path.resolve(candidate))
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel)
}

function skillDirectory(skillPath) {
  if (typeof skillPath !== 'string' || !skillPath) return undefined
  const resolved = path.resolve(skillPath)
  return path.basename(resolved).toLowerCase() === 'skill.md' ? path.dirname(resolved) : resolved
}

function parseFrontmatter(input) {
  const normalized = String(input).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const front = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(normalized)?.[1] ?? ''
  const field = (key) => new RegExp(`^${key}:[ \\t]*(.+?)[ \\t]*$`, 'm').exec(front)?.[1]?.replace(/^(['"])([\s\S]*)\1$/, '$2').trim()
  return {
    name: field('name'),
    description: field('description') || '',
    descriptionZh: field('description_zh') || field('descriptionZh') || field('description-zh') || '',
  }
}

function normalizeState(raw) {
  const out = { version: 2, enabledBySession: {} }
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw.enabledBySession : null
  if (!source || typeof source !== 'object' || Array.isArray(source)) return out
  for (const [session, names] of Object.entries(source)) {
    if (!session || RESERVED.has(session) || !Array.isArray(names)) continue
    const unique = [...new Set(names.filter((n) => typeof n === 'string' && n.length > 0 && n.length <= 200))]
    if (unique.length) out.enabledBySession[session] = unique
  }
  return out
}

const readManifest = (skillName) => ({
  name: skillName,
  description: '已由 Skill Manager 在当前对话中关闭。',
  content: '',
  invocation: { modelInvocable: false, userInvocable: false },
  provider: STUB_PROVIDER,
})

function writeJson(res, status, value) {
  const body = JSON.stringify(value)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store, max-age=0',
    'content-length': Buffer.byteLength(body),
  })
  res.end(body)
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw new UserError('请求内容过大')
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
  } catch {}
  throw new UserError('请求内容不是有效的 JSON 对象')
}

export function apply(ctx) {
  const dshHome = envPath('DSH_HOME', path.join(os.homedir(), '.dsh'))
  const dataDir = envPath('DSH_SKILL_MANAGER_DATA_DIR', path.join(dshHome, 'skill-manager'))
  const skillsRoot = path.join(dshHome, 'skills')
  const stateFile = path.join(dataDir, 'state.json')
  const logger = ctx.logger ?? console
  const warn = (...args) => logger.warn?.('[dsh-skill-manager]', ...args)
  let state = normalizeState(null), gateChain = Promise.resolve(), disposed = false, syncTimer
  let fence = () => { throw new Error('connection admission requires the injected authentication provider') }
  let catalogComplete = true
  const gates = new Map(), catalog = new Map(), globalNames = new Set(), zhCache = new Map()

  ctx.inject(['connection.authentication'], ({ connection }) => {
    fence = (req) => {
      const result = connection.admit.call(connection, req)
      return !(result !== null && typeof result === 'object' && 'rejection' in result)
    }
  })

  const ready = (async () => {
    try { state = normalizeState(JSON.parse(await fs.readFile(stateFile, 'utf8'))) }
    catch (error) {
      if (error?.code === 'ENOENT') return
      warn('state file could not be read; starting with an empty state', error)
      await fs.rename(stateFile, `${stateFile}.corrupt-${Date.now()}.bak`).catch(() => {})
    }
  })()

  async function persist() {
    await fs.mkdir(dataDir, { recursive: true })
    const temp = `${stateFile}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
    try { await fs.writeFile(temp, JSON.stringify(state, null, 2), 'utf8'); await fs.rename(temp, stateFile) }
    finally { await fs.rm(temp, { force: true }).catch(() => {}) }
  }

  function exclusive(task) {
    const next = gateChain.then(task, task)
    gateChain = next.then(() => undefined, () => undefined)
    return next
  }

  function queue(task, label) {
    void exclusive(async () => { await ready; if (!disposed) await task() }).catch((error) => warn(label, error))
  }

  function rememberSkill(skill) {
    if (!skill || typeof skill.name !== 'string' || skill.provider === STUB_PROVIDER) return false
    catalog.set(skill.name, skill)
    return true
  }

  async function lookupFor(agent) {
    try {
      const signal = AbortSignal.timeout(3000), workingDirectory = ctx.workingDirectory
      if (workingDirectory?.host && workingDirectory?.ensure) {
        const host = workingDirectory.host(agent.session)
        if (host !== undefined) return { cwd: host.cwd, host: host.id, signal, scope: agent }
        return { cwd: await workingDirectory.ensure(agent, signal), signal, scope: agent }
      }
    } catch (error) { warn('could not resolve the working directory while reading skills', error) }
    return { scope: agent }
  }

  async function observeAgent(agent) {
    const list = await ctx.skills.list(await lookupFor(agent))
    const skills = Array.isArray(list) ? list : []
    for (const skill of skills) rememberSkill(skill)
    return skills
  }

  async function refreshCatalog() {
    const seen = new Set(), global = new Set()
    catalogComplete = true
    try {
      const list = await ctx.skills.list({})
      for (const skill of Array.isArray(list) ? list : []) {
        if (!rememberSkill(skill)) continue
        const skillName = nameOf(skill)
        seen.add(skillName); global.add(skillName); globalNames.add(skillName)
      }
    } catch (error) { catalogComplete = false; warn('could not read the global skill catalog', error) }
    for (const agent of ctx.agents.list()) {
      if (!agent || typeof agent.id !== 'string') continue
      try {
        for (const skill of await observeAgent(agent)) {
          const skillName = nameOf(skill)
          // A hidden preset exposes only our stub. Keep real global skills from the
          // unscoped scan, so a stale stub cannot keep a deleted skill alive.
          if (skill.provider !== STUB_PROVIDER || (catalog.has(skillName) && !globalNames.has(skillName))) seen.add(skillName)
        }
      } catch (error) { warn(`could not read skills for conversation ${agent.id}`, error) }
    }
    if (catalogComplete) globalNames.forEach((skillName) => { if (!global.has(skillName)) globalNames.delete(skillName) })
    else globalNames.forEach((skillName) => seen.add(skillName))
    for (const skillName of [...catalog.keys()]) if (!seen.has(skillName)) { catalog.delete(skillName); globalNames.delete(skillName) }
    return [...catalog.values()].sort((a, b) => nameOf(a).localeCompare(nameOf(b)))
  }

  function publicSkill(skill) {
    const dir = skillDirectory(skill.path), installed = dir !== undefined && isInside(skillsRoot, dir), invocation = skill.invocation ?? {}
    return {
      name: nameOf(skill),
      description: typeof skill.description === 'string' ? skill.description : '',
      descriptionZh: '',
      origin: installed ? 'installed' : 'builtin',
      source: typeof skill.source === 'string' ? skill.source : 'unknown',
      provider: typeof skill.provider === 'string' ? skill.provider : '',
      path: typeof skill.path === 'string' ? skill.path : null,
      canUninstall: installed,
      invocation: { modelInvocable: invocation.modelInvocable !== false, userInvocable: invocation.userInvocable !== false },
    }
  }

  async function localizedDescription(skill, origin) {
    if (origin !== 'installed') return Object.hasOwn(ZH_DESCRIPTIONS, skill.name) ? ZH_DESCRIPTIONS[skill.name] : ''
    const dir = skillDirectory(skill.path)
    if (!dir) return ''
    const manifest = path.join(dir, 'SKILL.md')
    try {
      const stat = await fs.stat(manifest), cached = zhCache.get(manifest)
      if (cached?.mtimeMs === stat.mtimeMs && cached.size === stat.size) return cached.zh
      const zh = parseFrontmatter(await fs.readFile(manifest, 'utf8')).descriptionZh
      zhCache.set(manifest, { mtimeMs: stat.mtimeMs, size: stat.size, zh })
      return zh
    } catch { return '' }
  }

  async function buildPayload(list = null) {
    const skills = await Promise.all((list ?? await refreshCatalog()).map(async (source) => {
      const skill = publicSkill(source)
      skill.descriptionZh = await localizedDescription(source, skill.origin)
      return skill
    }))
    const enabledBySession = Object.fromEntries(Object.entries(state.enabledBySession).map(([session, names]) => [session, [...names]]))
    return { skills, enabledBySession, skillsRoot }
  }

  function disposeEntry(entry) {
    for (const dispose of entry.disposers.values()) { try { dispose?.() } catch {} }
    entry.disposers.clear()
  }

  function dropGate(id, expected) {
    const entry = gates.get(id)
    if (!entry || (expected && entry.agent !== expected)) return
    gates.delete(id)
    disposeEntry(entry)
  }

  async function syncAgent(agent) {
    if (disposed || !agent || typeof agent.id !== 'string') return
    // Read the scoped service through ctx.get(); accessing it on another context
    // directly would request Cordis injection on that context.
    const scopedSkills = typeof agent.ctx?.get === 'function' ? agent.ctx.get('skills') : agent.ctx?.skills
    if (!scopedSkills?.register) return
    let entry = gates.get(agent.id)
    if (entry && entry.agent !== agent) { gates.delete(agent.id); disposeEntry(entry); entry = undefined }
    const raw = await observeAgent(agent)
    if (disposed || ctx.agents.get(agent.id) !== agent) return
    const enabled = new Set(state.enabledBySession[agent.id] ?? [])
    const available = new Set(raw.filter((s) => s.provider !== STUB_PROVIDER || catalog.has(nameOf(s))).map(nameOf))
    // New conversations start closed: every skill not explicitly enabled gets a
    // provider stub in this agent's own skill layer.
    const wanted = new Set([...available].filter((skillName) => !enabled.has(skillName)))
    if (wanted.size === 0 && !entry) return
    if (!entry) { entry = { agent, disposers: new Map() }; gates.set(agent.id, entry) }
    for (const [skillName, dispose] of [...entry.disposers]) {
      if (wanted.has(skillName)) continue
      entry.disposers.delete(skillName)
      try { dispose?.() } catch {}
    }
    for (const skillName of wanted) {
      if (entry.disposers.has(skillName)) continue
      if (disposed || ctx.agents.get(agent.id) !== agent) break
      try {
        const dispose = await scopedSkills.register(readManifest(skillName))
        if (typeof dispose !== 'function') continue
        if (disposed || gates.get(agent.id) !== entry) { try { dispose() } catch {} }
        else entry.disposers.set(skillName, dispose)
      } catch (error) { warn(`could not gate ${skillName} in ${agent.id}`, error) }
    }
    if (entry.disposers.size === 0) gates.delete(agent.id)
  }

  async function syncAllAgents() {
    for (const [id, entry] of [...gates]) if (ctx.agents.get(id) !== entry.agent) dropGate(id)
    for (const agent of ctx.agents.list()) { if (disposed) return; await syncAgent(agent) }
  }

  const resync = async () => {
    const list = await refreshCatalog(), names = new Set(list.map(nameOf))
    let changed = false
    if (catalogComplete) {
      for (const [session, enabled] of Object.entries(state.enabledBySession)) {
        const kept = enabled.filter((skillName) => names.has(skillName))
        if (kept.length === enabled.length) continue
        changed = true
        if (kept.length) state.enabledBySession[session] = kept; else delete state.enabledBySession[session]
      }
    }
    if (changed) await persist().catch((error) => warn('could not persist pruned state', error))
    await syncAllAgents()
  }
  function scheduleSync() {
    if (disposed) return
    clearTimeout(syncTimer)
    syncTimer = setTimeout(() => { syncTimer = undefined; queue(resync, 'automatic skill sync failed') }, 120)
  }

  ctx.on('agent/created', ({ agent }) => queue(() => syncAgent(agent), 'agent sync failed'))
  ctx.on('agent/disposed', ({ agent }) => {
    const id = agent?.id
    if (typeof id === 'string') queue(() => dropGate(id, agent), 'agent cleanup failed')
  })
  ctx.on('skills/change', scheduleSync)
  ctx.effect(() => () => {
    disposed = true
    clearTimeout(syncTimer)
    for (const id of [...gates.keys()]) dropGate(id)
  })
  queue(resync, 'initial agent sync failed')

  async function setEnabled(sessionId, skillName, enabled) {
    sessionId = text(sessionId); skillName = text(skillName)
    if (!sessionId || sessionId.length > 200 || RESERVED.has(sessionId)) throw new UserError('缺少或无效的对话标识')
    if (!skillName) throw new UserError('缺少技能名称')
    if (typeof enabled !== 'boolean') throw new UserError('enabled 必须是布尔值')
    const list = await refreshCatalog()
    if (!list.some((skill) => nameOf(skill) === skillName)) throw new UserError(`找不到已安装的技能：${skillName}`)
    const names = new Set(state.enabledBySession[sessionId] ?? [])
    if (enabled) names.add(skillName); else names.delete(skillName)
    const previous = state.enabledBySession[sessionId]
    if (names.size) state.enabledBySession[sessionId] = [...names]; else delete state.enabledBySession[sessionId]
    try { await persist() }
    catch (error) {
      if (previous) state.enabledBySession[sessionId] = previous; else delete state.enabledBySession[sessionId]
      throw error
    }
    const agent = ctx.agents.get(sessionId)
    if (agent) await syncAgent(agent)
    return buildPayload(list)
  }

  async function waitCatalog(predicate, timeout = 3000) {
    const deadline = Date.now() + timeout
    for (;;) {
      const list = await refreshCatalog(), refreshed = predicate(list)
      if (refreshed || Date.now() >= deadline) return { list, refreshed }
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
  }

  async function installSkill(sourcePath) {
    sourcePath = cleanPath(sourcePath)
    if (!sourcePath) throw new UserError('请输入 Skill 的文件夹路径（也可以直接填 SKILL.md 的路径）')
    const input = path.resolve(sourcePath)
    const stat = await fs.stat(input).catch(() => { throw new UserError(`找不到这个路径：${sourcePath}`) })
    let source = input
    if (stat.isFile()) {
      if (path.basename(source).toLowerCase() !== 'skill.md') throw new UserError('文件路径需要指向 SKILL.md，或者直接填写 Skill 文件夹')
      source = path.dirname(source)
    } else if (!stat.isDirectory()) throw new UserError('这个路径既不是文件夹，也不是 SKILL.md')
    if (source === path.resolve(skillsRoot) || isInside(skillsRoot, source)) throw new UserError('这个文件夹已经位于当前 Skill 库里，无需重复安装')
    if (isInside(source, skillsRoot)) throw new UserError('不能安装包含当前 Skill 库的上级文件夹，请直接选择具体的 Skill 文件夹')
    let manifestText
    try { manifestText = await fs.readFile(path.join(source, 'SKILL.md'), 'utf8') } catch { throw new UserError('这个文件夹里没有找到 SKILL.md') }
    const manifest = parseFrontmatter(manifestText)
    if (!manifest.name) throw new UserError('SKILL.md 的头部缺少 name 字段')
    if (manifest.name.length > 64 || !SKILL_NAME.test(manifest.name)) throw new UserError('SKILL.md 的 name 需要是小写字母、数字和单个连字符，最长 64 个字符，例如 my-skill')
    if ((await refreshCatalog()).some((skill) => nameOf(skill) === manifest.name)) throw new UserError(`已存在同名技能「${manifest.name}」，请先卸载它，或修改 SKILL.md 的 name`)
    await fs.mkdir(skillsRoot, { recursive: true })
    const target = path.join(skillsRoot, manifest.name)
    try { await fs.access(target); throw new UserError(`目标文件夹已存在：${manifest.name}`) }
    catch (error) { if (error instanceof UserError) throw error; if (error?.code !== 'ENOENT') throw error }
    const temp = path.join(skillsRoot, `.skill-manager-${process.pid}-${crypto.randomBytes(6).toString('hex')}`)
    try { await fs.cp(source, temp, { recursive: true, force: false, errorOnExist: false }); await fs.rename(temp, target) }
    catch (error) {
      await fs.rm(temp, { recursive: true, force: true }).catch(() => {})
      throw new UserError(`复制 Skill 失败：${error?.message ?? error}`)
    }
    const waited = await waitCatalog((list) => list.some((skill) => nameOf(skill) === manifest.name))
    if (waited.refreshed) await syncAllAgents()
    return {
      ...(await buildPayload(waited.list)),
      notice: waited.refreshed ? `已安装「${manifest.name}」` : `已复制「${manifest.name}」，目录监听还在刷新，请稍等片刻后点刷新`,
    }
  }

  async function uninstallSkill(skillName) {
    skillName = text(skillName)
    if (!skillName) throw new UserError('缺少技能名称')
    const list = await refreshCatalog(), skill = list.find((item) => nameOf(item) === skillName)
    if (!skill) throw new UserError(`找不到已安装的技能：${skillName}`)
    const dir = skillDirectory(skill.path)
    if (!dir || !isInside(skillsRoot, dir)) throw new UserError('这个 Skill 由 DSH 或项目提供，不是从这里安装的，因此不能卸载')
    try { await fs.rm(dir, { recursive: true, force: false, maxRetries: 3, retryDelay: 120 }) }
    catch (error) { if (error?.code !== 'ENOENT') throw error }
    catalog.delete(skillName)
    const waited = await waitCatalog((items) => !items.some((item) => nameOf(item) === skillName))
    for (const [session, names] of Object.entries(state.enabledBySession)) {
      const next = names.filter((skill) => skill !== skillName)
      if (next.length) state.enabledBySession[session] = next; else delete state.enabledBySession[session]
    }
    await persist()
    await syncAllAgents()
    return {
      ...(await buildPayload(waited.list)),
      notice: waited.refreshed ? `已卸载「${skillName}」` : `已删除「${skillName}」的文件，目录监听还在刷新`,
    }
  }

  const actions = {
    async state() { const list = await refreshCatalog(); await syncAllAgents(); return buildPayload(list) },
    toggle: (body) => setEnabled(body.sessionId, body.skillName, body.enabled),
    install: (body) => installSkill(body.sourcePath),
    uninstall: (body) => uninstallSkill(body.skillName),
  }

  const handler = async (req, res) => {
    let allowed = false
    try { allowed = fence(req) } catch {}
    if (!allowed) return writeJson(res, 403, { ok: false, error: '当前连接没有访问此接口的权限' })
    if (req.method !== 'POST') return writeJson(res, 405, { ok: false, error: '只支持 POST 请求' })
    let body
    try { body = await readBody(req) }
    catch (error) { return writeJson(res, error instanceof UserError ? 400 : 500, { ok: false, error: error?.message ?? '无法读取请求' }) }
    const pathname = new URL(req.url ?? '/', 'http://localhost').pathname
    const action = pathname.startsWith(`${ROUTE}/`) ? pathname.slice(ROUTE.length + 1) : ''
    const task = Object.hasOwn(actions, action) ? actions[action] : null
    if (!task) return writeJson(res, 404, { ok: false, error: '未知操作' })
    try {
      await ready
      const payload = await exclusive(() => task(body))
      writeJson(res, 200, { ok: true, ...payload })
    } catch (error) {
      if (error instanceof UserError) writeJson(res, 400, { ok: false, error: error.message })
      else { warn('API error', error); writeJson(res, 500, { ok: false, error: '操作失败，请查看 DSH 日志或重试' }) }
    }
  }

  ctx.effect(() => ctx.webServer.register({ auth: 'anonymous', kind: 'prefix', path: ROUTE, handler }), 'dsh-skill-manager: API')
}

export const __internals = { parseFrontmatter, normalizeState, isInside, skillDirectory }
