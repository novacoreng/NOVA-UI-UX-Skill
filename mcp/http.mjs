import { createHash, timingSafeEqual } from 'node:crypto';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createServer } from './server.mjs';
const split = value => (value||'').split(',').map(v=>v.trim()).filter(Boolean);
const hash = value => createHash('sha256').update(value).digest();
const error = (status,message) => new Response(JSON.stringify({jsonrpc:'2.0',error:{code:-32000,message},id:null}),{status,headers:{'content-type':'application/json','cache-control':'no-store','x-content-type-options':'nosniff',...(status===401?{'www-authenticate':'Bearer realm="NOVA MCP"'}:{}),...(status===405?{allow:'POST'}:{})}});
export async function handleHttp(request,env=process.env) {
  const token=env.NOVA_MCP_TOKEN, hosts=split(env.NOVA_MCP_ALLOWED_HOSTS), origins=split(env.NOVA_MCP_ALLOWED_ORIGINS);
  if (!token || token.length<32 || !hosts.length) return error(503,'Remote MCP is not configured');
  const host=request.headers.get('host')||new URL(request.url).host;
  if (!hosts.includes(host)) return error(403,'Host not allowed');
  const origin=request.headers.get('origin');
  if (origin && !origins.includes(origin)) return error(403,'Origin not allowed');
  const auth=request.headers.get('authorization')||'';
  if (!auth.startsWith('Bearer ') || !timingSafeEqual(hash(auth.slice(7)),hash(token))) return error(401,'Unauthorized');
  if (request.method!=='POST') return error(405,'Stateless MCP supports POST only');
  if (request.headers.has('mcp-session-id')) return error(400,'Sessions are not supported');
  const transport=new WebStandardStreamableHTTPServerTransport({sessionIdGenerator:undefined,enableJsonResponse:true,maxRequestBodySize:65536});
  const server=createServer();
  try {
    await server.connect(transport);
    const response=await transport.handleRequest(request);
    const headers=new Headers(response.headers);
    headers.set('cache-control','no-store');headers.set('x-content-type-options','nosniff');
    return new Response(response.body,{status:response.status,headers});
  } catch {return error(500,'MCP request failed');} finally {await server.close();}
}
