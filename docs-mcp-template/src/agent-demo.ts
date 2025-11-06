// src/agent-demo.ts
// Example: bridge OpenAI (gpt-5-codex) with MCP client over stdio.
// This is a minimal loop intended for learning; adapt to your agent runtime.
import OpenAI from "openai";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/transports/stdio";

async function main() {
  const mcp = new Client({ name: "docs-agent" }, new StdioServerTransport({ command: "node", args: ["dist/server.js"] }));
  await mcp.connect();
  const { tools } = await mcp.listTools();

  const toolsForOpenAI = tools.map((t: any) => ({
    type: "function",
    function: { name: t.name, description: t.description, parameters: t.inputSchema }
  }));

  const openai = new OpenAI(); // needs OPENAI_API_KEY in env
  const messages: any[] = [{ role: "user", content: "Generate a sidebar for docs in ./docs and save to sidebars.ts" }];

  const resp = await openai.chat.completions.create({
    model: "gpt-5-codex",
    temperature: 0,
    messages,
    tools: toolsForOpenAI
  });

  for (const call of resp.choices[0].message.tool_calls ?? []) {
    const args = JSON.parse(call.function.arguments || "{}");
    const out = await mcp.callTool(call.function.name, args);
    messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(out) });
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
