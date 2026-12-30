// The whole journey, played on the page. The three founders come from people.js.
(()=>{
const root=document.querySelector(".play"),win=root.querySelector(".jw"),rail=root.querySelector(".rail"),side=root.querySelector(".jt"),who=root.querySelector(".jwho"),pp=root.querySelector("[data-pp]");
const fl='<img src="a/flower.svg" alt="">';
const AFTER={
 elena:{first:["Grand hotel, front desk","Can you start this Monday? Two arrangements for the lobby."],pay:"$180 a week",learn:["Two hotels asked for plants as well","It suggests plants as the second thing to sell"],more:"$50 to $90"},
 theo:{first:["Night rider","Had two flats this week. Taking one for me and one for my cousin."],pay:"$78",learn:["Most kits went to riders on the same bike","It suggests a second kit made for that bike"],more:"$40 to $75"},
 kevin:{first:["Skincare brand, founder","Turns out our best ad was losing money. How do I keep this?"],pay:"$99 a month",learn:["Owners open it before nine","It suggests a short morning message"],more:"$60 to $100"}};
const S=[
 {n:"Hello",h:"It asks about you first",p:"Ten minutes, by voice or chat, before any plan is written. Add a CV or the accounts you already use.",w:"Cofounder starts with something only this founder could have told it.",
  v:p=>`<div class="bub">${fl}<p>Before we pick a company, tell me about you.</p></div><div class="bub me"><p class="type">${p.say}</p><img src="a/f-${k}.webp" alt=""></div><div class="chips">${p.src.map((s,i)=>`<span style="--d:${1.6+i*.35}s">${icon(s[0])}${s[1]}</span>`).join("")}</div>`},
 {n:"What it found",h:"It tells you what it found",p:"Each thing you said is matched with what it could be worth. You can correct it.",w:"People follow advice from someone who has clearly listened.",
  v:p=>`<h4>Hey ${p.name}, here’s what I found</h4><div class="fnd">${p.found.map((f,i)=>`<div style="--d:${.25+i*.45}s"><b>${f[0]}</b><i></i><span>${f[1]}</span></div>`).join("")}</div>`},
 {n:"Kind of business",h:"It recommends a kind of business",p:"It gives its reasons, and it says which kinds would be harder for you.",w:"A clear reason gives a founder something to agree or argue with.",
  v:p=>`<h4>I’d start with ${MODELS[p.ranks[0][0]].a}</h4><div class="rk">${p.ranks.map((r,i)=>`<div style="--d:${.2+i*.22}s;--w:${[94,68,52,24][i]}%"${i?"":' class="b"'}><img src="a/${MODELS[r[0]].art}.webp" alt=""><div><b>${MODELS[r[0]].n}<em>${FIT[r[1]]}</em></b><i></i><span>${r[2]}</span></div></div>`).join("")}</div>`},
 {n:"Idea",h:"You choose the idea",p:"Three ideas that start with customers you can already reach. Or bring your own.",w:"I think founders stay longer with a company they picked themselves.",
  v:p=>`<h4>Which one feels like you?</h4><div class="ids">${p.ideas.map((d,i)=>`<div style="--d:${.2+i*.25}s"${i?"":' class="b"'}><b>${d[0]}</b><p>${d[1]}</p><small>First customers: ${d[2].toLowerCase().replace(/^the /,"the ")}</small></div>`).join("")}</div>`},
 {n:"Your part",h:"You decide once how involved to be",p:"Choose what you keep and set a daily limit. After that, the agents get on with it.",w:"Nobody sits in a queue approving things.",
  v:()=>`<h4>How involved do you want to be?</h4><div class="dl" role="group" aria-label="How involved">${DIAL.map((d,i)=>`<button data-d="${i}" aria-pressed="${i===dial}">${d.n}</button>`).join("")}</div><div class="cl"></div>`},
 {n:"Build",h:"It builds that kind of company",p:"The page, the tools and the first week are made for this kind of business.",w:"A store, a clinic and an app stop looking like the same website.",
  v:p=>`<div class="bl">${landing(p,p.ranks[0][0],p.ideas[0])}<div class="tl">${p.co.tools.map((t,i)=>`<span style="--d:${.7+i*.25}s">${t}</span>`).join("")}</div></div>`},
 {n:"First customer",h:"Then everyone works on one sale",p:"The agents and the founder share a single goal, which is the first person who pays.",w:"This is the day I’d design everything else around.",
  v:p=>`<div class="fst"><canvas width="600" height="150" aria-hidden="true"></canvas><div class="note"><b>${AFTER[k].first[0]}</b><p>${AFTER[k].first[1]}</p></div><div class="paid">${fl}<div><b>First payment</b><span>${AFTER[k].pay}</span></div></div></div>`},
 {n:"Day 30",h:"It keeps learning about the business",p:"What it learns goes back into the plan. Agents that made money get more room.",w:"Each company also teaches it about the next one of the same kind.",
  v:p=>`<h4>What changed in 30 days</h4><div class="fnd l"><div style="--d:.25s"><b>${AFTER[k].learn[0]}</b><i></i><span>${AFTER[k].learn[1]}</span></div><div style="--d:.7s"><b>The ads paid for themselves</b><i></i><span>The daily limit goes from ${AFTER[k].more}</span></div></div><div class="grow" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="--d:${(1+i*.04).toFixed(2)}s;height:${Math.round(8+i*2.4+Math.sin(i*2.1+k.length)*11+(i>11?10:0))}%"></i>`).join("")}</div>`}
];
let k="elena",i=0,dial=1,auto=!FX.calm,vis=false,left=0,prev=0,q=0;const DUR=[7.5,7,7,6.5,7,6.5,7.5,8];
who.innerHTML=["elena","theo","kevin"].map(n=>`<button data-w="${n}"><img src="a/f-${n}.webp" alt=""><span>${PEOPLE[n].name}</span><small>${PEOPLE[n].line.split(",")[0]}</small></button>`).join("");
rail.innerHTML=S.map((s,j)=>`<button data-s="${j}"><i><u></u></i><span>${s.n}</span></button>`).join("")+document.querySelector("#bug").innerHTML;
const bug=rail.querySelector("svg");bug.classList.add("bug");
function calls(){const d=DIAL[dial],b=win.querySelector(".cl");if(!b)return;win.querySelectorAll("[data-d]").forEach(e=>e.setAttribute("aria-pressed",+e.dataset.d===dial));
 b.innerHTML=[0,1,3,4,6].map(c=>`<div>${CALLS[c]}<span>${d.you.includes(c)?`<img src="a/f-${k}.webp" alt="">You`:`${fl}Cofounder`}</span></div>`).join("")+`<p>It can spend up to <b>$${d.cap}</b> a day without asking.</p>`}
function show(n,user){i=(n+S.length)%S.length;const s=S[i],p=PEOPLE[k];left=DUR[i];
 side.innerHTML=`<h3>${s.h}</h3><p>${s.p}</p><p class="wy">${s.w}</p>`;win.innerHTML=`<div class="st s${i}">${s.v(p)}</div>`;calls();
 rail.querySelectorAll("button").forEach((b,j)=>{b.toggleAttribute("aria-current",j===i);if(j===i)b.setAttribute("aria-current","step");b.classList.toggle("d",j<i);b.querySelector("u").style.width=j<i?"100%":"0"});
 who.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.w===k));place();
 const t=win.querySelector(".type");if(t&&!FX.calm&&auto){const w=t.textContent.split(" ");t.setAttribute("aria-label",t.textContent);t.innerHTML=w.map((x,j)=>`<i style="--d:${(.5+j*.055).toFixed(2)}s">${x} </i>`).join("")}
 const c=win.querySelector("canvas");if(c)walk(c);if(user)setAuto(false)}
function place(){const b=rail.querySelectorAll("button")[i];bug.style.transform=`translate(${b.offsetLeft+b.offsetWidth/2-17}px,0)`;if(rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:FX.calm?"auto":"smooth"})}
// squares walk in, one goes through the door
function walk(c){const x=c.getContext("2d"),u=7.5,cs=["#4b93dc","#f3b72b","#8d7bcb","#d8432f"];let t0=0;
 const f=n=>{if(!c.isConnected)return;t0=t0||n;const t=FX.calm?2.4:(n-t0)/1000;x.clearRect(0,0,600,150);const R=(a,b,w,h,cl)=>{x.fillStyle=cl;x.fillRect(a*u,b*u,w*u-1,h*u-1)};
  for(let j=0;j<80;j++)R(j,18,1,1,j%7===3?"#f3b72b":"#8fc09a");for(let j=0;j<14;j++)for(let r=0;r<3;r++)R(2+j,4+r,1,1,(j>>1)%2?"#f3d9d2":"#d8432f");
  for(let j=0;j<12;j++)for(let r=0;r<11;r++){const door=j>7&&j<11&&r>3,gl=j>1&&j<6&&r>1&&r<6;R(3+j,7+r,1,1,door?"#3f7150":gl?"#4b93dc":"#efe0c2")}
  cs.forEach((cl,j)=>{const X=Math.max(j?17+j*9:11.5,74-t*13+j*11),st=X>(j?17+j*9:11.5)&&Math.sin(t*9+j)>0?.35:0,a=!j&&X<12?0:1;if(!a)return;R(X+1,11-st,1.9,1.9,"#c98d5e");R(X+.5,13-st,3,3,cl);R(X+.5,16,1.1,2,"#3a3a3f");R(X+2.4,16,1.1,2,"#3a3a3f")});
  if(!FX.calm&&!FX.paused)requestAnimationFrame(f)};requestAnimationFrame(f)}
function setAuto(v){auto=v;pp.innerHTML=v?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>Pause':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>Play';if(v)go();else{const b=rail.querySelectorAll("u")[i];b.style.width="100%"}}
function loop(n){q=0;if(!vis||!auto||FX.paused)return;left-=Math.min(.1,(n-prev)/1000);prev=n;rail.querySelectorAll("u")[i].style.width=Math.min(100,(1-left/DUR[i])*100)+"%";if(left<=0)show(i+1);q=requestAnimationFrame(loop)}
const go=()=>{if(!q&&vis&&auto&&!FX.paused){prev=performance.now();q=requestAnimationFrame(loop)}};
rail.onclick=e=>{const b=e.target.closest("button");if(b)show(+b.dataset.s,1)};
who.onclick=e=>{const b=e.target.closest("button");if(b){k=b.dataset.w;show(i);root.querySelector(".more-j").href=`product.html#${k}`}};
win.onclick=e=>{const b=e.target.closest("[data-d]");if(b){dial=+b.dataset.d;calls();setAuto(false)}};
pp.onclick=()=>setAuto(!auto);addEventListener("resize",place);FX.onPause(p=>{if(p)setAuto(false)});
show(0);setAuto(auto);new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()},{threshold:.35}).observe(win);
})();
