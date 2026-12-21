import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {documents,search,read,uriFor,skillPath,topics} from '../mcp/knowledge.mjs';
import {handleHttp} from '../mcp/http.mjs';
import endpoint from '../api/mcp.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const env={NOVA_MCP_TOKEN:'test-token-not-a-secret-1234567890',NOVA_MCP_ALLOWED_HOSTS:'nova.test'};
const url='https://nova.test/api/mcp';
const auth={authorization:'Bearer '+env.NOVA_MCP_TOKEN,accept:'application/json, text/event-stream','content-type':'application/json'};
const request=(body,headers={},method='POST')=>new Request(url,{method,headers:{...auth,...headers},...(method==='POST'?{body:JSON.stringify(body)}:{})});
const rpc=(method,params={},id=1)=>({jsonrpc:'2.0',id,method,params});
test('manifest covers baseline knowledge and exact source bytes',async()=>{
  const paths=JSON.parse(await readFile(new URL('../mcp/knowledge-files.json',import.meta.url),'utf8'));
  assert.equal(documents.size,paths.length);
  for(const path of paths) assert.equal(documents.get(path).text,await readFile(new URL('../'+path,import.meta.url),'utf8'));
  const tracked=execFileSync('git',['ls-files'],{cwd:root,encoding:'utf8'}).trim().split('\n');
  for(const path of tracked.filter(p=>/^docs\/.+\.md$|^src\/nova-ui-ux\/.+\.(md|ts|mjs|css)$|^\.claude\/skills\/nova-ui-ux-skill\/.+\.(md|py)$/.test(p))) assert.ok(documents.has(path),path);
  assert.ok(!documents.has('vendor/react-three-fiber'));
});
test('search retrieves original topical sources and bounds results',()=>{
  for(const [q,pattern] of [['cross-device verification',/SECURE-SIGNUP|SKILL/],['maskable PWA',/PWA|BRANDING|SKILL/],['scroll responsive navigation',/adaptive/i],['fake reviews',/PRIVACY|LEGAL|SKILL/]]) assert.ok(search(q,10).some(m=>pattern.test(m.path)),q);
  assert.equal(search('zzzxzyxqwvu').length,0);
  assert.equal(search('navigation',2).length,2);
  assert.throws(()=>read('../../.env'));
  assert.throws(()=>read(skillPath,0));
  assert.equal(read(skillPath,1,2).endLine,2);
});
async function checkClient(client){
  const tools=await client.listTools();
  assert.equal(tools.tools.length,12);
  assert.ok(tools.tools.every(t=>t.annotations.readOnlyHint===true));
  const resources=await client.listResources();
  assert.equal(resources.resources.length,documents.size);
  const resource=await client.readResource({uri:uriFor(skillPath)});
  assert.equal(resource.contents[0].text,documents.get(skillPath).text);
  const prompts=await client.listPrompts();
  assert.equal(prompts.prompts.length,Object.keys(topics).length);
  for(const prompt of prompts.prompts){
    const response=await client.getPrompt({name:prompt.name,arguments:{project:'Test existing web app'}});
    assert.match(response.messages[0].content.text,/Guidance only/);
  }
  const result=await client.callTool({name:'nova_search_knowledge',arguments:{query:'safe area',limit:3}});
  assert.equal(JSON.parse(result.content[0].text).matches.length,3);
  for(const t of tools.tools.filter(t=>t.name.endsWith('workflow')||['nova_design_direction','nova_production_checklist','nova_secure_signup','nova_compliance_checklist','nova_adaptive_navigation'].includes(t.name))){
    const response=await client.callTool({name:t.name,arguments:{project:'Test web app',...(t.name==='nova_get_workflow'?{area:'build'}:{})}});
    assert.equal(response.isError,undefined,t.name);assert.ok(JSON.parse(response.content[0].text).sources.length);
  }
  const list=await client.callTool({name:'nova_list_knowledge',arguments:{}});
  assert.equal(JSON.parse(list.content[0].text).files.length,documents.size);
  const doc=await client.callTool({name:'nova_read_knowledge',arguments:{path:skillPath,startLine:1,lineCount:3}});
  assert.equal(JSON.parse(doc.content[0].text).endLine,3);
  const bad=await client.callTool({name:'nova_read_knowledge',arguments:{path:'../../.env'}});
  assert.equal(bad.isError,true);
  const invalid=await client.callTool({name:'nova_search_knowledge',arguments:{query:'test',limit:999}});
  assert.equal(invalid.isError,true);
}
test('actual SDK stdio client discovers and invokes all capabilities',async()=>{
  const client=new Client({name:'test',version:'1'});
  const transport=new StdioClientTransport({command:process.execPath,args:['mcp/stdio.mjs'],cwd:root,stderr:'pipe'});
  try{await client.connect(transport);await checkClient(client);}finally{await client.close();}
});
test('actual SDK Streamable HTTP client discovers and invokes all capabilities',async()=>{
  const client=new Client({name:'test',version:'1'});
  const transport=new StreamableHTTPClientTransport(new URL(url),{requestInit:{headers:{authorization:auth.authorization}},fetch:async(input,init)=>handleHttp(new Request(input,init),env)});
  try{await client.connect(transport);await checkClient(client);}finally{await client.close();}
});
test('HTTP security checks and errors',async()=>{
  assert.equal((await handleHttp(request(rpc('tools/list')),{})).status,503);
  assert.equal((await handleHttp(request(rpc('tools/list'),{authorization:'Bearer wrong'}),env)).status,401);
  assert.equal((await handleHttp(request(rpc('tools/list'),{host:'evil.test'}),env)).status,403);
  assert.equal((await handleHttp(request(rpc('tools/list'),{origin:'https://evil.test'}),env)).status,403);
  assert.equal((await handleHttp(request(null,{},'GET'),env)).status,405);
  assert.equal((await handleHttp(request(rpc('tools/list'),{'mcp-session-id':'bad'}),env)).status,400);
  assert.equal((await handleHttp(request(rpc('tools/list',{padding:'a'.repeat(70000)})),env)).status,413);
  const malformed=await handleHttp(new Request(url,{method:'POST',headers:auth,body:'{'}),env);
  assert.equal(malformed.status,400);
  const result=await handleHttp(request(rpc('tools/list')),env);
  assert.equal(result.status,200);assert.equal(result.headers.get('cache-control'),'no-store');
  assert.equal((await result.json()).result.tools.length,12);
  assert.equal(typeof endpoint.fetch,'function');
});

