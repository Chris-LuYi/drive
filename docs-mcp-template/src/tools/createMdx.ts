  // src/tools/createMdx.ts
  import path from "node:path";
  import fs from "node:fs/promises";

  export type CreateMdxOptions = {
    filePath: string;
    title: string;
    draft?: boolean;
    sections?: string[];
    writer?: (p: string, c: string) => Promise<void>;
  };

  export async function createMdx(opts: CreateMdxOptions) {
    const { filePath, title, draft=false, sections=["Overview"], writer=(p,c)=>fs.writeFile(p,c) } = opts;

    const dir = path.dirname(filePath);
    await fs.mkdir(dir, { recursive: true });
    const content = `---
title: ${title.replace(/\n/g," ")}
draft: ${draft}
---

# ${title}

${sections.map(s=>`## ${s}\n\nTODO`).join("\n\n")}
`;
    await writer(filePath, content);
    return { written: filePath, bytes: content.length };
  }
