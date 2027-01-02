import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFile(path.join(root, file), "utf8");
const exists = async file => { try { await access(path.join(root, file)); return true; } catch { return false; } };

const files = {
  index: await read("index.html"),
  ar: await read("ar.html"),
  error: await read("404.html"),
  sitemapPage: await read("sitemap.html"),
  privacy: await read("privacy.html"),
  privacyAr: await read("privacy-ar.html"),
  css: await read("style.css"),
  portfolioCss: await read("style-portfolio.css"),
  scenesCss: await read("hero-scenes.css"),
  script: await read("script.js"),
  renderer: await read("renderer.js"),
  hero: await read("hero-scenes.js"),
  shaftSvg: await read("shaft-furnace/shaft-furnace.svg"),
  shaftScript: await read("shaft-furnace/shaft-furnace.js"),
  shaftCss: await read("shaft-furnace/shaft-furnace.css"),
  shaftGuide: await read("shaft-furnace/README.md"),
  manifest: JSON.parse(await read("manifest.json")),
  enData: JSON.parse(await read("data-en.json")),
  arData: JSON.parse(await read("data-ar.json")),
  sitemap: await read("portfolio-sitemap.xml"),
  robots: await read("robots.txt"),
  readme: await read("README.md"),
  experienceGuidelines: await read("EXPERIENCE-IMAGE-GUIDELINES.md")
};

function sameShape(a, b, at = "root") {
  if (Array.isArray(a) || Array.isArray(b)) {
    assert.ok(Array.isArray(a) && Array.isArray(b), `Array/object mismatch at ${at}`);
    assert.equal(a.length, b.length, `Array length mismatch at ${at}`);
    a.forEach((value, index) => sameShape(value, b[index], `${at}[${index}]`));
    return;
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const ak = Object.keys(a).sort(), bk = Object.keys(b).sort();
    assert.deepEqual(ak, bk, `Translation keys differ at ${at}`);
    ak.forEach(key => sameShape(a[key], b[key], `${at}.${key}`));
    return;
  }
  assert.equal(typeof a, typeof b, `Value type differs at ${at}`);
}

function countIdDuplicates(html) {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  return ids.filter((id, i) => ids.indexOf(id) !== i);
}

function checkCssBraces(source, name) {
  let depth = 0, quote = "", comment = false, escaped = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (comment) { if (ch === "*" && next === "/") { comment = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === "\\") { escaped = true; continue; }
      if (ch === quote) quote = "";
      continue;
    }
    if (ch === "/" && next === "*") { comment = true; i++; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === "{") depth++;
    if (ch === "}") { depth--; assert.ok(depth >= 0, `Unexpected closing brace in ${name}`); }
  }
  assert.equal(depth, 0, `Unclosed CSS block in ${name}`);
  assert.equal(comment, false, `Unclosed CSS comment in ${name}`);
}

sameShape(files.enData, files.arData);
assert.equal(files.enData.meta.theme_color, "#0A2342");
assert.equal(files.arData.meta.theme_color, "#0A2342");
assert.equal(files.manifest.theme_color, "#0A2342");
assert.equal(files.manifest.background_color, "#0A2342");
assert.equal(files.manifest.lang, "en");
assert.equal(files.manifest.dir, "ltr");
assert.equal(files.enData.meta.lang, "en");
assert.equal(files.enData.meta.dir, "ltr");
assert.equal(files.arData.meta.lang, "ar");
assert.equal(files.arData.meta.dir, "rtl");
assert.ok(!JSON.stringify(files.manifest).includes("EZDK"), "PWA metadata contains stale EZDK naming");
assert.ok(!("info" in files.enData.about) && !("info" in files.arData.about), "Deleted About info card data remains");
assert.equal(files.enData.projects.items.length, 1, "Retired standalone process visualizer must not return as a project card");
assert.equal(files.arData.projects.items.length, 1, "Arabic project list must match the current English project list");
assert.equal(files.enData.projects.items[0].title, "Production Reporting Automation");
assert.equal(files.arData.projects.items[0].title, "أتمتة تقارير الإنتاج");
assert.ok(!JSON.stringify(files.enData.projects).includes("MIDREX Shaft Furnace Process Visualizer"));
assert.ok(!JSON.stringify(files.arData.projects).includes("تصور تفاعلي لفرن MIDREX"));

