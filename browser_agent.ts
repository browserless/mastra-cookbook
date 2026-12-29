/**
 * Tier 2 — multi-turn browser agent.
 *
 * Each browserless_agent call is one-shot by default. Set keepSessionAlive
 * on the first call, pass the returned sessionId on later calls, and close
 * the browser when finished.
 */
import { Agent } from "@mastra/core/agent";
import { MCPClient } from "@mastra/mcp";
import { anthropic } from "@ai-sdk/anthropic";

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

const allTools = await mcp.listTools();
console.log(`Loaded ${Object.keys(allTools).length} tools`);

// --- direct multi-turn proof: state must survive across calls ---
const agentToolKey = Object.keys(allTools).find((k) =>
  k.endsWith("browserless_agent"),
);
const agentTool = agentToolKey ? allTools[agentToolKey] : undefined;
if (!agentTool?.execute) {
  throw new Error("Browserless agent tool is unavailable");
}

const first = await agentTool.execute({
  rationale: "Opening the example page",
  keepSessionAlive: true,
  method: "goto",
  params: { url: "https://example.com" },
}, {});
const sessionId = JSON.stringify(first)?.match(/sessionId:\s*(s:[0-9A-Za-z-]+)/)?.[1];
if (!sessionId) {
  await mcp.disconnect();
  throw new Error("No sessionId returned; was keepSessionAlive set?");
}

try {
  await agentTool.execute({ rationale: "Reading the page snapshot", method: "snapshot", sessionId }, {});
  const result = await agentTool.execute({
    rationale: "Reading the page title",
    method: "evaluate",
    params: { content: "(() => document.title)()" },
    sessionId,
  }, {});
  console.log("multi-turn proof:", JSON.stringify(result).slice(0, 200));
  if (!JSON.stringify(result).includes("Example Domain")) {
    throw new Error("Session state was not preserved between calls");
  }
} finally {
  await agentTool.execute({ rationale: "Closing the browser", method: "close", sessionId }, {});
}

// --- full agent loop with every Browserless tool ---
const agent = new Agent({
  id: "browserless-browser-agent",
  name: "BrowserlessBrowserAgent",
  instructions:
    "You drive a real browser via the browserless_agent tool. " +
    "Always snapshot the page before extracting elements so you know what selectors are available. " +
    "Use selector references from the snapshot when calling text/click. " +
    "Sessions are one-shot by default. Set keepSessionAlive to true on your first " +
    "browserless_agent call and pass the returned sessionId on every later call. " +
    "Close the browser with the close method when you are done.",
  model: anthropic("claude-sonnet-4-6"),
  tools: allTools,
});

const out = await agent.generate(
  "Use browserless_agent to navigate to https://news.ycombinator.com, click the first story link, and report the title and first paragraph of that page.",
  { maxSteps: 15 },
);

console.log("\n--- full agent run ---");
console.log(out.text);

await mcp.disconnect();
