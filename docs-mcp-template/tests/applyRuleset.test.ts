// tests/applyRuleset.test.ts
import { describe, it, expect } from "vitest";
import { applyRuleset } from "../src/tools/applyRuleset.js";

describe("applyRuleset", () => {
  it("fixes slug to kebab-case and warns on multiple H1", async () => {
    const store: Record<string,string> = {
      "a.mdx": "slug: HelloWorld\n# Title\n# TooMuch\n",
    };
    const reader = async (p: string) => store[p];
    const writer = async (p: string, c: string) => { store[p] = c; };

    const res = await applyRuleset({ paths: ["a.mdx"], reader, writer });
    expect(res.results[0].changed).toBe(true);
    expect(store["a.mdx"]).toContain("slug: helloworld");
    expect(res.results[0].warnings.length).toBe(1);
  });
});
