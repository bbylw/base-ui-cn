import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const tmp = process.env.TEMP_DIR || tmpdir();
const llmsUrl = "https://base-ui.com/llms.txt";
const text = await fetch(llmsUrl).then((res) => {
  if (!res.ok) throw new Error(`Failed to fetch ${llmsUrl}: ${res.status}`);
  return res.text();
});
await writeFile(path.join(tmp, "base-ui-llms.txt"), text);
const re = /\[([^\]]+)\]\((https:\/\/base-ui\.com\/react\/[^)]+\.md)\)(?::[ \t]*([^\n]*))?/g;
const items = [];
let match;
while ((match = re.exec(text))) {
  items.push({ title: match[1], url: match[2], desc: (match[3] || "").trim() });
}
console.log(`pages: ${items.length}`);

await mkdir(`${tmp}/baseui-docs`, { recursive: true });
let total = 0;
for (const item of items) {
  const res = await fetch(item.url);
  if (!res.ok) {
    console.error(`failed ${item.url}: ${res.status}`);
    continue;
  }
  const body = await res.text();
  total += body.length;
  const relative = item.url.replace("https://base-ui.com/react/", "").replace(/\.md$/, ".md");
  const path = `${tmp}/baseui-docs/${relative}`;
  await mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await writeFile(path, body);
}
await writeFile(`${tmp}/baseui-docs/index.json`, JSON.stringify(items, null, 2));
console.log(`total chars: ${total}, avg: ${Math.round(total / items.length)}`);
