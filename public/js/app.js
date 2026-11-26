const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const UN=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=75`;
const img=(slot,fb,alt="")=>`<img data-slot="${slot}" data-fb="${fb}" alt="${alt}" loading="lazy">`;
const PAGES=[["index","Home"],["about","About"],["departments","Departments"],["campus","Campus"],["placements","Careers"],["admissions","Admissions"],["contact","Contact"]];
const page=document.body.dataset.page;

// local image first (images/<slot>.png|jpg|jpeg|webp), stock photo only if none exists
function slots(root=document){$$("img[data-slot]:not([data-d])",root).forEach(im=>{im.dataset.d=1;const ex=["png","jpg","jpeg","webp"];let i=0;
 im.onload=()=>im.style.display="";
 im.onerror=()=>{i++;if(i<ex.length)im.src=`images/${im.dataset.slot}.${ex[i]}`;else if(im.dataset.fb&&i===ex.length)im.src=UN(im.dataset.fb);else im.style.display="none"};
 im.src=`images/${im.dataset.slot}.${ex[0]}`})}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
const reveal=()=>$$(".rv:not(.in)").forEach(e=>io.observe(e));
function count(el){const t=+el.dataset.n,s=el.dataset.s||"";let st;const f=ts=>{st??=ts;const p=Math.min((ts-st)/1400,1);el.textContent=Math.round(t*(1-(1-p)**3))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);cio.unobserve(e.target)}}));

const head=(t,p)=>`<div class="pg"><div class="wrap"><h1 style="font-size:clamp(36px,5vw,64px)">${t}</h1><p>${p}</p></div></div>`;
const deptCard=d=>`<a class="card rv" href="departments.html#${d.id}">${img("dept_"+d.id,d.img,d.name)}<div class="b"><h3>${d.name}</h3><p>${d.full}</p><span class="more">Explore programme</span></div></a>`;
const leader=l=>`<div class="card rv"><div class="ph">${img(l.slot,"",l.role)}<span>${l.role[0]}</span></div><div class="b"><h3>${l.role}</h3><p>${l.name||""}</p><p>${l.text}</p></div></div>`;
const faq=f=>f.map(q=>`<div class="q"><button>${q[0]}</button><div><p>${q[1]}</p></div></div>`).join("");

const R={
index:c=>`<section class="hero"><video muted loop playsinline autoplay><source src="images/hero.mp4"></video>${img("hero1","photo-1562774053-701939374585")}
<div class="wrap"><h1><span class="ln1"><span>Calm classrooms.</span></span><span class="ln1"><span>Serious careers.</span></span></h1>
<p>${c.college.name} in Hosapete offers BCA, B.Com, BBA and B.Ed, affiliated to ${c.college.affiliation}.</p>
<div class="row"><a class="btn" href="admissions.html">Apply for admission</a><a class="btn ln" href="departments.html">View programmes</a></div></div></section>
<div class="wrap strip">${c.stats.map(s=>`<div><b data-n="${s.n}" data-s="${s.s}">0</b><span>${s.l}</span></div>`).join("")}</div>
<section class="sec"><div class="wrap"><h2>Programmes</h2><p class="lede">Four degrees, each with labs, practice hours and mentoring.</p><div class="grid">${c.depts.map(deptCard).join("")}</div></div></section>
<section class="sec alt"><div class="wrap split"><div class="rv"><h2>Small classes, close attention</h2><p class="lede">${c.college.name} was established in ${c.college.est} and is managed by ${c.college.society}. We keep batches manageable so that teachers know every student.</p><ul class="tick"><li>Lab-first teaching in BCA and B.Com</li><li>College bus across Hosapete and nearby villages</li><li>Placement cell, mock interviews and industry talks</li></ul><a class="btn" href="about.html">About the college</a></div>${img("about1","photo-1523050854058-8df90110c9f1","Students")}</div></section>
<section class="sec dk"><div class="wrap"><h2>Campus facilities</h2><div class="grid">${c.facilities.slice(0,3).map(f=>`<div class="card rv">${img(f.slot,f.img,f.t)}<div class="b"><h3>${f.t}</h3><p>${f.d}</p></div></div>`).join("")}</div><p style="margin-top:28px"><a class="btn ln" href="campus.html">See the whole campus</a></p></div></section>
<section class="sec"><div class="wrap" style="max-width:820px"><div id="rq"></div></div></section>`,
about:c=>`${head("About the college","A young institution with a clear promise: honest teaching, steady guidance and skills that employers value.")}
<section class="sec"><div class="wrap split">${img("about2","photo-1541339907198-e08756dedf3f","Campus")}<div class="rv"><h2>Our story</h2><p>${c.college.name}, ${c.college.place}, began in ${c.college.est} as a private un-aided college managed by ${c.college.society}. It is affiliated to ${c.college.affiliation}.</p><p style="margin-top:12px">We offer BCA, B.Com, BBA and B.Ed, with certification courses and CA coaching alongside. Freshers' day, ethnic day and cultural events keep campus life active.</p></div></div></section>
<section class="sec alt"><div class="wrap"><div class="grid"><div class="card rv"><div class="b"><h3>Vision</h3><p>To be the first choice for quality, affordable degree education in the Hosapete region.</p></div></div><div class="card rv"><div class="b"><h3>Mission</h3><p>Combine strong fundamentals with practical skills, discipline and ethics.</p></div></div><div class="card rv"><div class="b"><h3>Values</h3><p>Respect, honesty, punctuality and care for every student.</p></div></div></div></div></section>
<section class="sec"><div class="wrap"><h2>Management and leadership</h2><p class="lede">The people who govern and lead the college.</p><div class="grid">${c.leaders.map(leader).join("")}</div></div></section>`,
departments:c=>`${head("Departments","Choose a programme to see subjects, labs, faculty and career paths.")}<section class="sec"><div class="wrap"><div class="tabs">${c.depts.map(d=>`<a href="#${d.id}" data-id="${d.id}">${d.name}</a>`).join("")}</div><div id="dp"></div></div></section>`,
campus:c=>`${head("Campus life","Library, labs, transport, canteen and events, all within one campus.")}
<section class="sec"><div class="wrap"><div class="grid">${c.facilities.map(f=>`<div class="card rv">${img(f.slot,f.img,f.t)}<div class="b"><h3>${f.t}</h3><p>${f.d}</p></div></div>`).join("")}</div></div></section>
<section class="sec alt"><div class="wrap split"><div><h2>Bus timings</h2><p class="lede" style="margin-bottom:20px">Please confirm routes with the office each year.</p><table><tr><th>Route</th><th>Morning</th><th>Evening</th></tr>${c.bus.map(b=>`<tr><td>${b.route}</td><td>${b.am}</td><td>${b.pm}</td></tr>`).join("")}</table></div><div><h2>Canteen</h2><p class="lede">Open ${c.canteen.hours}.</p><ul class="tick">${c.canteen.items.map(i=>`<li>${i}</li>`).join("")}</ul></div></div></section>
<section class="sec"><div class="wrap"><h2>Gallery</h2><div class="gal">${[1,2,3,4,5,6].map((n,k)=>img("collage"+n,["photo-1523050854058-8df90110c9f1","photo-1522202176988-66273c2fd55f","photo-1517048676732-d65bc937f952","photo-1523240795612-9a054b0db644","photo-1509062522246-3755977927d7","photo-1541339907198-e08756dedf3f"][k],"Campus")).join("")}</div></div></section>`,
placements:c=>`${head("Careers and placements","What you can do after each degree, and how we prepare you.")}
<section class="sec"><div class="wrap"><h2>How we prepare you</h2><div class="grid">${c.placeSteps.map((s,i)=>`<div class="card rv"><div class="b"><h3>${i+1}. ${s.t}</h3><p>${s.d}</p></div></div>`).join("")}</div></div></section>
<section class="sec dk"><div class="wrap"><h2>Scope after each degree</h2><div class="grid">${c.depts.map(d=>`<div class="card rv"><div class="b"><h3>${d.name}</h3><ul class="tick">${d.careers.map(x=>`<li>${x}</li>`).join("")}</ul></div></div>`).join("")}</div></div></section>
<section class="sec"><div class="wrap strip" style="margin-top:0">${c.stats.slice(2).map(s=>`<div><b data-n="${s.n}" data-s="${s.s}">0</b><span>${s.l}</span></div>`).join("")}</div></section>`,
admissions:c=>`${head("Admissions","Four simple steps. Send an enquiry and the office will call you back.")}
<section class="sec"><div class="wrap split" style="align-items:start"><div><h2>How to apply</h2><ul class="tick">${c.steps.map(s=>`<li>${s}</li>`).join("")}</ul><h3 style="margin-top:28px">Documents</h3><ul class="tick">${c.docs.map(s=>`<li>${s}</li>`).join("")}</ul></div>
<form id="f"><h3>Admission enquiry</h3><input name="name" placeholder="Full name" required minlength="2"><input name="phone" placeholder="Phone number" required inputmode="tel"><input name="email" type="email" placeholder="Email (optional)"><select name="course">${c.depts.map(d=>`<option>${d.name}</option>`).join("")}</select><textarea name="message" rows="3" placeholder="Your question (optional)"></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off"><button class="btn">Send enquiry</button><p id="msg"></p></form></div></section>`,
contact:c=>`${head("Contact","Visit us, call, or message on WhatsApp.")}
<section class="sec"><div class="wrap split"><div><h2>Find us</h2><p>${c.college.place}</p><p style="margin-top:10px">Phone: ${c.college.phone}<br>Email: ${c.college.email}<br>${c.college.hours}</p><p style="margin-top:20px"><a class="btn" href="https://wa.me/${c.college.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a></p></div><iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=National+Degree+College+Hosapete&output=embed"></iframe></div></section>
<section class="sec alt"><div class="wrap" style="max-width:860px"><h2>Frequently asked questions</h2>${faq(c.faq)}</div></section>
<section class="sec"><div class="wrap" style="max-width:820px"><div id="rq"></div></div></section>`};

