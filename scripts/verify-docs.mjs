import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = "src/content/docs/react";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (/\.(md|mdx)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const files = await walk(root);
const problems = [];
let translated = 0;
let codeBlocks = 0;
for (const file of files) {
  const text = await readFile(file, "utf8");
  const fences = (text.match(/```/g) || []).length;
  codeBlocks += Math.floor(fences / 2);
  if (fences % 2 !== 0) problems.push(`${file}: 代码围栏数量为奇数`);
  if (text.includes("本文镜像自")) problems.push(`${file}: 仍含英文镜像声明`);
  if (file.endsWith(".md") && (text.includes("本文译自") || text.includes("本文由中文站逐篇翻译") || file.includes("quick-start"))) translated++;
}
console.log(`docs: ${files.length}`);
console.log(`translated markdown: ${translated}`);
console.log(`code blocks: ${codeBlocks}`);
if (problems.length) {
  console.error(`problems: ${problems.length}`);
  for (const p of problems.slice(0, 20)) console.error(`- ${p}`);
  process.exitCode = 1;
} else {
  console.log("all checks passed");
}
