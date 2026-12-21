import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { handleHttp } from './http.mjs';
const port=Number(process.env.NOVA_MCP_PORT||8787);
if (!Number.isInteger(port)||port<1||port>65535) throw Error('Invalid NOVA_MCP_PORT');
const env={...process.env,NOVA_MCP_ALLOWED_HOSTS:process.env.NOVA_MCP_ALLOWED_HOSTS||'127.0.0.1:'+port};
if (!env.NOVA_MCP_TOKEN || env.NOVA_MCP_TOKEN.length<32) throw Error('Set NOVA_MCP_TOKEN (at least 32 characters)');
createServer(async(req,res)=>{
  try{
    if (!['/mcp','/api/mcp'].includes(req.url)) {res.writeHead(404);res.end();return;}
    const response=await handleHttp(new Request('http://127.0.0.1:'+port+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Readable.toWeb(req),duplex:'half'})}),env);
    res.writeHead(response.status,Object.fromEntries(response.headers));
    if(response.body) Readable.fromWeb(response.body).pipe(res);else res.end();
  }catch{res.writeHead(500);res.end();}
}).listen(port,'127.0.0.1',()=>console.error('NOVA MCP listening on loopback port '+port));
