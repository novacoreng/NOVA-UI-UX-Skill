import snapshot from './generated/knowledge.json' with {type:'json'};

export const skillPath = '.claude/skills/nova-ui-ux-skill/SKILL.md';
export const documents = new Map(snapshot.files.map(f => [f.path, {...f, lines:f.text.split(/\r?\n/)}]));
export const digest = snapshot.digest;
export const uriFor = path => 'nova://knowledge/' + path.split('/').map(encodeURIComponent).join('/');
const words = value => [...new Set(value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])].filter(w => w.length > 1);
const chunks = [...documents.values()].flatMap(doc => {
  const result = [];
  for (let i=0; i<doc.lines.length; i+=35) {
    const lines=doc.lines.slice(i,i+45);
    result.push({path:doc.path, uri:uriFor(doc.path), startLine:i+1, endLine:i+lines.length, text:lines.join('\n')});
  }
  return result;
});
export function search(query, limit=8) {
  const terms=words(query), phrase=query.trim().toLowerCase();
  if (!terms.length) return [];
  return chunks.map(c => {
    const path=c.path.toLowerCase(), body=c.text.toLowerCase(), tokens=new Set(words(body));
    const score=terms.reduce((s,t)=>s+(path.includes(t)?5:0)+(tokens.has(t)?3:0)+(body.includes(t)?1:0),0)+(body.includes(phrase)?6:0);
    return {...c,score};
  }).filter(c=>c.score>0).sort((a,b)=>b.score-a.score||a.path.localeCompare(b.path)||a.startLine-b.startLine).slice(0,limit).map(c=>({...c,text:c.text.slice(0,6500)}));
}
export function read(path,startLine=1,lineCount=100) {
  const doc=documents.get(path);
  if (!doc) throw Error('Unknown knowledge path. Use nova_list_knowledge.');
  if (!Number.isSafeInteger(startLine)||startLine<1||startLine>doc.lines.length||!Number.isSafeInteger(lineCount)||lineCount<1||lineCount>200) throw Error('Invalid line range');
  const lines=doc.lines.slice(startLine,startLine+lineCount);
  return {path,uri:uriFor(path),sha256:doc.sha256,startLine,endLine:startLine+lines.length-1,totalLines:doc.lines.length,text:lines.join('\n')};
}
export const topics = Object.freeze({
  build:[skillPath,'docs/MASTER-BUILD-WORKFLOW.md','docs/PRD-TRD-DESIGN-SELECTION.md','docs/PRODUCTION-ENGINEERING-KNOWLEDGE.md'],
  design:[skillPath,'docs/PRD-TRD-DESIGN-SELECTION.md','docs/MODERN-VISUAL-DESIGN-PATTERNS.md','docs/NOVA-ADVANCED-VISUAL-SYSTEM.md'],
  adaptive:['.claude/skills/nova-ui-ux-skill/references/adaptive-design.md','src/nova-ui-ux/adaptive/navigation.mjs','src/nova-ui-ux/adaptive/adaptive.css','src/nova-ui-ux/adaptive/sheet.mjs'],
  branding:['docs/BRAND-IDENTITY-DESIGN-PROTOCOL.md','docs/APP-ICON-BRANDING-REQUIREMENTS.md'],
  pwa:['docs/PWA-INSTALLATION-IMPLEMENTATION.md','docs/APP-ICON-BRANDING-REQUIREMENTS.md'],
  auth:['docs/SECURE-SIGNUP-EMAIL-VERIFICATION.md','docs/PRODUCTION-ENGINEERING-KNOWLEDGE.md'],
  compliance:['docs/PRIVACY-CONSUMER-PROTECTION-GATE.md','docs/LEGAL-PRIVACY-ACCESSIBILITY-LAUNCH-CHECKLIST.md'],
  debug:['docs/DEBUGGING-KNOWLEDGE.md','docs/PRODUCTION-READINESS.md'],
  audit:['docs/MASTER-CAPABILITY-CHECKLIST.md','docs/PRODUCTION-READINESS.md','docs/RELEASE-CHECKLIST.md']
});
for(const paths of Object.values(topics)) for(const path of paths) if(!documents.has(path)) throw Error('Missing topic source: '+path);
