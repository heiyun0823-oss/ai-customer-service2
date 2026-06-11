# 晓多智能客服 Agent

## 项目概览
女装电商售后咨询智能客服，支持退换货申请、物流进度查询、尺码推荐三个核心意图，具备多轮对话追问能力和兜底回复策略。

## 技术栈
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript 5
- **UI**: shadcn/ui + Tailwind CSS 4
- **LLM**: coze-coding-dev-sdk (doubao-seed-2-0-lite-260215)
- **流式输出**: SSE 协议 + ReadableStream

## 核心文件
| 文件 | 说明 |
|------|------|
| `src/lib/intents.ts` | 意图定义、问法示例、回复模板、系统提示词 |
| `src/app/api/chat/route.ts` | 聊天 API (SSE 流式输出) |
| `src/components/chat-panel.tsx` | 对话界面组件 |
| `src/components/intents-panel.tsx` | 意图配置展示组件 |
| `src/components/templates-panel.tsx` | 回复模板展示组件 |
| `src/app/page.tsx` | 主页面 (Tab 切换) |

## 开发命令
- `pnpm dev` — 开发环境
- `pnpm build` — 构建
- `pnpm ts-check` — 类型检查
- `pnpm lint` — 代码检查

## 设计规范
- 配色：玫瑰金 `#C4836A` 为主色，暖珊瑚 `#E8957A` 为强调色
- 背景：奶白 `#FAF8F6`
- 交互：SSE 流式打字机效果，快捷问题按钮

## API 接口
- `POST /api/chat` — 智能对话接口 (SSE 流式)
  - 请求: `{ messages: [{ role: "user"|"assistant", content: string }] }`
  - 响应: SSE 事件流，每条 `data: {"content": "..."}`，结束 `data: [DONE]`
