// Six things to make better, each with something to try.
(()=>{
const tab=(box,items,on)=>{box.innerHTML=items.map((t,i)=>`<button type="button" aria-pressed="${!i}">${t}</button>`).join("");const b=[...box.children];b.forEach((e,i)=>e.onclick=()=>{b.forEach(x=>x.setAttribute("aria-pressed",x===e));on(i)});return b};
const usd=n=>"$"+(n>=10||n%1===0?Math.round(n).toLocaleString("en-US"):n.toFixed(2));

// 1. The offer. The same sums as Figure 4 of the paper, from the inputs in Appendix E.
// price, cost to serve without card fees, search click, visit to signup, signup to paid, Meta cost per customer, monthly churn
const CO=[
 {n:"Vacancy",w:"Court alerts",p:6,c:.3,k:1.66,a:.07,b:.06,m:140.48,x:.06,t:need=>`A player won’t pay ${need} a month. A coach who loses a lesson whenever there’s no court might.`},
 {n:"Patina",w:"Skin journal",p:8,c:.39,k:4.46,a:.09,b:.06,m:92.59,x:.06,t:need=>`Few people pay ${need} a month to track their own skin. A clinic that needs dated proof for its patients might.`},
 {n:"Forth",w:"Interview practice",p:15,c:24.95,k:1.23,a:.09,b:.06,m:129.63,x:.06,t:()=>"Sell a set number of sessions to someone with an interview on Friday. One price, paid once, and no unlimited practice."},
 {n:"Bristle",w:"Salon software",p:49,c:1.46,k:18.64,a:.045,b:.08,m:194.44,x:.071,t:need=>`${need} a month is a lot for a calendar. It’s easier to say yes to if deposits taken at booking save more than that in missed appointments.`},
 {n:"Corsage",w:"Wedding galleries",p:149,c:6,one:1,k:5.45,a:.09,b:.06,m:124.07,t:()=>"A couple buys once. A photographer shoots weddings all year, so I’d pay to win the photographer and sell to every couple after that."},
 {n:"Contrast",w:"Price checks",p:149,c:2.05,k:7.53,a:.09,b:.055,m:141.41,x:.05,t:()=>"This price already works, so trust is what’s missing. I’d open with a wrong price it caught, on a page the buyer knows."},
 {n:"From the Group Chat",w:"Party merch",p:573,c:304.4,one:1,k:5.06,a:.011,b:1,now:1,m:75.5,t:()=>"This price already works. One creator told you the site had only AI content, so I’d start with photos of real groups in the shirts."}];
CO.forEach(o=>{const cac=2/(o.a*o.b/o.k+1/o.m);let pay=0;for(let m=1;m<13;m++)for(let d=0;d<(o.now?1:6);d++)if(m+d<13)for(let k=m+d;k<(o.one?m+d+1:13);k++)pay+=(1-(o.x||0))**(k-m-d)/(o.now?1:6)/12;o.cac=cac;o.pay=pay;o.fee=o.one?.029:.036;o.need=(cac/pay+o.c)/(1-o.fee)});
const cost=(o,p)=>(o.cac/o.pay+o.c+o.fee*p)/p;
const of=$("#offer .demo"),R=$("input",of);let co;
const calc=()=>{const p=+R.value,c=cost(co,p),ok=c<=1.0001,worth=(p*(1-co.fee)-co.c)*co.pay,mx=Math.max(co.cac,worth,1);
 $("[data-price]",of).textContent=usd(p)+(co.one?" once":" a month");$("[data-one]",of).textContent="$"+c.toFixed(2);of.classList.toggle("ok",ok);
 $("[data-cost] i",of).style.width=co.cac/mx*100+"%";$("[data-cost] b",of).textContent=usd(co.cac);$("[data-worth] i",of).style.width=Math.max(0,worth)/mx*100+"%";$("[data-worth] b",of).textContent=worth<0?"−"+usd(-worth):usd(worth);
 R.setAttribute("aria-valuetext",`${usd(p)}, costs $${c.toFixed(2)} for every $1 earned`)};
const pick=i=>{co=CO[i];const hi=Math.ceil(Math.max(co.need,co.p)*1.35);R.min=Math.max(1,Math.floor(co.p*.5));R.max=hi;R.value=co.p;$("[data-what]",of).textContent=co.w;
 $("[data-mark]",of).style.left=`calc(11px + (100% - 22px)*${(co.need-R.min)/(hi-R.min)})`;$("[data-need]",of).textContent=`Breaks even at ${usd(Math.ceil(co.need))}`;const f=(co.need-R.min)/(hi-R.min);$("[data-mark]",of).classList.toggle("r",f>.55);
 $("[data-try]",of).textContent=co.t(usd(Math.ceil(co.need)));calc()};
tab($(".pick",of),CO.map(c=>c.n),pick);R.oninput=calc;$("[data-go]",of).onclick=()=>{const a=+R.value,b=Math.ceil(co.need);if(calm){R.value=b;return calc()}const t0=performance.now(),f=n=>{const k=Math.min(1,Math.max(0,(n-t0)/900)),e=1-(1-k)**3;R.value=Math.round(a+(b-a)*e);calc();k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
pick(0);

// 2. The first channel, chosen from how people buy
const CH=["Google Search","Meta","TikTok","Pinterest","LinkedIn","Email"],BUY=[
 ["They search for it","Exam revision, a tennis court tonight",[0],[1],"What a paying customer costs",2],
 ["They see it and want it","A dress, matching party shirts",[1,2],[3],"Profit on the first order",2],
 ["They think about it for weeks","A gold bangle, a wedding gallery",[1],[0,5],"Sales from people who first came weeks ago",5],
 ["They buy it for a business","Software for a salon",[0],[5,4],"Trials that turn into paying customers",6]];
const ch=$("#channel .demo"),shw=i=>{const [,eg,a,b,num,wk]=BUY[i];$("[data-eg]",ch).textContent=eg;$(".chs",ch).innerHTML=CH.map((c,k)=>`<li class="${a.includes(k)?"a":b.includes(k)?"b":""}">${c}<span>${a.includes(k)?"Start here":b.includes(k)?"Add next":"Leave for later"}</span></li>`).join("");
 $("[data-num]",ch).textContent=num;$(".wks",ch).innerHTML=Array.from({length:7},(_,k)=>`<i class="${k<wk?"w":k===wk?"j":""}" style="--d:${k*.06}s"></i>`).join("");$("[data-when]",ch).textContent=`Judge it in week ${wk+1}. Before that, leave the ads and the offer alone.`};
tab($(".pick",ch),BUY.map(b=>b[0]),shw);shw(0);

// 3. Two pages, live visitors
const PG=[["Online store","What to sell first",["One bouquet","$38","Buy now"],["Flowers every month","$99 for three","Start my plan"],[.031,38,.022,99]],
 ["Software","What to ask for first",["Try it free","No card needed","Sign up"],["See it with your own data","Paste a link, get an answer","Check my site"],[.024,49,.017,49]],
 ["Local service","How people get in touch",["Book online","Pick a time that suits you","Choose a time"],["Speak to us today","Boiler repairs from $90","Call now"],[.024,90,.043,90]]];
const pg=$("#page .demo"),cv=$("canvas",pg),x=cv.getContext("2d");let P,dots=[],N,S,wins,vis=false,rq=0,last=0,acc=0,done;
const W=()=>cv.clientWidth,mini=(v,k)=>`<div class="mp ${k}"><small>Page ${k.toUpperCase()}</small><i></i><b>${v[0]}</b><span>${v[1]}</span><em>${v[2]}</em></div>`;
const tally=()=>{["a","b"].forEach((k,i)=>{$(`[data-${k}]`,pg).innerHTML=`<b>${S[i]}</b> sales, <b>${usd(S[i]*P[4][i*2+1])}</b>`});$("[data-win]",pg).textContent=done?`Page ${wins} earned more, so every new visitor sees it now.`:`${N.toLocaleString("en-US")} visitors so far. Too early to choose.`};
const finish=()=>{N=4000;S=[0,2].map(i=>Math.round(2000*P[4][i]));wins=S[0]*P[4][1]>S[1]*P[4][3]?"A":"B";done=true;dots=[];pg.dataset.win=wins.toLowerCase();tally()};
const go=i=>{P=PG[i];$("[data-test]",pg).textContent=P[1];$(".pages",pg).innerHTML=mini(P[2],"a")+mini(P[3],"b");pg.dataset.win="";N=0;S=[0,0];done=false;dots=[];if(calm)finish();else tally()};
tab($(".pick",pg),PG.map(p=>p[0]),go);
const size=()=>{const r=Math.min(devicePixelRatio||1,2);cv.width=W()*r;cv.height=74*r;x.setTransform(r,0,0,r,0,0)};
const tick=n=>{rq=0;if(!vis||FX.paused)return;const dt=Math.min(.05,(n-last)/1000);last=n;const w=W();acc+=dt*34;
 while(acc>1){acc--;const side=done?(wins==="A"?0:1):dots.n^1;dots.n=side;dots.push({s:side,t:0,c:["#4b93dc","#f3b72b","#8d7bcb","#d8432f"][Math.random()*4|0],j:Math.random()*18-9});if(!done){N+=20;const k=N/4000;S=[0,2].map(i=>Math.round(2000*k*P[4][i]));if(N>=4000)finish();else tally()}}
 x.clearRect(0,0,w,74);dots=Object.assign(dots.filter(d=>(d.t+=dt*.9)<1),{n:dots.n});for(const d of dots){const e=d.t<.35?0:((d.t-.35)/.65)**1.5,tx=w*(d.s?.75:.25);x.fillStyle=d.c;x.fillRect(Math.round(w/2+d.j*(1-e)+(tx-w/2)*e)-3,Math.round(d.t*72),6,6)}
 rq=requestAnimationFrame(tick)};
const wake=()=>{if(vis&&!rq&&!calm&&!FX.paused){last=performance.now();rq=requestAnimationFrame(tick)}};
size();addEventListener("resize",size);go(0);FX.onPause(wake);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){size();if(done===true&&!calm)go(PG.indexOf(P))}wake()},{threshold:.25}).observe(cv);

// 4. Two ways to choose the budget
const bu=$("#budget .demo"),how=i=>{bu.dataset.by=i?"profit":"cost";$("[data-m1]",bu).textContent=i?"$10":"$80";$("[data-m2]",bu).textContent=i?"$80":"$10";$("[data-say]",bu).textContent=i?"Lobby flowers cost more to sell and leave $62 each time. The budget moves there.":"Single bouquets look cheaper to sell, so they get the budget. Each one loses $4."};
tab($(".pick",bu),["Cost of a sale","What’s left after costs"],how);how(0);

// 6. The reviewer
const rv=$("#review .demo"),btn=$("[data-ask]",rv);let st=0;const NOTE=[["The photo looks made by AI.","Show a lobby you’ve done."],["There’s no price.","Hotels compare. Say $180 a week."],["Nothing says you’ll turn up.","Promise Monday by 9, or it’s free."]];
const SELF=["Strong headline.","Beautiful photo.","Clear button."],notes=()=>$(".notes",rv).innerHTML=(st?NOTE:SELF.map(s=>[s,""])).map((n,i)=>`<li style="--d:${i*(st===1?.35:0)}s"><b>${n[0]}</b> ${n[1]}</li>`).join("");notes();
btn.onclick=()=>{st=(st+1)%3;rv.dataset.s=st;notes();btn.textContent=["Ask the reviewer","Make the changes","Start again"][st];$("[data-r]",rv).textContent=["The agent that made this page gave it 9 out of 10.","The reviewer gave it 4, and said why.","The reviewer now gives it 8. Sales decide the rest."][st];$(".mk h4",rv).textContent=st>1?"Fresh lobby flowers every Monday by 9":"Elevate your space with stunning blooms"};

// the shop behind each tool loads when it is close
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.setProperty("--bg",`url(a/${e.target.dataset.bg}.webp)`);io.unobserve(e.target)}}),{rootMargin:"900px"});$$("[data-bg]").forEach(e=>io.observe(e))}
// six names that follow you down
const nav=$(".six"),L=$$("a",nav),A=L.map(a=>$(a.hash));const near=()=>{let k=-1;A.forEach((a,i)=>{if(a.getBoundingClientRect().top<innerHeight*.55)k=i});L.forEach((l,i)=>{const on=i===Math.max(0,k);if(on&&l.getAttribute("aria-current")!=="true"){l.setAttribute("aria-current","true");if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:l.offsetLeft-nav.clientWidth/2+l.offsetWidth/2,behavior:calm?"auto":"smooth"})}else if(!on)l.removeAttribute("aria-current")})};
addEventListener("scroll",near,{passive:true});near();
$$("[data-co]").forEach(b=>b.onclick=()=>{$("#work").scrollIntoView();if(at_!==+b.dataset.co)open(+b.dataset.co)});
})();
