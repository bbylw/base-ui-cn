import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = "src/content/docs/react";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".md")) files.push(full);
  }
  return files;
}

const files = await walk(root);
let changed = 0;
for (const file of files) {
  let text = await readFile(file, "utf8");
  const before = text;
  // 翻译分块拼接后，代码围栏可能紧贴上一行正文，甚至两两粘连。
  text = text.replace(/`{6,}/g, "```\n\n```");
  text = text.replace(/([^\n])```/g, "$1\n\n```");
  text = text.replace(/```([^\n])/g, "```\n$1");
  // 标题与紧随其后的列表项可能被译成一个段落。
  text = text.replace(/^(#{1,6} .+?)(?<! )- (.+)$/gm, "$1\n\n- $2");
  // 翻译服务偶尔会在 HTML 标签前插入转义反斜杠。
  text = text.replace(/\\</g, "<");
  // 收敛多余空行。
  text = text.replace(/\n{4,}/g, "\n\n\n");
  // 术语校正：只作用于正文，不触碰代码块。
  const glossary = [
    [/基本\s*UI/g, "Base UI"],
    [/培训数据/g, "训练数据"],
    [/辅助功能/g, "无障碍"],
    [/可访问性/g, "无障碍"],
    [/道具/g, "属性"],
    [/钩子/g, "Hook"],
    [/造型道具/g, "样式属性"],
    [/造型/g, "样式"],
    [/顺风\s*CSS/g, "Tailwind CSS"],
    [/顺风/g, "Tailwind"],
    [/解剖学/g, "结构"],
  ];
  text = text
    .split(/(```[\s\S]*?```)/g)
    .map((part) => {
      if (part.startsWith("```")) return part;
      return glossary.reduce((value, [from, to]) => value.replace(from, to), part);
    })
    .join("");
  if (text !== before) {
    await writeFile(file, text);
    changed++;
  }
}
console.log(`normalized ${changed}/${files.length} docs`);
