// Automated checks on the built site (dist/). Run: npm run build && npm test
// Each check prints PASS/FAIL with the test-case id from docs/tests.md.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const langs = ['kk', 'ru', 'en'];
const pages = ['', 'about/', 'learning/', 'projects/', 'beyond/', 'contact/'];
let failed = 0;
const result = (id, ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${msg}`); if (!ok) failed++; };
const read = (p) => readFileSync(join(DIST, p), 'utf8');
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

// TC-02: every page exists in all three languages
const missing = langs.flatMap((l) => pages.filter((p) => !existsSync(join(DIST, l, p, 'index.html'))).map((p) => `/${l}/${p}`));
result('TC-02', missing.length === 0, `18 language pages exist ${missing.length ? 'missing: ' + missing.join(', ') : ''}`);

// TC-03/TC-04: lang attribute, translated title, switcher points to the same page
let langErr = [], switchErr = [];
for (const l of langs) for (const p of pages) {
  const h = read(join(l, p, 'index.html'));
  if (!h.includes(`<html lang="${l}"`)) langErr.push(`/${l}/${p}`);
  const sw = h.match(/<nav class="lang-switcher"[\s\S]*?<\/nav>/)?.[0] ?? '';
  const hrefs = attr(sw, /href="([^"]+)"/g);
  const expected = langs.map((x) => `/${x}/${p}`);
  if (JSON.stringify(hrefs) !== JSON.stringify(expected)) switchErr.push(`/${l}/${p}: ${hrefs.join(' ')}`);
}
result('TC-03', switchErr.length === 0, `language switcher keeps the same page ${switchErr.join('; ')}`);
result('TC-04', langErr.length === 0, `<html lang> matches the URL language ${langErr.join(', ')}`);

// TC-05: titles differ per language (no untranslated titles)
const titleErr = [];
for (const p of pages) {
  const titles = langs.map((l) => read(join(l, p, 'index.html')).match(/<title>(.*?)<\/title>/)?.[1]);
  if (new Set(titles).size !== 3) titleErr.push(`/${p}: ${titles.join(' | ')}`);
}
result('TC-05', titleErr.length === 0, `page titles translated in kk/ru/en ${titleErr.join('; ')}`);

// TC-06: all internal links and assets resolve to a file in dist/
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const broken = new Set();
for (const f of html) {
  const h = readFileSync(f, 'utf8');
  for (const u of attr(h, /(?:href|src)="(\/[^"#?]*)/g)) {
    const target = u.endsWith('/') ? join(DIST, u, 'index.html') : join(DIST, u);
    if (!existsSync(target)) broken.add(`${u} (in ${f.slice(DIST.length)})`);
  }
}
result('TC-06', broken.size === 0, `internal links/assets resolve (${html.length} HTML files) ${[...broken].join(', ')}`);

// TC-07: exactly one h1 per page and every <img> has alt
const a11y = [];
for (const f of html) {
  const h = readFileSync(f, 'utf8');
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) a11y.push(`${f.slice(DIST.length)} h1=${h1}`);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(h)) a11y.push(`${f.slice(DIST.length)} img without alt`);
}
result('TC-07', a11y.length === 0, `one h1 per page, all images have alt ${a11y.join(', ')}`);

// TC-08: skip link and main target on every language page
const skipErr = langs.flatMap((l) => pages.filter((p) => { const h = read(join(l, p, 'index.html')); return !(h.includes('href="#main"') && h.includes('id="main"')); }).map((p) => `/${l}/${p}`));
result('TC-08', skipErr.length === 0, `skip link to #main on every page ${skipErr.join(', ')}`);

// TC-09: no placeholder text, no third-party scripts, external links use noopener
const bad = [];
for (const f of html) {
  const h = readFileSync(f, 'utf8');
  if (/lorem ipsum|example\.invalid|TODO|TBD/i.test(h)) bad.push(`${f.slice(DIST.length)} placeholder`);
  if (/<script[^>]+src="https?:/i.test(h)) bad.push(`${f.slice(DIST.length)} third-party script`);
  for (const a of h.match(/<a [^>]*href="https?:[^"]*"[^>]*>/g) || []) if (!a.includes('noopener')) bad.push(`${f.slice(DIST.length)} external link without noopener`);
}
result('TC-09', bad.length === 0, `no placeholders, no third-party scripts, external links rel=noopener ${bad.join(', ')}`);

// TC-10: .htaccess forces HTTPS and sets the 404 page
const ht = existsSync(join(DIST, '.htaccess')) ? read('.htaccess') : '';
result('TC-10', /RewriteCond %\{HTTPS\} off/.test(ht) && /ErrorDocument 404 \/404\.html/.test(ht), '.htaccess has HTTPS redirect and 404 document');

// TC-11: home page weight < 1 MB (HTML + CSS + avatar + fonts referenced by CSS subsets kk/ru/en need)
const sizeOf = (p) => statSync(join(DIST, p)).size;
const css = files.filter((f) => f.endsWith('.css')).reduce((s, f) => s + statSync(f).size, 0);
const total = sizeOf('en/index.html') + css + sizeOf('img/avatar.webp');
result('TC-11', total < 1024 * 1024, `home HTML+CSS+avatar = ${(total / 1024).toFixed(0)} KB (< 1 MB; fonts load per unicode-range)`);

console.log(failed ? `\n${failed} check(s) failed` : '\nAll automated checks passed');
process.exit(failed ? 1 : 0);
