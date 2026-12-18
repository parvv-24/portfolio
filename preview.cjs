const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, 'dist');
const types = {'.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.png':'image/png','.html':'text/html; charset=utf-8'};
const server = http.createServer((req, res) => {
 let page=req.url.split('?')[0];
 if (page === '/learn.html') {
   res.setHeader("Content-Type","text/html; charset=utf-8");
   res.setHeader("Cache-Control","no-store");
   fs.createReadStream(path.join(__dirname,'learn.html')).pipe(res);
   return;
 }
 if (page.startsWith('/dist/')) page = page.slice(5);
 const file = path.join(root,page==='/'?'index.html':page);
 if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
 res.setHeader("Content-Type",types[path.extname(file)]||"text/plain");
 res.setHeader("Cache-Control","no-store");
 fs.createReadStream(file).pipe(res);
});
const port = process.argv.includes('--workshop') ? 8079 : 8078;
server.listen(port,'127.0.0.1',()=>console.log('Local http://127.0.0.1:'+port+'/'));
