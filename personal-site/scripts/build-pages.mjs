import {mkdir, readFile, writeFile} from "node:fs/promises";
import {work} from "../src/work.js";

// GitHub Pages serves a static entry point for each directly shareable URL.
const html = await readFile("dist/index.html", "utf8");
async function page(path, title) {
  await mkdir("dist/"+path, {recursive:true});
  const text = title.replaceAll("&","&amp;").replaceAll("<","&lt;");
  await writeFile("dist/"+path+"/index.html",html.replace("<title>", "<title>"+text+" · "));
}
await page("projects", "Projects");
for(const item of work) await page("project/"+item.id, item.title);
