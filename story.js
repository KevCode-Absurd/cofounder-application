const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const PITCH=""; // put the video here when it is recorded, for example "a/pitch.mp4"
if(PITCH){$$("[data-pitch]").forEach(e=>e.hidden=false);$("#pitch video").src=PITCH}
$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",icon(e.dataset.ic)));
// people
const folk=$(".folk"),found=$(".found");
for(const k in PEOPLE){const p=PEOPLE[k];folk.insertAdjacentHTML("beforeend",`<button data-k="${k}" aria-pressed="false"><img src="a/${p.art}.webp" alt="" loading="lazy"><span><b>${p.name}</b><small style="font-size:inherit">${p.line}</small></span></button>`)}
function show(k){const p=PEOPLE[k],[m,,why]=p.ranks[0];
 $$("button",folk).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 found.innerHTML=`<h3><img src="a/flower.svg" alt="">Hey ${p.name}, here’s what I found</h3><div class="found-g"><dl>${p.found.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join("")}</dl><div><div class="pick"><strong>${MODELS[m].n}, starting with ${p.ideas[0][0]}</strong>${why}</div>${landing(p,m,p.ideas[0])}<a class="btn dark" href="product.html#${k}">${k==="kevin"?"See my whole journey":`See ${p.name}’s whole journey`}</a></div></div>${p.ex?`<p style="margin-top:18px;font-size:15px;color:var(--quiet)">${p.name} is an example.</p>`:""}`}
folk.onclick=e=>{const b=e.target.closest("button");if(b)show(b.dataset.k)};show("elena");
// ten
$(".strip").innerHTML=["d2c","local","software","agency","lead","amazon","shop","course","news","market"].map(k=>{const m=MODELS[k];return `<article><div class="pic"><img src="a/${m.art}.webp" alt="" loading="lazy" width="720" height="720"><span>${m.btn}</span></div><h3>${m.n}</h3><p><b>You:</b> ${m.you.replace(/^You /,"")}</p><p><b>Cofounder:</b> ${m.it.toLowerCase()}</p></article>`}).join("");
// dial
const rng=$(".dial input");
function dial(){const d=DIAL[rng.value];$(".dial-l div").innerHTML=`<strong>${d.n}</strong><p>${d.d}</p><p class="cap-l">Cofounder can spend up to $${d.cap} a day without asking.</p>`;
 $(".calls").innerHTML=CALLS.map((c,i)=>{const u=d.you.includes(i);return `<div>${c}<span class="${u?"u":""}">${u?"You":`<img src="a/flower.svg" alt="">Cofounder`}</span></div>`}).join("");rng.setAttribute("aria-valuetext",d.n)}
rng.oninput=dial;dial();
// film
const film=$(".film"),caps=$$(".film .cap");
if(calm)film.classList.add("flat");else caps.forEach(c=>c.innerHTML=c.textContent.split(" ").map(w=>`<i>${w}</i>`).join(" "));
const bugs=$$("[data-bug]").map(e=>({e,b:$(".bug",e),p:e.dataset.bug.split(" ").map(s=>s.split(",").map(Number)),film:e.closest(".film")}));
const top_=$(".top"),paints=$$(".paint,.film");
function at(p,t){const n=p.length-1,x=Math.min(.9999,Math.max(0,t))*n,i=Math.floor(x),f=x-i,s=f*f*(3-2*f);return[p[i][0]+(p[i+1][0]-p[i][0])*s,p[i][1]+(p[i+1][1]-p[i][1])*s,p[i+1][0]-p[i][0]]}
// the railing post in the last painting, in picture coordinates, so the ladybug lands on it at any size
function post(e){const W=e.clientWidth,H=e.clientHeight,k=Math.max(W/2048,H/1152);return[(.546*2048*k-.66*(2048*k-W)-23)/W,(.672*1152*k-.6*(1152*k-H)-36)/H]}
let q=0,last=0;function tick(){q=0;const h=innerHeight,sy=scrollY;
 if(Math.abs(sy-last)>6){top_.classList.toggle("away",sy>last&&sy>120);last=sy}
 top_.classList.toggle("on",!paints.some(p=>{const r=p.getBoundingClientRect();return r.top<40&&r.bottom>60+(p.classList.contains("film")?0:60)}));
 if(!calm){const r=film.getBoundingClientRect(),t=-r.top/(r.height-h),n=caps.length,x=Math.min(n-.001,Math.max(0,t*n));
  caps.forEach((c,i)=>{const on=t>-.12&&Math.floor(x)===i;c.classList.toggle("on",on);const w=c.children,f=on?Math.min(1,(x-i)/.55):0;for(let j=0;j<w.length;j++)w[j].classList.toggle("l",on&&j<=f*w.length)});
 }
 for(const o of bugs){const r=(o.film||o.e).getBoundingClientRect();if(r.bottom<0||r.top>h)continue;
  let t=o.film?-r.top/(r.height-h):o.e.classList.contains("hero")?-r.top/(h*.8):"land"in o.e.dataset?(h-r.top)/r.height:(h-r.top)/(h+r.height);
  if(calm)t=1;if("land"in o.e.dataset)o.p[o.p.length-1]=post(o.e);const W=o.e.clientWidth,H=o.e.clientHeight,[x,y,d]=at(o.p,t),done=t>=.995&&"land"in o.e.dataset;
  o.b.classList.toggle("sit",done);o.b.style.transform=`translate(${x*W}px,${y*H+(done?0:Math.sin(t*22)*9)}px) rotate(${done?0:d>0?14:-14}deg)`}}
addEventListener("scroll",()=>{q||(q=requestAnimationFrame(tick))},{passive:true});addEventListener("resize",tick);tick();
