const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=FX.calm;
const PITCH=""; // put the video here when it is recorded, for example "a/pitch.mp4"
if(PITCH){$$("[data-pitch]").forEach(e=>e.hidden=false);$("#pitch video").src=PITCH}
$$("[data-bug]").forEach(e=>{e.insertAdjacentHTML("beforeend",$("#bug").innerHTML);e.lastElementChild.classList.add("bug")});
FX.reveal($(".hero"));FX.init();
$$("[data-motion]").forEach(b=>{if(calm){b.hidden=true;return}b.onclick=FX.toggle;FX.onPause(p=>{b.setAttribute("aria-pressed",p);b.lastElementChild.textContent=p?"Play motion":"Pause motion";document.body.classList.toggle("still",p)})});
// four small pictures, drawn in squares, that move when you look at them
const TINY={
 talk:["11111111..........","10000001..........","10101011..........","10000001..222222..","11111111..200002..","..1.......202022..","..........200002..","..........222222..","............2....."],
 walk:["..........333333..","..........343434..","..........111111..","..5...6...122111..","..5...6...122131..",".555.666..111131..",".5.5.6.6..111131.."],
 bot:["......7...........","....1111..........","..11111111........","..12122121........","..12122121...33...","..11111111..3..3..","...111111...3333..","..11.11.11..3333.."],
 coin:["...............4..","............4..4..","............4..4..",".........4..4..4..","......4..4..4..4..","...4..4..4..4..4..",".444.444.444.4.4.."]};
