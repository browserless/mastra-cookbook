# Browserless × Mastra

Runnable TypeScript examples for the [Browserless](https://www.browserless.io/?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=intro) MCP server, using [`@mastra/mcp`](https://www.npmjs.com/package/@mastra/mcp).

Part of **[Browserless](https://www.browserless.io/?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=top-banner)**: real browsers for AI agents and automation, in our cloud or yours.

[Get a free API key](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=cta-api-key) · [Docs](https://docs.browserless.io/ai-integrations/mastra?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=cta-docs) · [Quickstart](#setup)

The hosted endpoint at `https://mcp.browserless.io/mcp` exposes its tools, auto-importable through Mastra's `MCPClient`. No partner package is needed. Each `browserless_agent` call is one-shot by default. Set `keepSessionAlive: true` on the first call, pass the returned `sessionId` on every later call, and close the browser when finished.

| | Stateless tools | Stateful tools |
|---|---|---|
| | `smartscraper`, `search`, `map`, `crawl`, `export`, `performance`, `function` | `agent`, `skill` |
| Use case | Single-shot scraping, research, data extraction | Multi-turn browser automation, multi-step browser flows with persistent browser state |

## Setup

Use Node.js 26.x for development (22.13+ and 24.x also work).

<details>
<summary><b>Node version details</b></summary>

Use Node.js **26.x** for development. `.node-version` selects the floating major
for compatible version managers; with nvm, run `nvm install 26 && nvm use 26`.
Node 22.x (22.13 or newer) and 24.x remain compatibility targets for customers
running these examples; this does not impose a new minimum runtime. Official Linux Node 26
binaries require `libatomic` (Debian/Ubuntu: `libatomic1`).

</details>

```bash
npm install
export BROWSERLESS_TOKEN=<your-token>
export ANTHROPIC_API_KEY=<your-key>
```

Get a Browserless token: [sign up for free](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=token).

## Scripts

| Script | What it shows | Tier |
|---|---|---|
| `quickstart.ts` | Connect, list tools, call `browserless_smartscraper` directly, run a Mastra `Agent` with stateless tools | 1 (stateless) |
| `research_agent.ts` | Multi-step search → scrape → summarize using stateless tools | 1 (stateless) |
| `browser_agent.ts` | Multi-turn `browserless_agent`: navigate → snapshot → click → re-snapshot → extract | 2 (stateful) |

## Run

```bash
npm run quickstart
npm run research
npm run browser
```

## Quick connect

```ts
import { MCPClient } from "@mastra/mcp";

const mcp = new MCPClient({
  servers: {
    browserless: {
      url: new URL("https://mcp.browserless.io/mcp"),
      requestInit: {
        headers: { Authorization: `Bearer ${process.env.BROWSERLESS_TOKEN}` },
      },
    },
  },
});

const tools = await mcp.listTools();
console.log(Object.keys(tools)); // tool names, namespaced as "browserless_browserless_*"
```

## Keeping a browser across calls

Each `browserless_agent` call is one-shot by default. Set `keepSessionAlive: true` on the first call, pass the returned `sessionId` on every later call, and close the browser when finished. The `sessionId` works across MCP connections, so this applies to Mastra, LangChain, and LlamaIndex. See sister cookbooks: [`browserless/browserless-langchain`](https://github.com/browserless/browserless-langchain), [`browserless/browserless-llamaindex`](https://github.com/browserless/browserless-llamaindex).

## Links

- Browserless MCP server setup: [docs.browserless.io/mcp/browserless-mcp-server/setup](https://docs.browserless.io/mcp/browserless-mcp-server/setup?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=docs)
- Mastra MCP package: [`@mastra/mcp`](https://github.com/mastra-ai/mastra/tree/main/packages/mcp)
- Mastra docs: [mastra.ai/docs](https://mastra.ai/docs)

## More from Browserless

- [`browserless`](https://github.com/browserless/browserless): headless browsers for Puppeteer and Playwright, in Docker or our cloud.
- [`browserless-mcp`](https://github.com/browserless/browserless-mcp): give any AI agent a real browser through the Model Context Protocol.
- [`browserless-cli`](https://github.com/browserless/browserless-cli): turn logins from your local browser into reusable cloud profiles, from your terminal.
- [`bap-py`](https://github.com/browserless/bap-py): Python client for the Browser Automation Protocol (BAP).
- Other plugins: [Claude Code](https://github.com/browserless/claude-plugin), [Cursor](https://github.com/browserless/cursor-mcp-plugin), [Gemini CLI](https://github.com/browserless/gemini-extension), [n8n](https://github.com/browserless/n8n-nodes-browserless-api), [Dify](https://github.com/browserless/dify-plugin).
- Other framework examples: [LangChain](https://github.com/browserless/browserless-langchain), [LlamaIndex](https://github.com/browserless/browserless-llamaindex), [Agno](https://github.com/browserless/browserless-agno).
- [All repositories](https://github.com/browserless)

[YouTube](https://www.youtube.com/@browserless) · [Blog](https://www.browserless.io/blog?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=footer) · [Changelog](https://www.browserless.io/changelog?utm_source=github&utm_medium=referral&utm_campaign=mastra-cookbook&utm_content=footer) · [Status](https://status.browserless.io/) · [X](https://x.com/browserless) · [LinkedIn](https://www.linkedin.com/company/browserless)
