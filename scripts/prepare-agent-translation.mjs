import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const tmp = path.join(tmpdir(), "baseui-docs");
const work = "translation-work";
await mkdir(work, { recursive: true });

const index = JSON.parse(await readFile(`${tmp}/index.json`, "utf8"));
const args = process.argv.slice(2);
const rels = args[0]?.startsWith("@")
  ? (await readFile(args[0].slice(1), "utf8")).trim().split(/\r?\n/).filter(Boolean)
  : args;
if (!rels.length) {
  console.error("usage: bun scripts/prepare-agent-translation.mjs <relative-doc-path> ...");
  process.exit(1);
}

const zh = {
  "components/combobox": ["组合框", "组合框组件的完整 API、用法与示例。"],
  "components/context-menu": ["右键菜单", "右键菜单组件的完整 API、用法与示例。"],
  "components/dialog": ["对话框", "对话框组件的完整 API、用法与示例。"],
  "components/drawer": ["抽屉", "抽屉组件的完整 API、用法与示例。"],
  "components/popover": ["气泡卡片", "气泡卡片组件的完整 API、用法与示例。"],
  "components/preview-card": ["预览卡片", "预览卡片组件的完整 API、用法与示例。"],
  "components/tooltip": ["工具提示", "工具提示组件的完整 API、用法与示例。"],
  "utils/csp-provider": ["CSP Provider", "为内联样式与脚本配置 CSP nonce 的组件。"],
  "utils/direction-provider": ["Direction Provider", "为组件启用 RTL 方向行为的组件。"],
  "utils/merge-props": ["mergeProps", "合并多组 React props 的工具函数。"],
  "utils/use-render": ["useRender", "为自定义组件启用 render 属性的 Hook。"],
};

for (const rel of rels) {
  const raw = await readFile(`${tmp}/${rel}.md`, "utf8");
  const fmEnd = raw.indexOf("\n---\n", 4);
  const body = raw.slice(fmEnd + 5).replace(/\u00a0/g, " ").replace(/^\n+/, "");
  const prose = [];
  const code = [];
  let cursor = 0;
  const fenceRe = /```[\s\S]*?```/g;
  let match;
  while ((match = fenceRe.exec(body))) {
    prose.push(body.slice(cursor, match.index));
    code.push(match[0]);
    cursor = match.index + match[0].length;
  }
  prose.push(body.slice(cursor));

  const slug = rel.replace(/\//g, "__");
  const maxChars = 18000;
  const parts = [];
  let current = [];
  let currentLength = 0;
  for (const segment of prose) {
    if (current.length && currentLength + segment.length > maxChars) {
      parts.push(current);
      current = [];
      currentLength = 0;
    }
    current.push(segment);
    currentLength += segment.length;
  }
  if (current.length) parts.push(current);

  const partFiles = [];
  for (let i = 0; i < parts.length; i++) {
    const fileName = `${slug}.part${String(i + 1).padStart(2, "0")}.prose.md`;
    await writeFile(path.join(work, fileName), parts[i].join("\n\n<!--SEG-->\n\n"));
    partFiles.push({ file: fileName, count: parts[i].length });
  }

  const manifestFile = path.join(work, `${slug}.json`);
  await writeFile(
    manifestFile,
    JSON.stringify(
      {
        rel,
        title: zh[rel]?.[0] || rel,
        description: zh[rel]?.[1] || "Base UI 官方文档中文翻译。",
        proseCount: prose.length,
        codeCount: code.length,
        order: index.findIndex((item) => item.url.endsWith(`/${path.basename(rel)}.md`)) + 1 || 1,
        parts: partFiles,
        sourceUrl: `https://base-ui.com/react/${rel}`,
      },
      null,
      2,
    ),
  );
  console.log(`${rel}: ${prose.length} prose segments, ${code.length} code blocks, ${parts.length} parts`);
}
