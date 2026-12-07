#!/usr/bin/env node
/**
 * Copy the app's legal texts into this site, byte for byte.
 *
 * Usage: npm run legal:sync -- <path-to-app-repo>
 *
 * Source of truth: <app repo>/content/legal/{terminos,privacidad,creditos}.md (Spanish)
 * and content/legal/en/*.md (English). Destination: src/content/legal/{es,en}/.
 * Fails if a file is missing, still has a [[POR COMPLETAR: ...]] marker, or if the
 * Spanish and English versions of Terms or Privacy differ.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KEYS = ['terminos', 'privacidad', 'creditos'];
const VERSIONED = ['terminos', 'privacidad'];
const MARKER = '[[POR COMPLETAR:';

const fail = (message) => {
  console.error(`legal:sync: ${message}`);
  process.exit(1);
};

const appRepo = process.argv[2];
if (!appRepo) fail('missing argument: path to the app repo (f-rolfo/tcmlearn)');
const legalDir = resolve(appRepo, 'content/legal');
if (!existsSync(legalDir)) fail(`not found: ${legalDir}`);

// Warn when the app checkout is not on an up-to-date develop.
try {
  const git = (...args) => execFileSync('git', ['-C', appRepo, ...args], { encoding: 'utf8' }).trim();
  const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
  if (branch !== 'develop') console.warn(`legal:sync: warning: app repo is on '${branch}', not 'develop'`);
  const behind = git('rev-list', '--count', 'HEAD..@{upstream}');
  if (behind !== '0') console.warn(`legal:sync: warning: app repo is ${behind} commits behind its upstream`);
} catch {
  console.warn('legal:sync: warning: could not check the app repo branch');
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sources = [];
for (const key of KEYS) {
  sources.push({ lang: 'es', key, from: join(legalDir, `${key}.md`) });
  sources.push({ lang: 'en', key, from: join(legalDir, 'en', `${key}.md`) });
}

const versions = {};
for (const { lang, key, from } of sources) {
  if (!existsSync(from)) fail(`missing source file: ${from}`);
  const text = readFileSync(from, 'utf8');
  if (text.includes(MARKER)) fail(`${from} still contains ${MARKER} ...]]`);
  const match = text.match(/\*\*(?:Versión|Version):\*\*\s*([0-9]+\.[0-9]+\.[0-9]+)/);
  versions[`${lang}/${key}`] = match ? match[1] : null;
}

for (const key of VERSIONED) {
  const es = versions[`es/${key}`];
  const en = versions[`en/${key}`];
  if (!es || !en) fail(`no version line in ${key}.md (es: ${es}, en: ${en})`);
  if (es !== en) fail(`version mismatch in ${key}.md: es ${es}, en ${en}`);
}

for (const { lang, key, from } of sources) {
  const to = join(root, 'src/content/legal', lang, `${key}.md`);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  const version = versions[`${lang}/${key}`];
  console.log(`copied ${lang}/${key}.md${version ? ` (v${version})` : ''}`);
}