const pages = [
  ["index.html", files.index, "en", "ltr"],
  ["ar.html", files.ar, "ar", "rtl"],
  ["404.html", files.error, "en", "ltr"],
  ["sitemap.html", files.sitemapPage, "en", "ltr"],
  ["privacy.html", files.privacy, "en", "ltr"],
  ["privacy-ar.html", files.privacyAr, "ar", "rtl"]
];

for (const [name, html, lang, dir] of pages) {
  assert.match(html, new RegExp(`<html[^>]*lang=["']${lang}["']`), `${name} has the wrong language`);
  assert.match(html, new RegExp(`<html[^>]*dir=["']${dir}["']`), `${name} has the wrong text direction`);
  assert.deepEqual([...new Set(countIdDuplicates(html))], [], `${name} has duplicate IDs`);
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]));
  for (const match of html.matchAll(/\bhref=["']#([^"']+)["']/g)) {
    assert.ok(ids.has(match[1]), `${name} points to missing #${match[1]}`);
  }
  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    assert.match(img[0], /\balt=["'][^"']*["']/, `${name} contains an image without alt text`);
  }
  for (const link of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    assert.match(link[0], /\brel=["'][^"']*noopener[^"']*["']/, `${name} has a _blank link without noopener`);
  }
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const value = match[1];
    if (!value || value.startsWith("#") || value.includes("${") ||
        value.startsWith("//") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(value)) continue;
    const raw = value.split("#")[0].split("?")[0];
    const local = raw.startsWith("/") ? raw.slice(1) : raw;
    const target = local === "" ? "index.html" : local;
    assert.ok(await exists(target), `${name} references missing local file: ${value}`);
  }
}