test('real loopback HTTP process interoperates with SDK client',async()=>{
  const {spawn}=await import('node:child_process');
  const {createServer}=await import('node:net');
  const probe=createServer();
  await new Promise(resolve=>probe.listen(0,'127.0.0.1',resolve));
  const port=probe.address().port;
  await new Promise(resolve=>probe.close(resolve));
  const child=spawn(process.execPath,['mcp/local-http.mjs'],{cwd:root,env:{...process.env,NOVA_MCP_PORT:String(port),NOVA_MCP_TOKEN:env.NOVA_MCP_TOKEN,NOVA_MCP_ALLOWED_HOSTS:'127.0.0.1:'+port},stdio:['ignore','ignore','pipe']});
  let timer;
  const client=new Client({name:'socket-test',version:'1'});
  try{
    await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('Loopback did not start')),5000);
      child.on('exit',code=>reject(Error('Loopback exited '+code)));
      child.stderr.on('data',chunk=>{if(String(chunk).includes('listening'))resolve();});
    });
    await client.connect(new StreamableHTTPClientTransport(new URL('http://127.0.0.1:'+port+'/mcp'),{requestInit:{headers:{authorization:auth.authorization}}}));
    assert.equal((await client.listTools()).tools.length,12);
    assert.equal((await client.listResources()).resources.length,documents.size);
    const denied=await fetch('http://127.0.0.1:'+port+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
    assert.equal(denied.status,401);
  }finally{clearTimeout(timer);await client.close();child.kill();}
});
