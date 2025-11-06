// tests/generateSidebar.test.ts
import { describe, it, expect } from "vitest";
import { generateSidebar } from "../src/tools/generateSidebar.js";

describe("generateSidebar", () => {
  it("emits sidebars.ts using injected in-memory fs/glob", async () => {
    const files = {
      "governance/01.md": "---\ntitle: One\n---\n# One\n",
      "governance/02.mdx": "---\ntitle: Two\n---\n# Two\n",
      "intro.md": "# Intro\n"
    };
    const globber = async (_pattern: string, _opts: any) => Object.keys(files);
    let wrotePath = "";
    let wroteContent = "";
    const reader = async (p: string) => files[p.replace(/^.*\//, "")] || files[p];
    const writer = async (p: string, c: string) => { wrotePath = p; wroteContent = c; };

    const res = await generateSidebar({
      root: ".",
      globber,
      reader,
      writer
    });

    expect(res.files).toBe(3);
    expect(wrotePath.endsWith("sidebars.ts")).toBe(true);
    expect(wroteContent).toContain("SidebarsConfig");
    expect(wroteContent).toContain("governance");
  });
});
