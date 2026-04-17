# Cloudflare AI Chat

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/codepowering/chordasight-web3-music-cover-generation-platform)

A full-stack, real-time AI chat application built on Cloudflare Workers. Features multi-session conversations, streaming responses, tool calling (weather, web search, MCP tools), and a modern React frontend with dark mode support.

## ✨ Key Features

- **AI-Powered Chat**: Supports multiple models (Gemini 2.5 Flash/Pro, etc.) via Cloudflare AI Gateway
- **Session Management**: Create, list, update, and delete chat sessions with automatic title generation
- **Streaming Responses**: Real-time message streaming for natural conversation flow
- **Tool Integration**: Built-in tools for weather, web search, and extensible MCP (Model Context Protocol) support
- **Modern UI**: Responsive design with shadcn/ui components, Tailwind CSS, and theme toggle
- **Type-Safe**: Full TypeScript coverage for frontend and Workers
- **Production-Ready**: Error handling, logging, CORS, and Cloudflare best practices

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Sonner (toasts)
- **Backend**: Cloudflare Workers, Hono, Durable Objects (Agents SDK), OpenAI SDK
- **AI**: Cloudflare AI Gateway (OpenAI-compatible), SerpAPI (web search)
- **State**: Immer, Zustand, React Query
- **UI/UX**: Lucide icons, Framer Motion, Headless UI, Radix UI
- **Build Tools**: Bun, Wrangler, esbuild

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed
- [Cloudflare CLI (Wrangler)](https://developers.cloudflare.com/workers/wrangler/install/) installed
- Cloudflare account with AI Gateway configured (see Deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd chordasight-llzmok_jt0kdjtsfcm3y4
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure environment variables in `wrangler.jsonc`:
   - `CF_AI_BASE_URL`: Your Cloudflare AI Gateway URL (e.g., `https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai`)
   - `CF_AI_API_KEY`: Your Cloudflare API token
   - `SERPAPI_KEY`: SerpAPI key for web search (optional)

4. Generate Worker types:
   ```bash
   bun run cf-typegen
   ```

### Development

Start the development server:
```bash
bun dev
```

- Frontend: http://localhost:3000 (Vite HMR)
- API: http://localhost:8787 (Wrangler dev)

Open `http://localhost:3000` in your browser. Create a new chat session, send messages, and switch models!

### Usage Examples

- **New Chat**: POST `/api/sessions` with `{ "firstMessage": "Hello!" }`
- **Send Message**: POST `/api/chat/{sessionId}/chat` with `{ "message": "What's the weather in London?", "model": "google-ai-studio/gemini-2.5-flash", "stream": true }`
- **List Sessions**: GET `/api/sessions`
- **Delete Session**: DELETE `/api/sessions/{sessionId}`

All routes are documented in `worker/userRoutes.ts`.

## ☁️ Deployment

1. Build the frontend:
   ```bash
   bun run build
   ```

2. Deploy to Cloudflare:
   ```bash
   bun run deploy
   ```

   This deploys both Workers (backend) and Pages (frontend assets).

3. Configure bindings in Cloudflare Dashboard:
   - Update `wrangler.jsonc` vars with production values
   - Set up Durable Objects migrations if needed

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/codepowering/chordasight-web3-music-cover-generation-platform)

**Pro Tip**: Use Cloudflare Pages for frontend + Workers for API (automatic with `assets` config).

## 🧪 Testing & Linting

- Lint: `bun run lint`
- Type check: `bun tsc --noEmit`
- Preview production build: `bun run preview`

## 📚 Extending the App

### Frontend
- Add pages to `src/pages/`
- Use shadcn/ui components (pre-installed)
- Extend `src/lib/chat.ts` for custom hooks

### Backend
- Add routes in `worker/userRoutes.ts`
- Extend tools in `worker/tools.ts`
- Add MCP servers in `worker/mcp-client.ts`
- Customize AI prompt in `worker/chat.ts`

### Custom Agents
Modify `worker/agent.ts` and register new Durable Objects in `wrangler.jsonc`.

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/)
- Found a bug? [Open an issue](https://github.com/yourusername/chordasight-llzmok_jt0kdjtsfcm3y4/issues)

Built with ❤️ for the Cloudflare developer community.