const TC={1:"#fff",2:"#ffe45c",3:"#ffb3a6",4:"#bfe8c4",5:"#ffe45c",6:"#ffb3a6",7:"#bfe8c4",0:"rgba(255,255,255,.28)"};
$$("[data-tiny]").forEach((e,n)=>{const g=TINY[e.dataset.tiny],w=18,h=9;e.innerHTML=`<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${g.flatMap((r,y)=>[...r].map((c,x)=>c==="."?"":`<rect x="${x}" y="${y+h-g.length}" width="1" height="1" fill="${TC[c]}" style="--d:${(x*.05+n*.12).toFixed(2)}s"/>`)).join("")}</svg>`});
// ten kinds
$(".strip").innerHTML=["d2c","local","software","agency","lead","amazon","shop","course","news","market"].map(k=>{const m=MODELS[k];return `<article><div class="pic"><img src="a/${m.art}.webp" alt="" loading="lazy" width="720" height="720"><span>${m.btn}</span></div><h3>${m.n}</h3><p><b>You:</b> ${m.you.replace(/^You /,"")}</p><p><b>Cofounder:</b> ${m.it.toLowerCase()}</p></article>`}).join("");
// the workshop
const WORK=[
 {n:"Gehna",i:"Gold jewellery",l:"gehna.png",h:27,s:[.24,.565,2.5],d:"I ran ads for gold jewellery. People think about a bangle for weeks before they buy it.",u:"I can help your agents learn how long people take to decide, so they don’t stop a good ad too early."},
 {n:"Ola Electric",i:"Electric motorcycles",l:"ola.png",h:22,s:[.1,.59,2],d:"I worked on a motorcycle launch that covered more than 1,175 stores. It’s hundreds of small jobs in the right order.",u:"I can help Cofounder plan a founder’s launch day the same way."},
 {n:"Save My Exams",i:"Education",l:"sme.svg",h:22,s:[.305,.585,2.5],d:"I set up how their Meta ads were organised. Students come looking for help just before an exam.",u:"I can help Cofounder pick the right channel. Some companies should start with search and leave social for later."},
 {n:"Maybe Finance",i:"Personal finance",l:"maybe.svg",h:22,t:1,s:[.672,.55,2.4],d:"I worked on content that brought people in from search, starting from nothing.",u:"People search for “what business should I start” too. I can help them find Cofounder."},
 {n:"SendMails",i:"Email software",l:"sendmails.png",h:20,s:[.75,.585,2.5],d:"I ran ads for email software, where a free sign-up and a paying customer are very different people.",u:"I can help the software companies on Cofounder go after the people who will pay."},
 {n:"Oceedee",i:"Women’s fashion",s:[.49,.47,1.7],d:"I ran fashion ads for three years. People see clothes and want them, so the picture does most of the work.",u:"I can help your agents make ads people stop for, and check that the first order pays for them."},
 {n:"AllHome",i:"Interiors",l:"allhome.png",h:18,s:[.87,.29,2.3],d:"I met distributors in a very traditional trade. Many of them were seeing an AI tool for the first time.",u:"I can help you keep Cofounder simple for founders who have never used AI."},
 {n:"Accenture",i:"AI for large companies",l:"accenture.svg",h:22,s:[.495,.56,2.4],d:"I worked out what senior leaders needed from an AI system, and wrote the design for it.",u:"I can help you talk to founders, and hand your engineers something clear to build."},
 {n:"Flexiple",i:"Hiring",l:"flexiple.svg",h:15,t:1,s:[.49,.47,1.7],d:"I worked on growth for a hiring company, which has to win over companies and candidates.",u:"I can help the marketplaces on Cofounder choose which side to win first."},
 {n:"Acumen Advisors",i:"Mergers",s:[.49,.47,1.7],d:"I helped take a list of 1,000 companies down to about 60 worth a closer look.",u:"I can help you study the companies on Cofounder, and see what the good ones have in common."},
 {n:"AbsurdAI",i:"Chatbots",m:1,s:[.4,.56,2.5],d:"My first company, in 2019. We sold chatbots before most businesses wanted one.",u:"I can help Cofounder check that someone needs an idea today, before it builds it."},
 {n:"Xperuse",i:"Marketing consultancy",m:1,s:[.49,.47,1.7],d:"My clients were in finance, healthcare, construction, motorcycle safety and Montessori schools.",u:"Your founders will come from everywhere. I can help you get to know a new industry quickly."},
 {n:"Peach Bucket",i:"Childproofing",m:1,s:[.602,.565,2.5],d:"My own brand. I did the product, the ads, the packing and the accounts myself.",u:"I can help you choose which of those jobs the agents should take off a founder first."},
 {n:"AI Blocks",i:"AI for online brands",l:"aiblocks.svg",h:22,t:1,m:1,s:[.89,.52,2.1],d:"I’m building D2C OS, which looks after orders, ads, stock and costs for online brands.",u:"I’ve met some of the problems your agents will meet. I can help you get past them sooner."}
];
const shop=$(".loft"),room=$(".room"),card=$(".wcard");
// the companies, in a strip that moves by itself and can be pushed, paused and clicked
const ORDER=[[0,"Worked with"],[1,"Started"]].map(([m,l])=>`<li class="k">${l}</li>`+WORK.map((w,i)=>!!w.m===!!m?`<li><button data-i="${i}" aria-pressed="false" aria-label="${w.n}, ${w.i.toLowerCase()}">${w.l?`<img src="a/${w.l}" alt="" draggable="false" style="height:${w.h}px">`:""}${w.l&&!w.t?"":w.n}</button></li>`:"").join("")).join("");
const belt=$(".belt"),track=$(".track"),roll=$(".roll");
track.innerHTML=`<ul>${ORDER}</ul>`+(calm?"":`<ul aria-hidden="true">${ORDER}</ul>`.repeat(2));
if(calm)roll.classList.add("flat");else{
 $$("ul[aria-hidden] button",track).forEach(b=>b.tabIndex=-1);
 let x=0,v=0,glide=0,hold=0,over=false,stop=false,seen=false,drag=null,moved=false,was=0,rq=0;
 const one=()=>track.firstElementChild.offsetWidth,put=()=>{const w=one();x=((x%w)-w)%w;track.style.transform=`translate3d(${x}px,0,0)`};
 const run=n=>{rq=0;if(!seen)return;const dt=Math.min(.05,(n-was)/1000);was=n;
  if(!drag){const free=!over&&!stop&&!FX.paused&&n>hold;v+=((free?-34:0)-v)*Math.min(1,dt*3.2);const g=glide*Math.min(1,dt*7);glide-=g;x+=v*dt+g;put()}rq=requestAnimationFrame(run)};
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!rq){was=performance.now();rq=requestAnimationFrame(run)}},{rootMargin:"80px"}).observe(belt);
 const centre=(b,exact)=>{const r=b.getBoundingClientRect(),q=belt.getBoundingClientRect();let d=q.left+q.width/2-r.left-r.width/2;if(exact)d=Math.min(d,-x);return d};
 belt.onpointerenter=e=>{if(e.pointerType==="mouse")over=true};belt.onpointerleave=()=>over=false;
 belt.onpointerdown=e=>{if(e.button)return;drag={id:e.pointerId,x:e.clientX,at:x,px:e.clientX,t:e.timeStamp};moved=false;glide=0;v=0};
 belt.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const d=e.clientX-drag.x;if(!moved&&Math.abs(d)<7)return;if(!moved){moved=true;belt.setPointerCapture(e.pointerId);belt.classList.add("drag")}
  const dt=Math.max(1,e.timeStamp-drag.t)/1000;v=v*.6+(e.clientX-drag.px)/dt*.4;drag.px=e.clientX;drag.t=e.timeStamp;x=drag.at+d;put()};
 const up=e=>{if(!drag)return;if(e.timeStamp-drag.t>90)v=0;v=Math.max(-2200,Math.min(2200,v));drag=null;belt.classList.remove("drag");if(moved)hold=performance.now()+2500};
 belt.onpointerup=up;belt.onpointercancel=up;
 belt.addEventListener("click",e=>{if(moved){e.stopPropagation();moved=false;return}const b=e.target.closest("[data-i]");if(b){glide=centre(b);v=0;hold=performance.now()+7000}},true);
 belt.addEventListener("focusin",e=>{if(e.target.matches(":focus-visible")){belt.scrollLeft=0;glide=0;v=0;x+=centre(e.target,1);hold=performance.now()+7000;track.style.transform=`translate3d(${x}px,0,0)`}});
 $(".stop").onclick=e=>{stop=!stop;const b=e.currentTarget;b.setAttribute("aria-pressed",stop);b.setAttribute("aria-label",(stop?"Move":"Pause")+" the list of companies")};
 document.fonts&&document.fonts.ready.then(put);addEventListener("load",put);put()}
