// Chinese summaries for the skills that ship with this DSH setup.
// Personal skills are never matched by this table: they can provide their own
// `description_zh` frontmatter field, or simply use a Chinese description.
export const ZH_DESCRIPTIONS = Object.freeze({
  'brainstorming': '进行任何创造性工作（开发功能、构建组件、新增能力或修改行为）前必须使用。先探索用户意图、需求与设计，再进入实现。',
  'computer-use': '在调用任何 CUA 工具前必须完整阅读并遵循本 Skill，包括查询能力、读取无障碍信息、截图、操作应用或窗口及发送输入。规定如何减少打扰、处理失败、取得用户批准并保护隐私；如果无法读取本 Skill，请停止使用 CUA。',
  'diagnose-windows-sandbox-acl': 'Windows 上遇到意外的 DSH 沙箱访问拒绝时使用：工作区写入或列目录失败，或原本可读的路径无法读取。随附命令会检查该路径及每一级父目录，并在同一次运行中修复已证实的 ACL 问题。由正常沙箱限制导致的拒绝不需要修复 ACL。',
  'dispatching-parallel-agents': '需要同时处理 2 个以上彼此独立、不共享状态且没有先后依赖的任务时使用。',
  'dsh-doc': '需要了解 DeepSeek Harness（DSH）本身时使用，例如当前安装版本中的功能、设置、插件、智能体预设、工具或 Cordis API 如何工作；也可在用户要求设计、审查、构建、安装、启用或调试 DSH 插件、插件包、MCP 连接、智能体预设、插件图标或详情页、DSH 工具定义或 Skill，以及将插件或配置档案升级到新版 DSH 时使用。加载本 Skill 不会授予修改文件或配置档案的权限。',
  'dsh-market-install-card': '在回答中推荐 dsh-market 的社区插件时，在下方提供一张可点击的社区插件安装卡片。',
  'dsh-upgrade-plugin': 'DSH 升级后已安装插件停止加载时使用；也适用于需要查找、修复、重新启用、升级或检查配置档案中的插件与当前 DSH 版本兼容性的场景。',
  'executing-plans': '已有一份书面实施计划，需要带着审查检查点在单独会话中执行时使用。',
  'finishing-a-development-branch': '实现完成、所有测试通过，需要决定如何整合工作成果时使用：通过给出合并、创建 PR 或清理等结构化选项，指导开发工作的收尾。',
  'office': '创建、读取、编辑并校验 Word、PowerPoint 和 Excel 文件；渲染 Office 文件和 PDF，进行格式转换或重新计算。请先加载本 Skill，以启用 document_render、document_convert 和 document_recalculate。',
  'official-plugins': '当用户询问如何在这个应用里做某件事、应用是否具备某能力，或指出某能力缺失、应当调整时，检查 DSH 的插件：涉及输入、思考或标题显示、会话搜索、终端、工作树、桌面控制、自动化、访问权限、审批、徽标或签名、插件源；也适用于任务需要飞书、企业微信、钉钉、腾讯会议、Notion、腾讯文档或 Linear。即使是在 DSH 仓库中讨论，也不算要求开发 DSH。读取文件前先加载本 Skill。不适用于其他任务或转述的愿望。',
  'personalized-pages': '当用户要求在这个应用中提供一个页面、标签页、面板、工具或界面（即使只用一次），希望保留、稍后回访或更新某内容，需要在回答中展示会变化的数据，或希望实时查看此应用自身数据（会话、任务、日志、工作区）时，规划一个可选的页面或小工具。读取任何文件或源码前先加载本 Skill，它会说明如何提交方案。不适用于用户明确要求的文件或代码、普通回答、关于现有功能的问题、转述的愿望或已被拒绝的提议。',
  'receiving-code-review': '收到代码审查反馈、准备采纳建议前使用，尤其当反馈含义不清或技术上值得商榷时。要求以技术严谨性和实际验证为准，而不是表面同意或盲目照做。',
  'requesting-code-review': '完成任务、实现较大功能或准备合并前，需要验证工作是否满足要求时使用。',
  'subagent-driven-development': '在当前会话中执行包含独立任务的实施计划时使用。',
  'systematic-debugging': '遇到任何缺陷、测试失败或异常行为时，在提出修复方案前使用。',
  'test-driven-development': '实现任何功能或修复缺陷前，在编写实现代码之前使用。',
  'using-git-worktrees': '开始需要与当前工作区隔离的功能开发，或执行实施计划前使用：确保存在一个隔离的工作区，优先使用原生工具，必要时回退到 git worktree。',
  'using-superpowers': '开始任何对话时使用：确立查找和使用 Skill 的方式，要求在任何回应（包括澄清问题）前调用 Skill 工具。',
  'verification-before-completion': '准备声称工作已完成、已修复或已通过，或提交代码、创建 PR 之前使用。要求运行验证命令并确认输出后再作成功声明；始终以证据为先。',
  'writing-plans': '已经有多步骤任务的规格说明或需求，在开始改代码前使用。',
  'writing-skills': '创建新 Skill、编辑现有 Skill，或在部署前验证 Skill 是否有效时使用。',
})
