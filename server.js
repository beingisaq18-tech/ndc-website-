// Zero-dependency Node server: static files + JSON API. Run: node server.js
const http=require("http"),fs=require("fs"),path=require("path");
const PORT=process.env.PORT||3000, ADMIN_KEY=process.env.ADMIN_KEY||"change-me";
const PUB=path.join(__dirname,"public"), DATA=path.join(__dirname,"data");
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".mp4":"video/mp4",".ico":"image/x-icon"};
const hits=new Map();
const limited=ip=>{const n=Date.now(),a=(hits.get(ip)||[]).filter(t=>n-t<6e5);a.push(n);hits.set(ip,a);return a.length>5};
const send=(res,code,body,type="application/json")=>{res.writeHead(code,{"Content-Type":type,"X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"});res.end(typeof body==="string"||Buffer.isBuffer(body)?body:JSON.stringify(body))};
const clean=(s,n)=>String(s||"").replace(/[<>]/g,"").trim().slice(0,n);
const readFile=f=>{try{return JSON.parse(fs.readFileSync(f,"utf8"))}catch{return []}};

http.createServer((req,res)=>{
  const url=new URL(req.url,"http://x"), p=decodeURIComponent(url.pathname);
  if(p==="/api/content"&&req.method==="GET") return send(res,200,fs.readFileSync(path.join(DATA,"content.json")));
  if(p==="/api/enquiry"&&req.method==="POST"){
    let b="";req.on("data",c=>{b+=c;if(b.length>1e4)req.destroy()});
    return req.on("end",()=>{
      let d;try{d=JSON.parse(b)}catch{return send(res,400,{error:"Invalid request"})}
      if(d.website) return send(res,200,{ok:true});               // honeypot for bots
      const ip=req.socket.remoteAddress;
      if(limited(ip)) return send(res,429,{error:"Too many requests. Please try again later."});
      const e={name:clean(d.name,80),phone:clean(d.phone,15),email:clean(d.email,100),course:clean(d.course,30),message:clean(d.message,600),at:new Date().toISOString()};
      if(e.name.length<2||!/^[0-9+ ]{10,15}$/.test(e.phone)) return send(res,422,{error:"Please enter your name and a valid phone number."});
      const f=path.join(DATA,"enquiries.json"),all=readFile(f);all.push(e);fs.writeFileSync(f,JSON.stringify(all,null,2));
      send(res,201,{ok:true});
    });
  }
  if(p==="/api/enquiries"&&req.method==="GET"){
    if(req.headers["x-admin-key"]!==ADMIN_KEY) return send(res,401,{error:"Wrong admin key"});
    return send(res,200,readFile(path.join(DATA,"enquiries.json")).reverse());
  }
  let f=path.join(PUB,p==="/"?"index.html":p); if(!path.extname(f)&&fs.existsSync(f+".html")) f+=".html";
  if(!f.startsWith(PUB)) return send(res,403,"Forbidden","text/plain");
  fs.readFile(f,(err,buf)=>err?send(res,404,"<h1>Page not found</h1><a href='/'>Go home</a>","text/html"):send(res,200,buf,MIME[path.extname(f)]||"application/octet-stream"));
}).listen(PORT,()=>console.log(`NDC site running at http://localhost:${PORT}  (admin: /admin.html)`));
