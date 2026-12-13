// SEOptimum — detectarea ancorelor generice ("click here", "citește mai mult") în planul de acțiune.
// Rulare: node tests/generic-anchor.test.mjs (PW_ROOT = rădăcina unde este instalat playwright)
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const URL_ = "file://" + path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html");
let pass = 0, fail = 0; const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) pass++; else { fail++; console.log("  FAIL", m, JSON.stringify(a), "!=", JSON.stringify(b)); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const ctx = await browser.newContext({bypassCSP: true}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto(URL_); await p.waitForFunction(() => typeof isGenericAnchor === "function" && typeof analyzePageHtml === "function");
const G = t => p.evaluate(t => isGenericAnchor(t), t);
for (const t of ["Click here", "  Read more » ", "Citește mai mult…", "Cliquez ici", "Leggi tutto", "Haz clic aquí", "Saiba mais", "Hier klicken", "Bővebben", "here"]) eq(await G(t), true, "generic: " + t);
for (const t of ["", "Running shoe sizing guide", "Contact", "Here comes the sun"]) eq(await G(t), false, "descriptive: " + JSON.stringify(t));
const page = b => `<!doctype html><html lang="en"><head><title>t</title></head><body><h1>x</h1>${b}</body></html>`;
const ids = h => p.evaluate(h => { const r = analyzePageHtml(h, null); const i = auditIssues(r, "").find(x => x.id === "genericLink"); return i ? i.n : 0; }, h);
eq(await ids(page('<a href="/a">click here</a><a href="/b">Read more</a><a href="/c">Shoe guide</a>')), 2, "2 ancore generice");
eq(await ids(page('<a href="/a">Shoe guide</a>')), 0, "fără ancore generice");
eq(await ids(page('<a href="/a"><img src="x.png" alt="x"></a>')), 0, "link cu imagine nu e generic");
// snapshot-urile cunosc noul id
eq(await p.evaluate(() => AUD_DEFS.some(d => d[0] === "genericLink" && d[3].length === 2 && d[4].length === 2)), true, "AUD_DEFS en+ro");
eq(errs, [], "fără erori JS");
await browser.close(); console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
