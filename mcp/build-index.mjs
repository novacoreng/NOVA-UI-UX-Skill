import { readFile, realpath, lstat, mkdir, writeFile } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const paths = JSON.parse(await readFile(new URL('./knowledge-files.json', import.meta.url), 'utf8'));
const allowed = /^(?:README\.md|CLAUDE\.md|LICENSE|skill\.json|docs\/[\w./-]+\.md|\.claude\/skills\/nova-ui-ux-skill\/[\w./-]+\.(?:md|py)|src\/nova-ui-ux\/[\w./-]+\.(?:md|ts|mjs|css)|examples\/adaptive-design\/index\.html|scripts\/validate_skill\.py|tests\/adaptive\.test\.mjs|vendor\/README\.md)$/;
if (!Array.isArray(paths) || !paths.length || new Set(paths).size !== paths.length) throw Error('Invalid knowledge manifest');
const files = [];
for (const path of paths.sort()) {
  if (typeof path !== 'string' || !allowed.test(path) || path.split('/').some(p => p === '..' || p === '.' || !p)) throw Error('Invalid knowledge path');
  const target = resolve(root, path);
  if (relative(root, await realpath(target)) !== path.split('/').join(sep) || !(await lstat(target)).isFile()) throw Error('Non-regular knowledge file: ' + path);
  const bytes = await readFile(target);
  if (bytes.length > 256_000 || bytes.includes(0)) throw Error('Invalid knowledge file: ' + path);
  const text = new TextDecoder('utf-8', {fatal:true}).decode(bytes);
  files.push({path, text, sha256: createHash('sha256').update(bytes).digest('hex')});
}
const snapshot = { digest: createHash('sha256').update(JSON.stringify(files)).digest('hex'), files };
await mkdir(new URL('./generated/', import.meta.url), {recursive:true});
await writeFile(new URL('./generated/knowledge.json', import.meta.url), JSON.stringify(snapshot));
console.log('Indexed ' + files.length + ' reviewed files; digest ' + snapshot.digest);
