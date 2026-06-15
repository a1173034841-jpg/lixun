# AI 健身软件-力训

力训是一款 AI 私教力量训练计划小程序。当前阶段先制作 HTML 移动端原型，验证微信登录占位、个人档案、我的健身房、AI 今日计划、动作库、训练记录、会员状态和个人中心数据回溯流程；确认后再迁移为微信小程序上线。

## 当前状态

- 首版 HTML 原型已进入可归档状态，当前预览地址为 `http://127.0.0.1:5191/prototype/`。
- 当前主数据源：`data/exercise_library_v2.csv`，约 2400 条动作。
- 回退数据源：`data/exercise_library_v1.csv`。
- 已建立 HTML 原型目录：`prototype/`。
- 已初始化 git 仓库。
- 原型已支持从 CSV 加载动作库。
- 原型已支持动作库搜索、筛选、分页加载和加入今日清单。
- 原型已支持确认计划、计划级完成记录和日历回溯。
- 原型已支持本地模拟微信登录，不再默认伪装为已登录；后续小程序迁移时替换为微信授权和云端会话。
- 原型已统一二级入口交互：宫格入口进入独立二级页面层，不再把内容挂载在宫格下方。
- MVP 方向已更新为 AI 私教计划工具：不做自由聊天，但计划生成、推荐解释、动作教学和训练总结必须贯穿主流程。
- HTML 原型使用 `localStorage`；小程序 MVP 使用微信登录和云端存储。

## 主入口

底部导航保留四个高频入口：

- 动作库。
- 生成计划。
- 记录。
- 个人中心。

二级内容统一收束在各主入口内。需要填写、编辑、查看明细的模块进入二级页面层，并提供明确返回，不在宫格下方就地堆叠。

## 主要文档

- `docs/00_项目总览.md`
- `docs/01_产品计划.md`
- `docs/01_需求文档.md`
- `docs/02_数据说明.md`
- `docs/03_开发文档.md`
- `docs/04_原型说明.md`
- `docs/05_移动端适配检查.md`
- `docs/06_缺陷修复计划.md`
- `docs/07_产品演进计划.md`
- `docs/08_v0.2大改蓝图.md`

## 原型预览

启动本地服务：

```powershell
python -m http.server 5191
```

访问：

```text
http://127.0.0.1:5191/prototype/
```

## 检查脚本

```powershell
node --check prototype\app.js
powershell -ExecutionPolicy Bypass -File scripts\check-doc-baseline.ps1
powershell -ExecutionPolicy Bypass -File scripts\check-prototype-flow.ps1
```

当前原型也可用浏览器手动验证：

- 未登录时右上角显示“微信登录”。
- 点击后出现微信授权卡片，可模拟登录或手机号绑定。
- 个人中心宫格进入二级页面层。
- 记录页“今日执行”进入真实执行台；无今日计划时提示先生成计划。

## 协作文档同步

`AGENTS.md`、`CLAUDE.md` 和 `docs/agent-instructions.md` 保持同步。

```powershell
powershell -ExecutionPolicy Bypass -File scripts/sync-agent-docs.ps1
```
