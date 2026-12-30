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
// three things to love, drawn in the same squares
const FIG={grow:["..................4.","............1111..4.","............1551.444",".3..........1551.4.4","333....222..1111.4.4",".3...2.2.2..1661.444","....22222...1661.4.4"],done:["1111.2222.3333.4444.","1..1.2..2.3..3.4..4.","1111.2222.3333.4444.","....................",".5....5....5....5...","5.5..5.5..5.5..5.5..","....................."],seven:["1.....................","1..2..................","1..2..3..4............","1..2..3..4..5.........","1..2..3..4..5..6......","1..2..3..4..5..6..7...",]};
const FC={1:"#3f7150",2:"#4b93dc",3:"#d8432f",4:"#f3b72b",5:"#8d7bcb",6:"#8fc09a",7:"#33322e"};
FIG.done=["11111..22222..33333..","1...1..2...2..3...3..","1.4.1..2.4.2..3.4.3..","144.1..244.2..344.3..","1...1..2...2..3...3..","11111..22222..33333.."];
$$("[data-fig]").forEach(e=>{const g=FIG[e.dataset.fig],w=22,h=7;e.innerHTML=`<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${g.flatMap((r,y)=>[...r].map((c,x)=>c==="."?"":`<rect x="${x}" y="${y+h-g.length}" width="1" height="1" fill="${FC[c]}" style="--d:${(x*.045+(h-y)*.06).toFixed(2)}s"/>`)).join("")}</svg>`});
{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add("in"),io.unobserve(e.target))),{threshold:.4});$$("[data-fig]").forEach(e=>io.observe(e))}
// the workshop
const WORK=[
 {n:"Gehna",i:"Gold jewellery",l:"gehna.png",h:27,s:[.24,.565,2.5],p:"Ad rules",d:"I ran ads for gold jewellery. People think about a bangle for weeks before they buy it.",u:"A rule that pauses weak ads can stop a good one before its buyers are ready. I’d help each rule wait out the buying time first."},
 {n:"Ola Electric",i:"Electric motorcycles",l:"ola.png",h:22,s:[.1,.59,2],p:"The roadmap",d:"I worked on a motorcycle launch that covered more than 1,175 stores. It’s hundreds of small jobs in the right order.",u:"One late job holds up ten others. I’d help your roadmap know which step comes first, and which ones can run together."},
 {n:"Save My Exams",i:"Education",l:"sme.svg",h:22,s:[.305,.585,2.5],p:"Daily budgets",d:"I set up how their Meta ads were organised. Students want help most in the weeks before an exam.",u:"Your rebalancer looks back 14 days. I’d help it look ahead as well, so a seasonal business spends before its busy weeks."},
 {n:"Maybe Finance",i:"Personal finance",l:"maybe.svg",h:22,t:1,s:[.672,.55,2.4],p:"SEO",d:"I worked on content that brought people in from search, starting from nothing.",u:"Rankings take longer than 12 days. I’d help agents choose pages a new site can win, then leave the offer alone while they climb."},
 {n:"SendMails",i:"Email software",l:"sendmails.png",h:20,s:[.75,.585,2.5],p:"Conversion tracking",d:"I ran ads for email software, where a free sign-up and a paying customer are very different people.",u:"Ads find more of whoever you count. I’d help software companies count the customers who pay, so the ads look for more of them."},
 {n:"Oceedee",i:"Women’s fashion",s:[.49,.47,1.7],p:"Creative tests",d:"I ran fashion ads for three years. People see clothes and want them, so the picture does most of the work.",u:"In your study, 111 of 171 TikToks were carousels. I’d help your agents test ideas that are really different, and keep what sells."},
 {n:"AllHome",i:"Interiors",l:"allhome.png",h:18,s:[.87,.29,2.3],p:"The first chat",d:"I met distributors in a very traditional trade. Many of them were seeing an AI tool for the first time.",u:"Plenty of your next 1 million founders have never used AI. I’d help make the first chat easy for them."},
 {n:"Accenture",i:"AI for large companies",l:"accenture.svg",h:22,s:[.495,.56,2.4],p:"Plan Mode",d:"I worked out what senior leaders needed from an AI system, and wrote the design for it.",u:"I’d help Plan Mode turn a founder’s rough words into a plan they recognise and your agents can build."},
 {n:"Flexiple",i:"Hiring",l:"flexiple.svg",h:15,t:1,s:[.49,.47,1.7],p:"The CRM",d:"I worked on growth for a hiring company, which has to win over companies and candidates.",u:"A marketplace has two kinds of customer. I’d help it choose which side to win first, and give each its own pipeline."},
 {n:"Acumen Advisors",i:"Mergers",s:[.49,.47,1.7],p:"Research",d:"I helped take a list of 1,000 companies down to about 60 worth a closer look.",u:"I’d help Cofounder do the same with ideas. Compare many, drop most of them early, and build the one with the best chance."},
 {n:"AbsurdAI",i:"Chatbots",m:1,s:[.4,.56,2.5],p:"Idea checks",d:"My first company, in 2019. We sold chatbots before most businesses wanted one.",u:"A good idea can be too early. I’d help Cofounder look for people who already pay for something close to it, before it builds."},
 {n:"Xperuse",i:"Marketing consultancy",m:1,s:[.49,.47,1.7],p:"Playbooks",d:"My clients were in finance, healthcare, construction, motorcycle safety and Montessori schools.",u:"They all found customers in different ways. I’d help you write a playbook for each kind of business."},
 {n:"Peach Bucket",i:"Childproofing",m:1,s:[.602,.565,2.5],p:"Payments",d:"My own brand, on Shopify. I did the product, the ads, the packing and the accounts myself.",u:"Your profit statement covers what goes through payments. I’d help add product costs, delivery and returns, which I had to track down myself."},
 {n:"AI Blocks",i:"AI for online brands",l:"aiblocks.svg",h:22,t:1,m:1,s:[.89,.52,2.1],p:"Agents",d:"I test AI agents by giving their work to judges who don’t know who made it.",u:"Your paper asks for a tough reviewer. I’d help you build it, and keep the scores as the models change."}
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
 card.innerHTML=w?`<h3>${w.n}</h3><p class="ind">${w.i}</p><p>${w.d}</p><div><img src="a/flower.svg" alt=""><p><b>${w.p}</b>${w.u}</p></div>`:`<p class="pick-one">Everything on this desk is from something I’ve worked on. Choose one, or a company above.</p>`;cam()}
