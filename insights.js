// One set of squares tells all five insights. They rearrange as you scroll and move away from the pointer.
(()=>{
const C={leaf:"#3f7150",mint:"#8fc09a",sky:"#4b93dc",poppy:"#d8432f",sun:"#f3b72b",lav:"#8d7bcb",ink:"#33322e",pale:"#d5d5cd",wall:"#efe0c2",skin:"#c98d5e"};
const PAL=[C.leaf,C.sky,C.poppy,C.sun,C.lav,C.mint],G=30;// unit grid, G squares across
const grid=(rows,x0,y0,map)=>rows.flatMap((r,y)=>[...r].map((ch,x)=>map[ch]&&{x:x0+x,y:y0+y,c:map[ch]}).filter(Boolean));
function person(){const seeds=[[10,6],[18,7],[14,12],[8,19],[15,20],[22,19],[11,24],[19,25]],o=[];
 for(let y=1;y<27;y++)for(let x=3;x<27;x++){const head=((x-14.5)/5.4)**2+((y-8)/6.4)**2<1,neck=x>12&&x<17&&y>12&&y<18,body=((x-14.5)/10.6)**2+((y-27)/10)**2<1;
  if(head||neck||body){let b=0,bd=1e9;seeds.forEach((s,i)=>{const d=(s[0]-x)**2+(s[1]-y)**2;if(d<bd){bd=d;b=i}});o.push({x,y,c:PAL[b%6]})}}return o}
function odds(){const o=[];const box=(x0,h,c)=>{for(let y=0;y<h;y++)for(let x=0;x<8;x++)o.push({x:x0+x,y:24-y,c})};box(4,9,"#a9a99f");box(17,18,C.leaf);return o}
function kinds(){const S=["01110 11111 11111 11111 01110","11111 10001 10001 10001 11111","00100 01110 11111 11111 11111","00100 00100 11111 00100 00100","00100 01110 11111 01110 00100","11011 11111 11111 01110 00100","11111 11111 00100 00100 00100","10101 01110 11111 01110 10101","11111 00000 11111 00000 11111","11011 11011 00000 11011 11011"],P=[...PAL,C.ink,"#e0772e","#5bb5ad","#b65590"],o=[];
 S.forEach((s,i)=>s.split(" ").forEach((r,y)=>[...r].forEach((b,x)=>b==="1"&&o.push({x:[1,9,17,25,1,9,17,25,9,17][i]+x-.5,y:[3,3,3,3,12,12,12,12,21,21][i]+y,c:P[i]}))));return o}
const FOLK=[C.sun,C.sky,C.lav,C.poppy,C.leaf];
function shop(){const o=grid(["PWPWPWPWPWPW","PWPWPWPWPWPW","PWPWPWPWPWPW",".LLLLLLLLLL.",".LGGGLLDDDL.",".LGGGLLDDDL.",".LGGGLLDDDL.",".LLLLLLDDDL.",".LLLLLLDDDL.",".LLLLLLDDDL."],1,11,{P:C.poppy,W:"#f3d9d2",L:C.wall,G:C.sky,D:C.leaf});
 FOLK.forEach((c,i)=>{[[1,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2],[0,3],[2,3],[0,4],[2,4]].forEach(([x,y],j)=>o.push({x,y:16+y,c:j<1?C.skin:c,w:i}))});
 for(let x=0;x<30;x++)o.push({x,y:21,c:C.mint});[3,6,14,19,24,28].forEach((x,i)=>o.push({x,y:22,c:PAL[i%6]}));return o}
function budget(){const o=[];[3,5,8,5,9,14,19].forEach((h,i)=>{for(let y=0;y<h;y++)for(let x=0;x<3;x++)o.push({x:1+i*4+x,y:24-y,c:i===3?C.poppy:C.leaf})});return o}
const FIG=[person(),odds(),kinds(),shop(),budget()],N=Math.max(...FIG.map(f=>f.length));
const cv=document.querySelector(".dots canvas"),x=cv.getContext("2d"),art=[...document.querySelectorAll(".ins article")],lab=[...document.querySelectorAll(".dots [data-l]")];
let W,H,U,ox,oy,cur=-1,t=0,vis=false,q=0,prev=0;
const D=Array.from({length:N},()=>({x:Math.random()*G,y:Math.random()*G,s:0,c:C.pale,r:.05+Math.random()*.07,p:Math.random()*6}));
// a fixed shuffle per figure, so neighbours scatter on the way to the next picture
const mix=FIG.map((f,k)=>{const a=[...Array(N).keys()];let s=k*97+13;for(let i=N-1;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a});
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);U=Math.min(W,H)/(G+1);ox=(W-U*G)/2;oy=(H-U*G)/2}
function pick(i){if(i===cur)return;cur=i;art.forEach((a,j)=>a.classList.toggle("on",j===i));lab.forEach(l=>l.hidden=+l.dataset.l!==i);cv.setAttribute("aria-label",art[i].dataset.alt);D.forEach((d,k)=>{d.t=FIG[i][mix[i][k]]||null});if(FX.calm||FX.paused)frame(1)}
function frame(jump){x.clearRect(0,0,W,H);const r=cv.getBoundingClientRect(),px=(FX.ptr.x-r.left-ox)/U,py=(FX.ptr.y-r.top-oy)/U;
 for(const d of D){const g=d.t;let tx=d.x,ty=d.y,s=0;if(g){tx=g.x;ty=g.y;s=1;d.c=g.c;
   if(g.w!==undefined){const m=FX.calm?.35+g.w*.13:((t*.055+g.w*.2)%1);tx=30-m*20.5+g.x;ty=g.y+(Math.sin(t*7+g.w*2)>0&&g.y<20?-.22:0);s=m>.93?Math.max(0,(1-m)/.07):Math.min(1,m*14);if(Math.abs(tx-d.x)>12&&d.s>.5&&m<.05){d.x=tx;d.s=0}}
   else if(!FX.calm){tx+=Math.sin(t*.9+g.y*.4)*.07;ty+=Math.cos(t*.8+g.x*.35)*.07}}
  const dx=d.x-px,dy=d.y-py,l=Math.hypot(dx,dy);if(!FX.calm&&l<3.2&&l>.01){tx+=dx/l*(3.2-l)*1.5;ty+=dy/l*(3.2-l)*1.5}
  const k=jump?1:g&&g.w!==undefined&&d.s>.6?.5:d.r;d.x+=(tx-d.x)*k;d.y+=(ty-d.y)*k;d.s+=(s-d.s)*(jump?1:.09);if(d.s<.02)continue;
  const z=U*.86*d.s;x.fillStyle=d.c;x.fillRect(ox+d.x*U+(U-z)/2,oy+d.y*U+(U-z)/2,z,z)}}
function loop(n){q=0;if(!vis||FX.paused)return;t+=Math.min(.05,(n-prev)/1000);prev=n;frame();q=requestAnimationFrame(loop)}
const go=()=>{if(!q&&vis&&!FX.paused){prev=performance.now();q=requestAnimationFrame(loop)}};
function near(){const h=innerHeight,m=innerWidth<861?h*.7:h*.5;let b=0,bd=1e9;art.forEach((a,i)=>{const r=a.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-m);if(d<bd){bd=d;b=i}});pick(b)}
size();near();if(FX.calm)frame(1);addEventListener("scroll",()=>vis&&near(),{passive:true});addEventListener("resize",()=>{size();near();if(FX.calm||FX.paused)frame(1)});FX.onPause(go);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){size();near();if(FX.calm||FX.paused)frame(1)}go()}).observe(cv);
})();
