// Gera o PDF do currículo a partir de cv/curriculo.html.
// Uso: node scripts/build-cv.mjs
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "cv/curriculo.html");
const out = resolve(root, "public/Curriculo_Anderson_Melo_Software_Engineer.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: "load" });
await page.pdf({ path: out, format: "A4", printBackground: true });

await browser.close();

// Confere no PDF gerado que continua em uma página só.
const { readFileSync } = await import("node:fs");
const pages = (readFileSync(out, "latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
console.log(`PDF: ${out}`);
console.log(pages === 1 ? "Uma página. OK." : `ATENÇÃO: ${pages} páginas. Encurte o texto.`);
process.exitCode = pages === 1 ? 0 : 1;
