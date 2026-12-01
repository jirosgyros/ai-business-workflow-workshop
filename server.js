import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {calculateEstimate} from './src/pricing.js';
import {interpretNotes} from './src/ai.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(root,'public');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8'};
const port = Number(process.env.PORT || 3000);

// No framework or npm dependencies. Only binds to localhost for classroom use.
http.createServer(async(req,res)=>{
  const send = (status,data) => {res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
  try {
    if(req.url === '/api/interpret' && req.method === 'POST'){
      const body = await readJson(req);
      return send(200,{result:await interpretNotes(body.notes)});
    }
    if(req.url === '/api/estimate' && req.method === 'POST'){
      const body = await readJson(req);
      return send(200,{result:calculateEstimate(body)});
    }
    if(req.method !== 'GET') return send(405,{error:'Method not allowed'});
    const pathname = new URL(req.url,'http://localhost').pathname;
    const files = {'/':'index.html','/index.html':'index.html','/styles.css':'styles.css','/app.js':'app.js','/rate-card-csv.js':'rate-card-csv.js'};
    const filename = files[pathname];
    if(!filename) return send(404,{error:'Not found'});
    const data=await readFile(path.join(publicDir,filename));
    res.writeHead(200,{'Content-Type':mime[path.extname(filename)] || 'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(data);
  }catch(e){send(e.statusCode || 400,{error:e.message || 'Request failed'});}
}).listen(port,'127.0.0.1',()=>console.log(`Workshop app: http://localhost:${port}`));

async function readJson(req){
  let body='';
  for await (const chunk of req){body+=chunk;if(body.length>20000)throw new Error('Request too large');}
  return JSON.parse(body || '{}');
}
