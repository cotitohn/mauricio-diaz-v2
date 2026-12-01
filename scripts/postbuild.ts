import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { renderPageMd, renderRootMd } from '../src/lib/render-markdown.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const facts = JSON.parse(readFileSync(join(root, 'src/generated/facts.json'), 'utf8')) as {
	generatedAt: string;
};
const gate = parseYaml(readFileSync(join(root, 'src/content/gate/root.yaml'), 'utf8'));
const es = parseYaml(readFileSync(join(root, 'src/content/landing/es.yaml'), 'utf8'));
const en = parseYaml(readFileSync(join(root, 'src/content/landing/en.yaml'), 'utf8'));

writeFileSync(join(dist, 'index.md'), renderRootMd(gate, facts.generatedAt));
writeFileSync(join(dist, 'es', 'index.md'), renderPageMd(es, facts.generatedAt));
writeFileSync(join(dist, 'en', 'index.md'), renderPageMd(en, facts.generatedAt));

console.log('postbuild wrote index.md twins (root, es, en)');