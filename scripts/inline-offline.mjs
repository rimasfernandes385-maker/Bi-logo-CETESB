import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const buildDir = path.join(projectRoot, ".offline-build");
const entryHtml = path.join(buildDir, "offline-entry.html");
const outputHtml = path.join(projectRoot, "public", "show-do-milhao-cetesb-offline.html");

function resolveBuiltAsset(reference) {
  const cleanReference = decodeURIComponent(reference.split(/[?#]/, 1)[0] ?? "");
  if (/^(?:https?:|data:|\/\/)/i.test(cleanReference)) {
    throw new Error(`A dependência externa não pode ser incorporada: ${reference}`);
  }
  const relativePath = cleanReference.replace(/^(?:\.\/|\/)+/, "");
  const resolvedPath = path.resolve(buildDir, relativePath);
  if (resolvedPath !== buildDir && !resolvedPath.startsWith(`${buildDir}${path.sep}`)) {
    throw new Error(`Caminho de recurso inválido: ${reference}`);
  }
  return resolvedPath;
}

let html = await readFile(entryHtml, "utf8");
let scriptsInlined = 0;
let stylesInlined = 0;
const scriptTagsToInline = [...html.matchAll(/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>/gi)].length;

const scriptPattern = /<script\b([^>]*?)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi;
for (const match of [...html.matchAll(scriptPattern)]) {
  const script = await readFile(resolveBuiltAsset(match[2]), "utf8");
  if (/\b(?:from\s*|import\s*(?:\(\s*)?)["'](?:\.\.?\/|\/)/.test(script)) {
    throw new Error("O JavaScript ainda depende de outro arquivo. O bundle não ficou autocontido.");
  }
  const safeScript = script.replace(/<\/script/gi, "<\\/script");
  html = html.replace(match[0], () => `<script type="module">${safeScript}</script>`);
  scriptsInlined += 1;
}

for (const match of [...html.matchAll(/<link\b[^>]*>/gi)]) {
  if (!/\brel=["']stylesheet["']/i.test(match[0])) continue;
  const href = match[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (!href) throw new Error("Foi encontrada uma folha de estilo sem endereço.");
  const css = await readFile(resolveBuiltAsset(href), "utf8");
  if (/url\(\s*["']?(?:https?:|\/\/)/i.test(css)) {
    throw new Error("O CSS contém um recurso externo e não pode ser usado totalmente offline.");
  }
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  html = html.replace(match[0], () => `<style>${safeCss}</style>`);
  stylesInlined += 1;
}

html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>/gi, "");
if (scriptsInlined === 0 || scriptsInlined !== scriptTagsToInline) {
  throw new Error("A página não ficou com todos os scripts incorporados.");
}
if (/<link\b[^>]*\brel=["']stylesheet["']/i.test(html)) {
  throw new Error("A página ainda referencia uma folha de estilo externa.");
}

await mkdir(path.dirname(outputHtml), { recursive: true });
await writeFile(outputHtml, html, "utf8");
const bytes = Buffer.byteLength(html, "utf8");
console.log(
  `Arquivo offline criado: ${path.relative(projectRoot, outputHtml)} (${(bytes / 1024).toFixed(0)} KB; ${scriptsInlined} JS e ${stylesInlined} CSS incorporados).`,
);
