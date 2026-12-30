// Living paintings: clouds drift, leaves sway and water moves. A small map per painting says what may move.
const FX=(()=>{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;let paused=calm;
const VS="attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D I,K;uniform float t;uniform vec4 C;uniform vec2 m;
void main(){vec2 u=C.xy+v*C.zw;vec3 k=texture2D(K,u).rgb;u+=m*(.002+.006*smoothstep(.3,1.,u.y));
float s=sin(t*1.1+u.x*11.+u.y*7.)+.5*sin(t*2.3+u.x*27.-u.y*13.)+.6*sin(t*.37+u.x*3.);
vec2 d=vec2(s*.0021,cos(t*1.3+u.x*19.)*.0008)*k.r;
d+=vec2(sin(u.y*240.+t*1.7)*.0015,sin(u.x*34.+u.y*90.+t*1.2)*.0011)*k.b;
float a=fract(t*.022),b=fract(a+.5);vec2 g=vec2(.02,0.)*k.g;
vec3 c=mix(texture2D(I,u+d-g*(a-.5)).rgb,texture2D(I,u+d-g*(b-.5)).rgb,abs(2.*a-1.));
c*=1.+.045*k.r*sin(t*.6+u.x*5.+u.y*4.);
float w=sin(u.x*140.+t*1.9)*sin(u.y*320.-t*2.3);c+=k.b*smoothstep(.72,1.,w)*.16*dot(c,vec3(.4,.4,.2));
gl_FragColor=vec4(c,1.);}`;
const live=[];let mx=0,my=0,sx=0,sy=0,T=0,prev=0;
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
async function start(o){
 o.on=true;const img=o.img;try{await img.decode()}catch{}
 const src=img.currentSrc||img.src,phone=/-m\.webp/.test(src),map=await load(`a/${phone&&o.el.dataset.km||o.el.dataset.k}.webp`);
 const cv=document.createElement("canvas");cv.className="gl";cv.setAttribute("aria-hidden","true");
 const g=cv.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!g)return;
 const p=g.createProgram();for(const[ty,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(ty);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return;g.useProgram(p);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,"a");g.linkProgram(p);g.useProgram(p);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 [img,map].forEach((im,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
  for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,x)});
 const U=n=>g.getUniformLocation(p,n);g.uniform1i(U("I"),0);g.uniform1i(U("K"),1);
 o.g=g;o.cv=cv;o.u={t:U("t"),C:U("C"),m:U("m")};size(o);cv.addEventListener("webglcontextlost",()=>{cv.remove();o.g=null});
 img.closest("picture").after(cv);draw(o);requestAnimationFrame(()=>cv.classList.add("on"))}
function size(o){if(!o.g)return;const im=o.img,W=im.clientWidth,H=im.clientHeight,r=Math.min(devicePixelRatio||1,1.6,1900/W);o.cv.width=W*r;o.cv.height=H*r;
 const nw=im.naturalWidth,nh=im.naturalHeight,k=Math.max(W/nw,H/nh),[px,py]=getComputedStyle(im).objectPosition.split(" ").map(s=>parseFloat(s)/100),w=W/(nw*k),h=H/(nh*k),z=.985;
 o.C=[(1-w)*px+w*(1-z)/2,(1-h)*py+h*(1-z)/2,w*z,h*z];o.g.viewport(0,0,o.cv.width,o.cv.height)}
function draw(o){const g=o.g;if(!g)return;g.uniform1f(o.u.t,T+o.seed);g.uniform4fv(o.u.C,o.C);g.uniform2f(o.u.m,sx,sy);g.drawArrays(g.TRIANGLES,0,3)}
// petals, pushed around by the pointer
function petals(o){const c=document.createElement("canvas");c.className="pt";c.setAttribute("aria-hidden","true");o.el.append(c);o.pc=c;o.px=c.getContext("2d");
 o.P=Array.from({length:innerWidth<700?10:20},(_,i)=>({x:Math.random(),y:Math.random(),s:3+Math.random()*4.5,a:Math.random()*6,v:.4+Math.random()*.6,c:["#ffd3e4","#ff9fc2","#fff6fa","#ffe28a"][i%4],dx:0,dy:0}))}
function flutter(o,dt){const c=o.pc,W=o.el.clientWidth,H=o.el.clientHeight;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=o.px;x.clearRect(0,0,W,H);
 const r=o.el.getBoundingClientRect(),qx=ptr.x-r.left,qy=ptr.y-r.top;
 for(const p of o.P){p.a+=dt*p.v*1.6;const X=p.x*W,Y=p.y*H,d=Math.hypot(X-qx,Y-qy);if(d<130&&d>1){const f=(130-d)/130*dt*260;p.dx+=(X-qx)/d*f;p.dy+=(Y-qy)/d*f}
  p.dx*=.96;p.dy*=.96;p.x+=((-26*p.v+Math.sin(p.a)*14+p.dx)*dt)/W;p.y+=((20*p.v+Math.cos(p.a*.7)*10+p.dy)*dt)/H;
  if(p.x<-.03)p.x=1.03;if(p.x>1.04)p.x=-.02;if(p.y>1.03){p.y=-.03;p.x=Math.random()}if(p.y<-.05)p.y=1;
  x.save();x.translate(p.x*W,p.y*H);x.rotate(p.a);x.scale(1,.35+.65*Math.abs(Math.cos(p.a*.8)));x.fillStyle=p.c;x.globalAlpha=.92;x.beginPath();x.ellipse(0,0,p.s,p.s*.62,0,0,7);x.fill();x.restore()}}
const ptr={x:-999,y:-999};
addEventListener("pointermove",e=>{ptr.x=e.clientX;ptr.y=e.clientY;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
let slow=33,was=0,seen=0;let q=0;function loop(n){q=0;const dt=Math.min(.05,(n-prev)/1000);if(n-prev<26){q=requestAnimationFrame(loop);return}prev=n;if(paused||document.hidden)return;
 const v=live.filter(o=>o.vis);if(!v.length)return;slow=slow*.95+(n-was)*.05;was=n;if(++seen>60&&slow>140){v.forEach(o=>{if(o.cv)o.cv.remove();o.g=null})}T+=dt;sx+=(mx-sx)*.05;sy+=(my*.6-sy)*.05;for(const o of v){draw(o);if(o.P)flutter(o,dt)}q=requestAnimationFrame(loop)}
const go=()=>{if(!q&&!paused){prev=performance.now()-30;was=prev;q=requestAnimationFrame(loop)}};
const subs=[];
function init(){if(!calm){const io=new IntersectionObserver(es=>{for(const e of es){const o=live.find(o=>o.el===e.target);o.vis=e.isIntersecting;if(o.vis&&!o.on)start(o).catch(()=>{})}go()},{rootMargin:"120px"});
  document.querySelectorAll("[data-k]").forEach((el,i)=>{const o={el,img:el.querySelector("picture img"),seed:i*17};live.push(o);if("petals"in el.dataset)petals(o);io.observe(el)});
  let z;addEventListener("resize",()=>{clearTimeout(z);z=setTimeout(()=>live.forEach(size),120)});document.addEventListener("visibilitychange",go)}}
// the first painting comes together from squares of page colour
function reveal(el){if(calm)return;const c=document.createElement("canvas"),W=innerWidth<700?22:56,H=innerWidth<700?46:32;c.width=W;c.height=H;c.className="rv";c.setAttribute("aria-hidden","true");const x=c.getContext("2d");x.fillStyle="#f5f5f2";x.fillRect(0,0,W,H);el.append(c);
 const cells=[];for(let i=0;i<W*H;i++){const X=i%W,Y=i/W|0;cells.push([i,(X/W*.6+Y/H*.4+Math.random()*.45)])}cells.sort((a,b)=>a[1]-b[1]);
 const run=()=>{let t0=0,k=0;const f=n=>{t0=t0||n;const p=Math.min(1,(n-t0)/950),to=cells.length*(1-Math.pow(1-p,1.8));for(;k<to;k++){const i=cells[k][0];x.clearRect(i%W,i/W|0,1,1)}p<1?requestAnimationFrame(f):c.remove()};requestAnimationFrame(f)};
 const im=el.querySelector("img");Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]).then(run);setTimeout(()=>c.remove(),4500)}
return{calm,init,reveal,ptr,get paused(){return paused},toggle(){paused=!paused;subs.forEach(f=>f(paused));go();return paused},onPause:f=>subs.push(f)}})();