$(".spots").innerHTML=WORK.map((w,i)=>w.s[2]>1.7?`<button tabindex="-1" aria-hidden="true" data-i="${i}" title="${w.n}" style="left:${w.s[0]*100}%;top:${w.s[1]*100}%"></button>`:"").join("");
let at_=-1;
function cam(){const W=shop.clientWidth,small=W<861,H=small?W*.86:shop.clientHeight,k=Math.max(W/1672,H/941),iw=1672*k,ih=941*k;room.style.width=iw+"px";room.style.height=ih+"px";
 const w=WORK[at_],z=w?(small?w.s[2]*.8:w.s[2]*.86):1,cx=small?.5:w&&w.s[0]>.8?.68:.34,cy=small?.46:.5,sx=w?w.s[0]:.5,sy=w?w.s[1]:.55;
 let x=W*(w?cx:.5)-sx*iw*z,y=H*(w?cy:.55)-sy*ih*z;x=Math.min(0,Math.max(W-iw*z,x));y=Math.min(0,Math.max(H-ih*z,y));room.style.transform=`translate(${x}px,${y}px) scale(${z})`;room.style.setProperty("--z",1/z)}
function open(i){at_=at_===i?-1:i;const w=WORK[at_];$$("[data-i]",$("#work")).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===at_));card.classList.toggle("on",!!w);card.classList.toggle("l",!!w&&w.s[0]>.8);shop.classList.toggle("in",!!w);
 card.innerHTML=w?`<h3>${w.n}</h3><p class="ind">${w.i}</p><p>${w.d}</p><div>${`<img src="a/flower.svg" alt="">`}<p>${w.u}</p></div>`:`<p class="pick-one">Everything on this desk is from something I’ve worked on. Choose one, or a company above.</p>`;cam()}
