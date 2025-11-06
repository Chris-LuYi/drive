// src/tools/applyRuleset.ts
import fs from "node:fs/promises";

export type ApplyRulesetOptions = {
  paths: string[];
  enforceSlugKebab?: boolean;
  maxH1PerFile?: number;
  reader?: (p: string, enc?: BufferEncoding) => Promise<string>;
  writer?: (p: string, c: string) => Promise<void>;
};

const toKebab = (s: string) => s
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/(^-|-$)/g, "");

export async function applyRuleset(opts: ApplyRulesetOptions) {
  const { paths, enforceSlugKebab=true, maxH1PerFile=1, reader=(p,e='utf8')=>fs.readFile(p,e), writer=(p,c)=>fs.writeFile(p,c) } = opts;
  const results: any[] = [];

  for (const p of paths) {
    const raw = await reader(p, "utf8");
    const lines = raw.split(/\r?\n/);
    let h1 = 0;
    let changed = false;

    for (let i=0; i<lines.length; i++) {
      const m = /^#\s+(.+)$/.exec(lines[i]);
      if (m) h1++;
      if (enforceSlugKebab && lines[i].startsWith("slug:")) {
        const current = lines[i].slice(5).trim();
        const fixed = toKebab(current);
        if (fixed !== current) {
          lines[i] = `slug: ${fixed}`;
          changed = true;
        }
      }
    }

    const warnings: string[] = [];
    if (h1 > maxH1PerFile) warnings.push(`H1 count ${h1} > ${maxH1PerFile}`);

    if (changed) {
      await writer(p, lines.join("\n"));
    }
    results.push({ path: p, changed, warnings });
  }

  return { files: results.length, results };
}
