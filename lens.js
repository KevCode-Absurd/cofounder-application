// five lenses on one shop: the lens moves, and each one sees something different
{const SEE=[[.43,.655],[.117,.43],[.178,.765],[.72,.835],[.775,.62]],SEC=11;
const box=$("#lens"),lz=$(".lz"),base=$(".lz>img"),gz=$(".gz"),deep=$(".gz img"),tabs=$$("#lens [role=tab]"),pans=$$(".lp5>div"),qs=$$(".qs q"),pause=$(".lpause");
const spots=$(".hs");spots.innerHTML=SEE.map((_,i)=>`<button type="button" tabindex="-1" aria-hidden="true" data-l="${i}"></button>`).join("");
let i=0,W=0,H=0;
function place(jump){W=lz.clientWidth;H=lz.clientHeight;const small=innerWidth<861,k=Math.max(W/2048,H/1152)*(small?1.12:1),iw=2048*k,ih=1152*k,d=Math.round(small?W*.5:Math.min(300,W*.25)),M=small?1.55:1.5;
 if(jump)lz.classList.add("now");
 const [sx,sy]=SEE[i],cl=(v,a,b)=>Math.min(b,Math.max(a,v));
 const ox=small?cl(W*.5-sx*iw,W-iw,0):(W-iw)/2,oy=cl(small?H*.45-sy*ih:(H-ih)*.72,H-ih,0);
 base.style.width=iw+"px";base.style.height=ih+"px";base.style.transform=`translate(${ox}px,${oy}px)`;
 const cx=cl(ox+sx*iw,d/2+14,W-d*.76),cy=cl(oy+sy*ih,d/2+14,H-d*(small?.62:.7));
 gz.style.setProperty("--d",d+"px");gz.style.transform=`translate(${cx-d/2}px,${cy-d/2}px)`;
 deep.style.width=iw*M+"px";deep.style.height=ih*M+"px";deep.style.transform=`translate(${d/2-sx*iw*M}px,${d/2-sy*ih*M}px)`;
 [...spots.children].forEach((b,n)=>{b.style.left=ox+SEE[n][0]*iw+"px";b.style.top=oy+SEE[n][1]*ih+"px"});
 const q=qs[i],w=q.offsetWidth,h=q.offsetHeight;let x,y;
 if(small){x=(W-w)/2;y=cy>H*.52?14:H-h-14}else{x=cx+d/2+22;y=cy-d*.42;if(x+w>W-16)x=cx-d/2-w-18}
 q.style.left=x+"px";q.style.top=cl(y,14,H-h-14)+"px";
 if(jump){void lz.offsetWidth;lz.classList.remove("now")}}
function show(n,focus){i=(n+SEE.length)%SEE.length;tabs.forEach((t,j)=>{t.setAttribute("aria-selected",j===i);t.tabIndex=j===i?0:-1});pans.forEach((p,j)=>p.classList.toggle("on",j===i));qs.forEach((q,j)=>q.classList.toggle("on",j===i));if(focus)tabs[i].focus({preventScroll:true});place()}
// the tour runs by itself until someone chooses a lens or pauses it
let on=!calm,seen=false,over=false,left=SEC,last=0;box.style.setProperty("--t",SEC+"s");
const stop=v=>{on=!v;pause.setAttribute("aria-pressed",v);pause.setAttribute("aria-label",(v?"Play":"Pause")+" the tour");left=SEC;box.classList.toggle("tour",on)};
if(calm)pause.hidden=true;else box.classList.add("tour");
const held=()=>!seen||over||FX.paused||document.hidden;
setInterval(()=>{const n=performance.now(),dt=last?Math.min(.5,(n-last)/1000):0;last=n;box.classList.toggle("hold",held());if(!on||held())return;left-=dt;if(left<=0){left=SEC;show(i+1)}},100);
const area=$("#lens .lp5");area.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")over=true});area.addEventListener("pointerleave",()=>over=false);area.addEventListener("focusin",()=>over=true);area.addEventListener("focusout",()=>over=false);
tabs.forEach((t,n)=>{t.onclick=()=>{stop(true);show(n)};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key],z={Home:0,End:SEE.length-1}[e.key];if(d||z!==undefined){e.preventDefault();stop(true);show(d?i+d:z,true)}}});
spots.onclick=e=>{const b=e.target.closest("[data-l]");if(b){stop(true);show(+b.dataset.l)}};
pause.onclick=()=>{const v=on;if(!v&&FX.paused)FX.toggle();stop(v)};FX.onPause(stop);
new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.35}).observe(lz);
const near=new IntersectionObserver(e=>{if(e[0].isIntersecting){near.disconnect();const go=()=>deep.src=base.currentSrc||base.src;base.loading="eager";base.complete&&base.naturalWidth?go():base.addEventListener("load",go,{once:true})}},{rootMargin:"900px"});near.observe(lz);
place(true);addEventListener("resize",()=>place(true));document.fonts&&document.fonts.ready.then(()=>place(true));
// Tuesday night: the agents pass one problem along while Elena sleeps
const ag=$(".ag2"),log=$$(".night li"),rows=$$(".blt li");
if(!calm){ag.classList.add("run");let s=-1,vis=false,wait=0;
 const step=()=>{s=s>=log.length-1?0:s+1;log.forEach((l,n)=>{l.classList.toggle("in",n<=s);l.classList.toggle("at",n===s)});rows.forEach((r,n)=>r.classList.toggle("at",n===s))};
 setInterval(()=>{if(!vis||FX.paused||document.hidden)return;if(wait>0){wait--;return}step();wait=s===log.length-1?24:21},200);
 new IntersectionObserver(e=>vis=e[0].isIntersecting,{threshold:.2}).observe($(".night"))}
}