$("#work").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)open(+b.dataset.i)});
card.innerHTML='<p class="pick-one">Everything on this desk is from something I’ve worked on. Choose one, or a company above.</p>';cam();addEventListener("resize",cam);
const bugs=$$("[data-bug]").map(e=>({e,b:$(".bug",e),p:e.dataset.bug.split(" ").map(s=>s.split(",").map(Number))}));
const top_=$(".top"),paints=$$(".paint");
function at(p,t){const n=p.length-1,x=Math.min(.9999,Math.max(0,t))*n,i=Math.floor(x),f=x-i,s=f*f*(3-2*f);return[p[i][0]+(p[i+1][0]-p[i][0])*s,p[i][1]+(p[i+1][1]-p[i][1])*s,p[i+1][0]-p[i][0]]}
// the railing post in the last painting, in picture coordinates, so the ladybug lands on it at any size
function post(e){const W=e.clientWidth,H=e.clientHeight,k=Math.max(W/2048,H/1152);return[(.546*2048*k-.66*(2048*k-W)-23)/W,(.672*1152*k-.6*(1152*k-H)-36)/H]}
let q=0,last=0;function tick(){q=0;const h=innerHeight,sy=scrollY;
 if(Math.abs(sy-last)>6){top_.classList.toggle("away",sy>last&&sy>120);last=sy}
 top_.classList.toggle("on",!paints.some(p=>{const r=p.getBoundingClientRect();return r.top<40&&r.bottom>120}));
 for(const o of bugs){const r=o.e.getBoundingClientRect();if(r.bottom<0||r.top>h)continue;
  let t=o.e.classList.contains("hero")?-r.top/(h*.8):"land"in o.e.dataset?(h-r.top)/r.height:(h-r.top)/(h+r.height);
  if(calm)t=1;if("land"in o.e.dataset)o.p[o.p.length-1]=post(o.e);const W=o.e.clientWidth,H=o.e.clientHeight,[x,y,d]=at(o.p,t),done=t>=.995&&"land"in o.e.dataset;
  o.b.classList.toggle("sit",done);o.b.style.transform=`translate(${x*W}px,${y*H+(done?0:Math.sin(t*22)*9)}px) rotate(${done?0:d>0?14:-14}deg)`}}
addEventListener("scroll",()=>{q||(q=requestAnimationFrame(tick))},{passive:true});addEventListener("resize",tick);tick();
