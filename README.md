# Skills 可视化管理面板

一个面向 DeepSeek Harness 的本地插件：在左侧栏增加 **Skills** 入口，用卡片面板统一管理 DSH 自带的 Skill 和你自己安装的 Skill，并按对话控制每个 Skill 是否真正可用。

## 功能

- **集中查看**：读取 DSH 的完整 Skill 目录，显示技能名称、简介和来源；支持搜索，以及按“全部 / DSH 自带 / 我安装的 / 已开启 / 已关闭”筛选。
- **区分来源**：面板顶部同时统计发现总数、DSH 自带数量和你自己安装的数量。自带技能标注“DSH 自带”，并保留系统、内置、运行时、用户预置等子类；通过本插件安装到个人 Skill 库的标注“我安装的”。只有后者可以卸载。
- **中文详情**：DSH 自带技能展示内置的中文描述，卡片和详情都生效。自己安装的技能可以在 `SKILL.md` 的 frontmatter 中写 `description_zh: 中文说明`，面板会优先显示中文并自动跟随文件更新；没写时回退显示原始 `description`。
- **按对话开关**：卡片右侧的开关只管“当前选中的对话”；也可以打开技能详情，在对话清单里勾选允许使用该 Skill 的对话。
- **真实生效**：关闭某个 Skill 后，它不会出现在该对话的 Skill 工具清单里，也不能通过 `skill` 工具加载；其他对话不受影响。
- **安装 Skill**：点击右上角“安装 Skill”，填写本地 Skill 文件夹（或其中的 `SKILL.md`）路径。插件把整个文件夹复制到个人 Skill 库，原文件夹不会被移动或修改。
- **卸载二次确认**：卸载入口只放在技能详情底部；点击后还要在确认框中再次确认。取消不会删除内容。卸载会删除插件管理的本地安装副本，并从所有对话的启用清单中移除。
- **不会误删自带技能**：DSH 自带、项目提供以及不在个人 Skill 库中的技能可以开关，但不会显示卸载入口。
- **默认不启用**：新对话默认关闭全部 Skill；新安装的 Skill 也不会自动启用，由你在需要的对话中手动打开。
- **自动刷新与持久化**：Skill 目录、安装和卸载状态会自动刷新；对话开关保存在本地，重启后保留。

## 当前安装位置

- 源码：`D:\DeepSeek Harness\Project\Routine\skill-manager`
- 运行中的 desktop profile：
  `C:\Users\Lenovo\.dsh\profiles\desktop\node_modules\dsh-skill-manager`
- 个人 Skill 库：`C:\Users\Lenovo\.dsh\skills`
- 开关状态：`C:\Users\Lenovo\.dsh\skill-manager\state.json`

## 使用

1. 重启 DSH 后，左侧栏会出现 **Skills**。
2. 点击进入面板，右上角可以选择当前要设置的对话。
3. 卡片上的开关决定该 Skill 是否在选中的对话中可用。
4. 点击“详情”可以查看完整说明、路径、各对话启用情况；可卸载的技能在详情底部有“卸载此 Skill…”，点击后还需“确认卸载”。
5. 点击“安装 Skill”，填写本地 Skill 文件夹路径即可复制进个人 Skill 库。

## 开发与验证

插件入口是 `lib/index.js`（Host 服务、HTTP API、文件安装与卸载、按 Agent 的 Skill 层屏蔽），浏览器交互部分在 `lib/client.js`，自带技能的中文描述在 `lib/localized-descriptions.js`。

本地测试脚本位于工作区 `.dev/test-skill-manager.mjs`：

```powershell
node .dev/test-skill-manager.mjs
```

测试覆盖来源分类（自带 / 我安装的）、中文描述映射与 `description_zh` 回退、默认关闭、按对话白名单、按 Agent 层隔离、目录动态刷新、安装校验（重复、上级目录、非法输入）、写入失败回滚、外部删除后的陈旧状态清理、开关持久化、卸载以及 HTTP 状态码。
