// src/server.ts
// Minimal MCP stdio server wiring.
// NOTE: Keep business logic in tools/*.ts; this file only registers tools/resources.
import { Server } from "@modelcontextprotocol/sdk/server";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/transports/stdio";
import type { JSONSchema } from "@modelcontextprotocol/sdk/types";
import { generateSidebar } from "./tools/generateSidebar.js";
import { createMdx } from "./tools/createMdx.js";
import { applyRuleset } from "./tools/applyRuleset.js";

const server = new Server(
  { name: "docs-mcp", version: "0.1.0" },
  {
    capabilities: {
      tools: {},
      resources: {},
      prompts: {}
    }
  }
);

// Register tools with JSON Schemas (loose, compatible with MCP).
const sidebarSchema: JSONSchema = {
  type: "object",
  required: ["root"],
  properties: {
    root: { type: "string", description: "Docs root directory" },
    pattern: { type: "string", default: "**/*.md?(x)" },
    outFile: { type: "string", default: "sidebars.ts" },
    titleFrom: { type: "string", enum: ["frontmatter", "filename"], default: "frontmatter" }
  }
};

server.tool(
  "generate_sidebar",
  "Scan the docs tree and write a Docusaurus sidebars.ts",
  sidebarSchema,
  async (args: any) => {
    const res = await generateSidebar(args);
    return { json: res };
  }
);

const createMdxSchema: JSONSchema = {
  type: "object",
  required: ["filePath", "title"],
  properties: {
    filePath: { type: "string" },
    title: { type: "string" },
    draft: { type: "boolean", default: false },
    sections: { type: "array", items: { type: "string" }, default: ["Overview"] }
  }
};

server.tool(
  "create_mdx",
  "Create an MDX file with front‑matter and starter sections",
  createMdxSchema,
  async (args: any) => {
    const res = await createMdx(args);
    return { json: res };
  }
);

const rulesSchema: JSONSchema = {
  type: "object",
  required: ["paths"],
  properties: {
    paths: { type: "array", items: { type: "string" } },
    enforceSlugKebab: { type: "boolean", default: true },
    maxH1PerFile: { type: "number", default: 1 }
  }
};

server.tool(
  "apply_ruleset",
  "Apply simple docs rules (slugs, H1 counts)",
  rulesSchema,
  async (args: any) => {
    const res = await applyRuleset(args);
    return { json: res };
  }
);

// Start stdio transport for local agents.
await server.connect(new StdioServerTransport());