$("#work").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)open(+b.dataset.i)});
card.innerHTML='<p class="pick-one">Everything on this desk is from something I’ve worked on. Choose one, or a company above.</p>';cam();addEventListener("resize",cam);
// one company, seen through each thing I have been
const LENS=[
 ["founder","As a founder","I can help you understand the people you’re building for",["Decide what Cofounder should ask a new founder, and what to do with the answers","Find the points where founders get stuck, and fix them","Talk to your founders every week and bring back what they say"],"Starting four companies of my own since 2019."],
 ["marketer","As a marketer","I can help more companies get customers",["Find out why visitors leave without buying, and change it","Teach your ad agents when to wait, when to stop and when to spend more","Bring more founders to Cofounder through search, content and ads"],"Running ads for fashion, jewellery, education and software companies."],
 ["builder","As an engineer","I can help your agents get better at real work",["Turn ideas into something you can click, like the prototype on this site","Work out whether an agent did a good job, and use that to improve the next one","Take one kind of business from the first hello to day 30"],"An engineering degree, and making D2C OS with AI coding agents."],
 ["investor","As an investor","I can help companies on Cofounder keep what they earn",["Show founders what is left after every cost, next to their return on ads","Decide how much an agent can spend, and when it has earned more","Work out which kinds of business are worth going deep on first"],"A finance MBA, and investing my own money since 2021."],
 ["operator","As an operator","I can help your team ship faster",["Turn a long conversation with a founder into a clear plan for your engineers","Keep Cofounder simple for people who have never used AI","Run a launch with a lot of moving parts"],"A motorcycle launch, an AI system at Accenture, and meeting distributors in a traditional trade."]];
const lt=$(".ltabs"),lb=$(".lbody"),lc=$(".lg"),gl=$(".glass-l");let li=0;
lt.innerHTML=LENS.map((l,i)=>`<button role="tab" data-n="${i}">${l[1]}</button>`).join("");
function lens(i){li=(i+5)%5;const l=LENS[li];$$("button",lt).forEach((b,j)=>{b.setAttribute("aria-selected",j===li);b.tabIndex=j===li?0:-1});
 lb.innerHTML=`<h3>${l[2]}</h3><ul>${l[3].map((x,j)=>`<li style="--d:${j*.09}s">${x}</li>`).join("")}</ul><p><b>What I’d draw on</b> ${l[4]}</p>`;
 $$("[data-z]").forEach(z=>z.classList.toggle("on",z.dataset.z===l[0]));glass()}
function glass(){const z=$(`[data-z=${LENS[li][0]}]`),w=lc.offsetParent;gl.style.transform=`translate(${lc.offsetLeft+z.offsetLeft+z.offsetWidth-50}px,${lc.offsetTop+z.offsetTop+z.offsetHeight-56}px)`}
lt.onclick=e=>{const b=e.target.closest("button");if(b)lens(+b.dataset.n)};lt.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();lens(li+d);$$("button",lt)[li].focus()}};lens(0);addEventListener("resize",glass);document.fonts&&document.fonts.ready.then(glass);
// what the last few dollars earned. A worked example.
const A=800/Math.pow(200,.486),rev=s=>A*Math.pow(s,.486),bars=$(".bars"),rg=$(".spend input");
bars.innerHTML=Array.from({length:20},(_,i)=>{const s=i*25,m=(rev(s+25)-rev(s))/25;return `<i data-m="${m.toFixed(2)}" style="height:${Math.min(100,m/6*100)}%"></i>`}).join("");
function spend(){const s=+rg.value,n=s/25,avg=rev(s)/s,last=(rev(s)-rev(s-50))/50;$$("i",bars).forEach((b,i)=>{b.className=i<n?(+b.dataset.m<2?"lo":"hi"):""});
 $("[data-avg]").textContent=avg.toFixed(1)+"x";const l=$("[data-last]");l.textContent=last.toFixed(1)+"x";l.classList.toggle("bad",last<2);$("[data-s]").textContent="$"+s+" a day";
 $("[data-says]").textContent=last<2?`The dashboard still looks healthy, but the last $50 lost money. The agent should have stopped earlier.`:`Every dollar is paying for itself. The agent can carry on.`;rg.setAttribute("aria-valuetext",`$${s} a day, average ${avg.toFixed(1)}x, last $50 ${last.toFixed(1)}x`)}
rg.oninput=spend;spend();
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
