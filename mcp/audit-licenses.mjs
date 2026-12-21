import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
const lock=JSON.parse(await readFile(new URL('../package-lock.json',import.meta.url),'utf8'));
const licenses=[];
const noticeText=[];
for(const [path,pkg] of Object.entries(lock.packages)) {
  if(!path) continue;
  const dir=new URL('../'+path+'/',import.meta.url);
  const manifest=JSON.parse(await readFile(new URL('package.json',dir),'utf8'));
  const notices=(await readdir(dir)).filter(n=>/^(license|licence|copying|notice)([._-]|$)/i.test(n));
  licenses.push({name:manifest.name,version:pkg.version,license:manifest.license||'UNKNOWN',notices});
  for(const name of notices) noticeText.push(manifest.name+'@'+pkg.version+' / '+name+'\n'+await readFile(new URL(name,dir),'utf8'));
}
const allowed=new Set(['MIT','ISC','Apache-2.0','BSD-2-Clause','BSD-3-Clause','0BSD','(MIT OR CC0-1.0)','CC0-1.0','BlueOak-1.0.0']);
for(const row of licenses) console.log(row.name+'@'+row.version+' | '+row.license+' | '+row.notices.join(', '));
const review=licenses.filter(row=>!allowed.has(row.license)||!row.notices.length);
if(review.length){console.error('Manual review required:',review);process.exitCode=1;}

await mkdir(new URL('./generated/',import.meta.url),{recursive:true});
await writeFile(new URL('./generated/third-party-notices.txt',import.meta.url),noticeText.join('\n\n'));