function dept(c){const id=(location.hash||"#"+c.depts[0].id).slice(1),d=c.depts.find(x=>x.id===id)||c.depts[0];
 $$(".tabs a").forEach(a=>a.classList.toggle("on",a.dataset.id===d.id));
 $("#dp").innerHTML=`<div class="split">${img("dept_"+d.id,d.img,d.name)}<div><h2>${d.full}</h2><p class="lede">${d.intro}</p><div class="facts"><div><small>Duration</small>${d.dur}</div><div><small>Eligibility</small>${d.elig}</div></div></div></div>
 <div class="grid" style="margin-top:50px"><div class="card"><div class="b"><h3>Subjects</h3><ul class="tick">${d.subjects.map(s=>`<li>${s}</li>`).join("")}</ul></div></div><div class="card"><div class="b"><h3>Labs and facilities</h3><ul class="tick">${d.labs.map(s=>`<li>${s}</li>`).join("")}</ul></div></div><div class="card"><div class="b"><h3>Careers</h3><ul class="tick">${d.careers.map(s=>`<li>${s}</li>`).join("")}</ul></div></div></div>
 <h2 style="margin-top:60px">Faculty</h2><p class="lede">Our lecturers are experienced, qualified and approachable.</p><div class="grid">${d.faculty.map(f=>`<div class="card"><div class="b"><h3>${f.role}</h3><p>${f.spec}</p></div></div>`).join("")}</div>`;slots($("#dp"))}