const requiredSections = ["home","about","career","education","certifications","cv","skills","projects","contact"];
for (const [name, html] of [["index.html",files.index],["ar.html",files.ar]]) {
  const sections = [...html.matchAll(/<section\b[^>]*\bid=["']([^"']+)["']/g)].map(match => match[1]);
  assert.deepEqual(sections, requiredSections, `${name} section order/IDs differ`);
  const nav = [...html.matchAll(/<a\b[^>]*href=["']#([^"']+)["'][^>]*data-i18n=["']nav\./g)].map(match => match[1]);
  assert.deepEqual(nav, requiredSections, `${name} navigation order does not match page sections`);
  assert.match(html, /data-career-items[^>]*>[\s\S]*?<article/, `${name} lacks static experience fallback`);
  assert.match(html, /data-cert-items[^>]*>[\s\S]*?<article/, `${name} lacks static certification fallback`);
  assert.match(html, /data-skills-grid[^>]*>[\s\S]*?<article/, `${name} lacks static skills fallback`);
  assert.match(html, /data-project-items[^>]*>[\s\S]*?<article/, `${name} lacks static project fallback`);
  assert.match(html, /class="no-js"/, `${name} does not start in no-js fallback state`);
  assert.match(html, /action="https:\/\/api\.web3forms\.com\/submit"[^>]*method="POST"/, `${name} contact form lacks native POST fallback`);
  assert.match(html, /aria-modal="true"/, `${name} certificate preview is not marked modal`);
  assert.ok(!html.includes("three.min.js"), `${name} eagerly loads Three.js`);
  assert.ok(html.includes("style-portfolio.css") && html.includes("hero-scenes.css") && html.includes("shaft-furnace/shaft-furnace.css") && html.includes("shaft-furnace/shaft-furnace.js"), `${name} is missing split stylesheet layers`);
  assert.ok(html.includes(name === "ar.html" ? "privacy-ar.html" : "privacy.html"), `${name} is missing a privacy link`);
}

for (const [filename, data] of [["data-en.json",files.enData],["data-ar.json",files.arData]]) {
  for (const experience of data.career.items) {
    for (const image of [experience.logo, experience.bg]) assert.ok(await exists(path.join("images", image)), `${filename} references missing image ${image}`);
  }
  for (const certificate of data.certifications.items) {
    for (const image of [certificate.logo, certificate.image]) assert.ok(await exists(path.join("images", image)), `${filename} references missing image ${image}`);
  }
  for (const contact of data.contact.items) {
    assert.match(contact.href, /^(https?:\/\/|mailto:|tel:)/i, `${filename} contains an unsupported contact URL scheme`);
  }
}

for (const page of [files.index, files.ar]) {
  const blocks = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(blocks.length > 0, "Structured data is missing");
  for (const block of blocks) JSON.parse(block[1]);
}

for (const [name, css] of [["style.css",files.css],["style-portfolio.css",files.portfolioCss],["hero-scenes.css",files.scenesCss],["shaft-furnace/shaft-furnace.css",files.shaftCss]]) {
  checkCssBraces(css, name);
}

// Parse the browser scripts without executing DOM-dependent behavior.
for (const [name, source] of [["script.js",files.script],["renderer.js",files.renderer],["hero-scenes.js",files.hero],["shaft-furnace/shaft-furnace.js",files.shaftScript]]) {
  try {
    new Script(source, { filename: name });
  } catch (error) {
    assert.fail(`${name} contains invalid JavaScript syntax: ${error.message}`);
  }
}

assert.match(files.portfolioCss, /html\[dir="ltr"\]\s*\{\s*direction:\s*ltr;/, "English global direction is not enforced");
assert.match(files.portfolioCss, /html\[dir="rtl"\]\s*\{\s*direction:\s*rtl;/, "Arabic global direction is not enforced");
assert.match(files.portfolioCss, /\.company-logo\{[^}]*margin-inline-end:\s*12px/, "Experience company logos are not inset from the card edge");
assert.match(files.css, /\.hero\.hero-engineering \.hero-buttons\{[^}]*direction:inherit/, "Mobile hero buttons do not inherit page direction");
assert.match(files.css, /\.hero\.hero-engineering \.hero-links\{[^}]*direction:inherit/, "Mobile social links do not inherit page direction");
assert.ok(files.readme.includes("Local preview and validation"), "Repository README is missing maintenance instructions");
assert.ok(files.experienceGuidelines.includes("12 px logical-end inset"), "Experience image guide does not document logo spacing");
assert.ok(!files.css.includes(".theme-toggle"), "Unused theme toggle styles remain");
assert.ok(!files.css.includes(".info-card") && !files.portfolioCss.includes(".info-card"), "Removed About info-card styles remain");
assert.ok(!files.scenesCss.includes(".hero-scene-fallback .hero-scene-stage {\n    display: none;"), "Fallback still hides the complete scene stage");
assert.match(files.scenesCss, /hero-scene-fallback \.hero-scene-stage canvas/);
assert.match(files.scenesCss, /hero-no-js-furnace/);

assert.ok(!files.script.includes("themeToggle"), "Unused theme toggle JavaScript remains");
assert.ok(!files.script.includes('classList.remove("no-js")'), "no-js state is removed before content has rendered");
assert.ok(files.renderer.includes("classList.remove('no-js')"), "Renderer does not activate enhanced state after successful content load");
assert.ok(files.renderer.includes("populateProjects(dict)"), "Project content is not rendered from JSON");
assert.ok(!files.renderer.includes("data-about-info"), "Obsolete About card rendering remains");
assert.ok(files.renderer.includes("mailto:|tel:"), "Contact URL allow-list is missing");
assert.ok(files.renderer.includes("hasDetails"), "Empty experience details buttons are still rendered");
assert.ok(files.hero.includes("makeProcessGraphic('iicp'"), "IICP SVG process illustration is missing");
assert.ok(files.hero.includes("makeProcessGraphic('abuqir'"), "Abu Qir SVG process illustration is missing");
assert.ok(files.hero.includes("CHLORINE GAS") && files.hero.includes("CPs PRODUCT"), "IICP process streams are missing");
assert.ok(files.hero.includes("MASTER PLATFORM") && files.hero.includes("UNMANNED"), "Abu Qir platform layout is missing");
assert.ok(files.hero.includes("4 SUBSEA WELLS") && files.hero.includes("PRODUCTION RISER") && files.hero.includes("EXPORT"), "Abu Qir subsea gathering or export route is missing");
assert.ok(files.hero.includes("hero.classList.toggle('is-abuqir-2d'") && files.hero.includes("hero.classList.toggle('is-iicp-2d'"), "SVG scene switching is incomplete");
assert.ok(files.scenesCss.includes(".hero.is-abuqir-2d .process-scene-abuqir") && files.scenesCss.includes(".hero.is-iicp-2d .process-scene-iicp"), "SVG scene visibility styles are missing");
assert.ok(files.scenesCss.includes("@media (prefers-reduced-motion:reduce)"), "Reduced-motion support is missing");
assert.equal((files.shaftSvg.match(/class="shaft-cooling-gas-system"/g) || []).length, 1, "Cooling-gas distributor and collector system must exist exactly once");
assert.equal((files.shaftSvg.match(/class="shaft-material-pellet material-p\d+"/g) || []).length, 16, "Shaft furnace must show sixteen distributed oxide pellets");
assert.equal((files.shaftSvg.match(/class="shaft-reducing-gas-jet"/g) || []).length, 10, "Bustle distributor must show ten animated reducing-gas particles");
assert.equal((files.shaftSvg.match(/class="shaft-cooling-gas-particle"/g) || []).length, 10, "Cooling-gas distributor must show ten animated cooling-gas particles");
assert.equal((files.shaftSvg.match(/class="shaft-top-gas-particle"/g) || []).length, 6, "Top-gas collection must show six distributed extraction paths");
assert.equal((files.shaftSvg.match(/class="shaft-flow-particle shaft-top-particle"/g) || []).length, 2, "Top-gas outlet must retain its two animated flow particles");
const bustleNozzles = files.shaftSvg.match(/class="distributor-nozzle" d="([^"]+)"/);
assert.ok(bustleNozzles && (bustleNozzles[1].match(/M/g) || []).length === 10, "Bustle distributor must have ten nozzle branches");
const topGasCollector = files.shaftSvg.match(/class="collector-ports" d="([^"]+)"/);
assert.ok(topGasCollector && (topGasCollector[1].match(/M/g) || []).length === 5, "Top-gas collector must have five internal pickup ports");
assert.ok(files.shaftSvg.includes('class="shaft-top-gas-collector"'), "Upper top-gas collection header is missing");
for (const wallConnection of [
  'data-shaft-wall-connection="reducing-gas|166,370"',
  'data-shaft-wall-connection="top-gas|334,156"',
  'data-shaft-wall-connection="cooling-gas-outlet|167,680"',
  'data-shaft-wall-connection="cooling-gas-inlet|294,840"',
  'data-shaft-wall-connection="dri-discharge|250,938"'
]) assert.ok(files.shaftSvg.includes(wallConnection), `Shaft-furnace pipe is not connected to the expected wall point: ${wallConnection}`);
assert.ok(files.shaftSvg.includes('data-shaft-feed-connection="190,33"'), "Oxide feed pipe is not connected to the feed bin");
assert.ok(files.shaftSvg.includes('d="M250 938 V991"'), "DRI discharge pipe does not start at the furnace bottom outlet");
assert.equal((files.shaftSvg.match(/class="pellet-body"[^>]*r="6.8"/g) || []).length, 16, "Doubled oxide burden pellets should remain clearly visible");
assert.ok(files.shaftSvg.includes('d="M167 680 H126"'), "Cooling-gas outlet must be a straight horizontal pipe connected to the cooling collector");
assert.ok(files.shaftSvg.includes('d="M492 840 H294"'), "Cooling-gas inlet pipe misses the sloped furnace wall");
const leftConeWallAtCoolingOutlet = 146 + (680 - 596) * (84 / 342);
const rightConeWallAtCoolingInlet = 354 - (840 - 596) * (84 / 342);
assert.ok(Math.abs(leftConeWallAtCoolingOutlet - 167) < 1, "Cooling-gas outlet coordinate is not on the sloped left furnace shell");
assert.ok(Math.abs(rightConeWallAtCoolingInlet - 294) < 1, "Cooling-gas inlet coordinate is not on the sloped right furnace shell");
assert.ok(files.shaftCss.includes(".shaft-top-gas-collector .collector-main"), "Top-gas collector styling is missing");
assert.ok(files.shaftSvg.includes("shaft-cooling-gas-particles") && files.shaftSvg.includes("shaft-gas-jets"), "Animated gas-particle groups are missing");
assert.ok(!files.shaftSvg.includes("shaftArrow"), "Obsolete SVG arrow markers remain");

assert.ok(files.shaftSvg.includes('data-shaft-feed-bin-open-top="true"'), "Feed bin must be open at the top");
assert.ok(files.shaftSvg.includes('class="shaft-feed-open-rim" d="M184 10 H210 M290 10 H316"'), "Feed-bin open rim is missing");
assert.ok(files.shaftSvg.includes('d="M174 156 H334"'), "Top-gas collector was not raised to its new upper position");
assert.ok(files.shaftSvg.includes('data-shaft-cooling-distributor="294,840"'), "Cooling-gas distributor is not connected to the inlet");
assert.ok(files.shaftSvg.includes('data-shaft-cooling-collector="167,680"'), "Cooling-gas suction collector is not connected to the outlet");
const coolingDistributor = files.shaftSvg.match(/class="cooling-distributor-nozzles" d="([^"]+)"/);
assert.ok(coolingDistributor && (coolingDistributor[1].match(/M/g) || []).length === 10, "Cooling-gas distributor must have ten nozzles");
const coolingCollector = files.shaftSvg.match(/class="cooling-collector-ports" d="([^"]+)"/);
assert.ok(coolingCollector && (coolingCollector[1].match(/M/g) || []).length === 10, "Cooling-gas collector must have ten suction ports");
const processPipeGroups = [...files.shaftSvg.matchAll(/<g class="shaft-process-pipe[^"]*"[^>]*>([\s\S]*?)<\/g>/g)];
assert.equal(processPipeGroups.length, 6, "All six external process pipes must remain present");
for (const [index, group] of processPipeGroups.entries()) {
  const paths = [...group[1].matchAll(/class="shaft-pipe-(?:shell|shadow|fluid)" d="([^"]+)"/g)].map(match => match[1]);
  assert.equal(paths.length, 3, `Process pipe ${index + 1} must have shell, shadow, and fluid paths`);
  for (const path of paths) assert.match(path, /^M-?[\d.]+ -?[\d.]+ [HV]-?[\d.]+$/, `Process pipe ${index + 1} contains a bend or diagonal`);
}
assert.ok(files.shaftSvg.includes("shaft-gas-jets"), "Animated reducing-gas particles must remain");
assert.ok(files.shaftSvg.includes("shaft-cooling-gas-particles"), "Animated cooling-gas particles must remain");

assert.ok(files.hero.includes("window.ShaftFurnace.loadGraphic"), "Hero scene must load the dedicated shaft-furnace module");
assert.ok(!files.hero.includes('class="shaft-furnace-2d"'), "Shaft-furnace SVG markup must stay outside the shared scene script");
assert.ok(!files.scenesCss.includes(".shaft-furnace-2d"), "Shaft-furnace styles must stay outside the shared scene stylesheet");
assert.ok(files.shaftGuide.includes("Inkscape") && files.shaftGuide.includes("shaft-furnace.svg"), "Shaft-furnace editing guide is missing");
assert.match(files.shaftSvg, /<svg[^>]*class="shaft-furnace-2d"/, "Standalone shaft-furnace SVG root is missing");
assert.ok(files.shaftSvg.trimEnd().endsWith("</svg>"), "Standalone shaft-furnace SVG is not closed");
assert.ok(files.shaftScript.includes("shaft-furnace.svg") && files.shaftScript.includes("window.ShaftFurnace"), "Shaft-furnace loader is incomplete");


assert.ok(files.sitemap.includes("<urlset"), "XML sitemap must use a standard urlset");
assert.ok(files.sitemap.includes("https://ahmedsaiedhawash.github.io/") && files.sitemap.includes("ar.html"), "Primary language pages are missing from XML sitemap");
assert.ok(files.sitemap.includes("privacy.html") && files.sitemap.includes("privacy-ar.html"), "Privacy pages are missing from XML sitemap");
assert.ok(files.sitemap.includes("sitemap.html") && files.sitemap.includes("Ahmed-Saied-Hawash-CV.pdf"), "Public sitemap or CV URL is missing from XML sitemap");
assert.match(files.robots, /Sitemap: https:\/\/ahmedsaiedhawash\.github\.io\/portfolio-sitemap\.xml/);
assert.ok(await exists("cv/Ahmed-Saied-Hawash-CV.pdf"), "Published CV PDF is missing");

const counts = {
  cssBytes: files.css.length + files.portfolioCss.length + files.scenesCss.length + files.shaftCss.length,
  cssImportant: (files.css + files.portfolioCss + files.scenesCss + files.shaftCss).match(/!important/g)?.length || 0,
  mainSections: requiredSections.length,
  experienceEntries: files.enData.career.items.length,
  certificates: files.enData.certifications.items.length,
  projects: files.enData.projects.items.length,
  shaftOxidePellets: (files.shaftSvg.match(/class="shaft-material-pellet material-p\d+"/g) || []).length,
  shaftReducingGasJets: (files.shaftSvg.match(/class="shaft-reducing-gas-jet"/g) || []).length,
  shaftCoolingGasParticles: (files.shaftSvg.match(/class="shaft-cooling-gas-particle"/g) || []).length,
  shaftTopGasCollectionParticles: (files.shaftSvg.match(/class="shaft-top-gas-particle"/g) || []).length
};
console.log("Portfolio validation passed.");
console.log(JSON.stringify(counts, null, 2));
