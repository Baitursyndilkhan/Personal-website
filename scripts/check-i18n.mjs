// Fails the build if kk/ru/en content files differ in structure (missing keys, array lengths)
// or contain empty strings. Implements NFR "three-language parity" (see docs/requirements.md).
import { readFileSync } from 'node:fs';

const langs = ['kk', 'ru', 'en'];
const data = Object.fromEntries(
  langs.map((l) => [l, JSON.parse(readFileSync(new URL(`../src/i18n/${l}.json`, import.meta.url), 'utf8'))]),
);

const errors = [];
function walk(ref, other, lang, path) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(other)) return errors.push(`${lang}: ${path} should be an array`);
    if (ref.length !== other.length) errors.push(`${lang}: ${path} has ${other.length} items, en has ${ref.length}`);
    ref.forEach((v, i) => walk(v, other[i], lang, `${path}[${i}]`));
  } else if (ref && typeof ref === 'object') {
    if (!other || typeof other !== 'object') return errors.push(`${lang}: ${path} missing`);
    for (const k of Object.keys(ref)) walk(ref[k], other[k], lang, path ? `${path}.${k}` : k);
    for (const k of Object.keys(other)) if (!(k in ref)) errors.push(`${lang}: extra key ${path}.${k}`);
  } else if (typeof ref === 'string') {
    if (typeof other !== 'string') errors.push(`${lang}: ${path} missing or not text`);
    else if (other.trim() === '' && ref.trim() !== '') errors.push(`${lang}: ${path} is empty`);
  }
}
for (const l of ['kk', 'ru']) walk(data.en, data[l], l, '');

if (errors.length) {
  console.error(`i18n parity check failed (${errors.length}):\n` + errors.join('\n'));
  process.exit(1);
}
console.log('i18n parity check passed: kk, ru, en have identical structure.');