async function init(){
 const c=await (await fetch("/api/content")).json();
 document.body.insertAdjacentHTML("afterbegin",`<header><div class="wrap"><a class="brand" href="index.html">${c.college.name}<small>Hosapete · Est. ${c.college.est}</small></a><button id="mb" aria-label="Menu">☰</button><nav>${PAGES.map(p=>`<a href="${p[0]}.html" class="${p[0]===page?"on":""}">${p[1]}</a>`).join("")}</nav></div></header><main id="m"></main>
 <footer><div class="wrap"><div><h3>${c.college.name}</h3><p>${c.college.place}</p><p>Affiliated to ${c.college.affiliation}. Managed by ${c.college.society}.</p></div><div><h3>Pages</h3>${PAGES.map(p=>`<a href="${p[0]}.html">${p[1]}</a>`).join("")}</div><div><h3>Contact</h3><p>${c.college.phone}</p><p>${c.college.email}</p></div><div class="cp">© ${new Date().getFullYear()} ${c.college.name}</div></div></footer>
 <a id="wa" href="https://wa.me/${c.college.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 32 32" width="28" fill="#fff"><path d="M16 3a13 13 0 0 0-11 19.800L3 29l6.400-2A13 13 0 1 0 16 3zm6.800 17.700c-.3.800-1.700 1.500-2.300 1.600-.6.100-1.300.200-4.200-.900-3.500-1.400-5.800-5-6-5.200s-1.400-1.900-1.400-3.600.9-2.500 1.200-2.900c.3-.4.700-.4 1-.4h.6c.2 0 .5-.1.800.600l1 2.500c.1.200.1.400 0 .600l-.4.600-.5.500c-.2.200-.4.400-.2.800.2.400 1 1.600 2 2.400 1.400 1.200 2.400 1.500 2.800 1.700.4.200.6.200.8-.1l1-1.200c.3-.3.500-.3.800-.2l2.300 1.100c.4.200.6.300.8.500.1.200.1.800-.2 1.600z"/></svg></a><div id="lb"></div>`);
 $("#mb").onclick=()=>$("nav").classList.toggle("open");
 $("#m").innerHTML=R[page](c);
 if(page==="departments"){dept(c);addEventListener("hashchange",()=>dept(c))}
 const rq=$("#rq");if(rq){const r=c.reviews[0];let i=0;const show=()=>{const v=c.reviews[i];rq.innerHTML=`<blockquote>“${v[0]}”<cite>${v[1]}</cite></blockquote>`};show();setInterval(()=>{i=(i+1)%c.reviews.length;show()},5000)}
 $$(".q button").forEach(b=>b.onclick=()=>{const q=b.parentElement,d=$("div",q);d.style.maxHeight=q.classList.toggle("on")?d.scrollHeight+"px":0});
 $$("[data-n]").forEach(e=>cio.observe(e));
 const f=$("#f");if(f)f.onsubmit=async e=>{e.preventDefault();const m=$("#msg");m.className="";m.textContent="Sending…";
  try{const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))}),j=await r.json();
   if(r.ok){m.className="ok";m.textContent="Thank you. We have your enquiry and will call you soon.";f.reset()}else{m.className="er";m.textContent=j.error||"Something went wrong."}}
  catch{m.className="er";m.textContent="Could not reach the server. Please call or WhatsApp us."}};
 $$(".gal img").forEach(g=>g.onclick=()=>{$("#lb").innerHTML=`<img src="${g.src}" alt="">`;$("#lb").classList.add("on")});$("#lb").onclick=()=>$("#lb").classList.remove("on");
 const v=$(".hero video");if(v)$("source",v).onerror=()=>v.remove();
 slots();reveal();
}
init();
