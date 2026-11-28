import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const tmp = path.join(tmpdir(), "baseui-docs");
const work = "translation-work";
const out = "src/content/docs/react";

const args = process.argv.slice(2);
const rels = args[0]?.startsWith("@")
  ? (await readFile(args[0].slice(1), "utf8")).trim().split(/\r?\n/).filter(Boolean)
  : args;
if (!rels.length) {
  console.error("usage: bun scripts/apply-agent-translation.mjs <relative-doc-path> ...");
  process.exit(1);
}

for (const rel of rels) {
  const slug = rel.replace(/\//g, "__");
  const manifest = JSON.parse(await readFile(path.join(work, `${slug}.json`), "utf8"));
  const prose = [];
  for (const part of manifest.parts) {
    const translated = await readFile(path.join(work, part.file.replace(/\.prose\.md$/, ".prose.zh.md")), "utf8");
    prose.push(...translated.split(/\n?<!--SEG-->\n?/).map((segment) => segment.trim()));
  }
  if (prose.length !== manifest.proseCount) {
    throw new Error(`${rel}: 译文分段数 ${prose.length} != 原文 ${manifest.proseCount}`);
  }

  const raw = await readFile(`${tmp}/${rel}.md`, "utf8");
  const body = raw.slice(raw.indexOf("\n---\n", 4) + 5).replace(/\u00a0/g, " ").replace(/^\n+/, "");
  const code = [];
  const fenceRe = /```[\s\S]*?```/g;
  let match;
  while ((match = fenceRe.exec(body))) code.push(match[0]);

  const pieces = [];
  for (let i = 0; i < prose.length; i++) {
    pieces.push(prose[i]);
    if (code[i]) pieces.push(code[i]);
  }
  const merged = pieces
    .join("\n\n")
    .replace(/`{6,}/g, "```\n\n```")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();

  const dest = path.join(out, `${rel}.md`);
  let frontmatter = `---\ntitle: "${manifest.title}"\ndescription: "${manifest.description}"\nsidebar:\n  order: ${manifest.order || 1}\n  label: "${manifest.title}"\n---\n\n`;
  if (process.env.KEEP_FRONT_MATTER === "1") {
    const current = await readFile(dest, "utf8");
    const fmMatch = current.match(/^---\n[\s\S]*?\n---\n/);
    if (fmMatch) frontmatter = fmMatch[0].replace(/\s+$/, "") + "\n\n";
  }
  const note = "";
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, frontmatter + note + merged + "\n");
  console.log(`${rel}: applied ${prose.length} translated segments + ${code.length} code blocks`);
}
