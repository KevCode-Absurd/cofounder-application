// One founder, then 1 million. The painting has exactly 1,000,000 squares and every square is a founder.
(()=>{
const box=$("#million"),stage=$(".mst",box),caps=$$(".cap",box),num=$("[data-count]",box),img=$("picture img",box);
if(calm){box.classList.add("flat");return}
const tall=innerWidth<861&&innerHeight>innerWidth,GW=tall?800:1250,GH=1e6/GW,AT=tall?[392.5,806.5]:[640.5,520.5];
// little people, 16 squares each way. t is the square's own colour.
const PALE={h:"#2f2a26",H:"#7a4a2a",y:"#e9b44c",s:"#c98d5e",S:"#f0c6a0",e:"#1c1a18",w:"#ffffff",g:"#4f8a5c",r:"#d8432f",p:"#ef8fb4",b:"#34507a",k:"#3b3a38",c:"#cfd6da",m:"#9aa4a8",o:"#d98a3d",u:"#7ec8f0"};
const SP=[
"................|.....hhhhhh.....|....hhhhhhhh....|....hssssssh....|....hsessesh....|....hssssssh....|.....ssrrss.....|......ssss......|....tttwwttt....|...ttttwwttttpr.|...sttwwwwtsprpg|...stwwwwwws.gg.|....twwwwwwt.g..|....bbb..bbb....|....bbb..bbb....|....kkk..kkk....",
".....wwwwww.....|....wwwwwwww....|....wwwwwwww....|.....SSSSSS.....|....SSeSSeSS....|....SSSSSSSS....|.....SSrrSS.....|......SSSS......|....wwwttwww....|...wwwwttwwww...|...SwwwttwwwSoo.|...SwwwttwwwSoyo|....wwwttwww.oo.|....bbb..bbb....|....bbb..bbb....|....kkk..kkk....",
"................|......wwww......|....mmmmmmmm....|....mccccccm....|....mcucc ucm....|....mccccccm....|....mcceeccm....|.....mmmmmm.....|....cctttt cc....|...ccctttt ccc...|...m.cttttc.m...|...m.cccccc.m...|.....cccccc.....|.....cc..cc.....|.....cc..cc.....|....mmm..mmm....",
"................|.....HHHHHH.....|....HHHHHHHH....|...HHSSSSSSHH...|...HHSeSSeSHH...|...HHSSSSSSHH...|...HH.SrrS.HH...|......SSSS......|....tttttttt....|...tttttttttt...|...SttmmmmttS...|...SmmmmmmmmS...|....mmmwwmmm....|....mmmmmmmm....|....kkk..kkk....|....kkk..kkk....",
"................|.....yyyyyy.....|....yyyyyyyy....|....yssssssy....|....ssessess....|....ssssssss....|.....swwwws.....|......ssss......|....gggttggg....|...ggggttgggg.c.|...sgggttgggsccc|...sggggggggs.m.|....gggggggg..m.|....bbb..bbb....|....bbb..bbb....|....kkk..kkk....",
"................|...rrwwrrwwrr...|...rrwwrrwwrr...|...rrwwrrwwrr...|...tttttttttt...|...tuuuttggtt...|...tuuuttggtt...|...tuuuttggtt...|...tttttt ggtt...|...tttttt ggtt...|...tttttt ggtt...|...kkkkkkkkkk...|................|................|................|................"];
const gl=()=>{const cv=$("canvas",stage),g=cv.getContext("webgl",{antialias:false,alpha:false});if(!g)return null;
 const at=document.createElement("canvas");at.width=96;at.height=16;const a=at.getContext("2d");SP.forEach((s,i)=>s.split("|").forEach((r,y)=>[...r.replace(/ /g,"")].slice(0,16).forEach((c,z)=>{if(c===".")return;a.fillStyle=c==="t"?"#ff00ff":PALE[c]||"#000";a.fillRect(i*16+z,y,1,1)})));
 const VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",FS=`precision highp float;uniform sampler2D I,A;uniform vec2 R,C,G,T;uniform float s,t,n1;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){vec2 q=C+(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)-R*.5)/s;vec2 u=q/G;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.){gl_FragColor=vec4(.08,.3,.62,1.);return;}
vec2 c=floor(q),f=q-c;vec3 k=texture2D(I,(c+.5)/G).rgb;vec3 o=k;float z=smoothstep(7.,20.,s);
if(z>0.){float r=h(c);float n=floor(r*6.);bool me=distance(c+.5,T)<.6;if(me)n=0.;float on=me?1.:smoothstep(0.,.12,n1*1.12-h(c+7.3));float up=step(.5,fract(t*.55+r*7.))*.03;vec2 m=(f-vec2(.09,.06-up))/.82;vec3 bg=mix(k,vec3(1.),.62);
 float e=max(abs(f.x-.5),abs(f.y-.5));vec3 w=mix(bg,mix(k,vec3(1.),.35),step(.485,e));
 if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec4 p=texture2D(A,vec2((n+(floor(m.x*16.)+.5)/16.)/6.,(floor(m.y*16.)+.5)/16.));if(p.a>.5)w=mix(w,p.r>.9&&p.g<.1&&p.b>.9?mix(k,vec3(.25,.45,.4),.12):p.rgb,on);}
 o=mix(k,w,z);}
gl_FragColor=vec4(o,1.);}`;
 const p=g.createProgram();for(const[ty,sr]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(ty);g.shaderSource(h,sr);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(h));g.attachShader(p,h)}
 g.bindAttribLocation(p,0,"a");g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 [img,at].forEach((im,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);const f=i?g.NEAREST:g.LINEAR;for(const[k,v]of[[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v)});
 const U=n=>g.getUniformLocation(p,n);g.uniform1i(U("I"),0);g.uniform1i(U("A"),1);g.uniform2f(U("G"),GW,GH);g.uniform2f(U("T"),...AT);return{g,cv,u:{R:U("R"),C:U("C"),s:U("s"),t:U("t"),n:U("n1")}}};
let o=null,vis=false,rq=0,T=0,was=0,pos=0,clock=-1;
// it plays by itself: one founder for 2 seconds, 10 seconds growing, 4 seconds on the whole town, then a quick dive back to one
const HOLD=2,GROW=10,STAY=4,DIVE=1.6,ALL=HOLD+GROW+STAY+DIVE;
const at_time=c=>{if(c<HOLD)return .06*c/HOLD;c-=HOLD;if(c<GROW)return .06+.76*c/GROW;c-=GROW;if(c<STAY)return .82;const f=(c-STAY)/DIVE;return .82-.76*(f*f*(3-2*f))};
const here=()=>{const r=box.getBoundingClientRect();return Math.min(r.bottom,innerHeight)-Math.max(r.top,0)>innerHeight*.45};
const draw=()=>{const p=pos,W=stage.clientWidth,H=stage.clientHeight,r=Math.min(devicePixelRatio||1,2),end=Math.max(W/GW,H/GH),st=Math.min(W*.98,H*.86),e=Math.min(1,Math.max(0,(p-.07)/.75)),k=e*e*(3-2*e),s=st*Math.pow(end/st,k),j=(1/s-1/end)/(1/st-1/end),cx=GW/2+(AT[0]-GW/2)*j,cy=GH/2+(AT[1]-GH/2)*j;
 if(o){const{g,cv,u}=o,w=Math.round(W*r),h=Math.round(H*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;g.viewport(0,0,w,h)}g.uniform2f(u.R,w,h);g.uniform2f(u.C,cx,cy+(tall?.12:.06)*H/s*j);g.uniform1f(u.s,s*r);g.uniform1f(u.t,T);g.uniform1f(u.n,Math.min(1,Math.max(0,(p-.06)/.16)));g.drawArrays(g.TRIANGLES,0,3)}
 const n=k>=1||stage.classList.contains("dive")?1e6:k<=0?1:Math.min(1e6,Math.exp(k*Math.log(1e6)));num.textContent=(n<100?Math.round(n):n>=1e6?1e6:+n.toPrecision(2)).toLocaleString("en-US");num.nextElementSibling.textContent=Math.round(n)===1?"founder":"founders";
 const at=p<.2?0:p<.47?1:p<.72?2:3;caps.forEach((c,i)=>c.classList.toggle("on",i===at))};
const loop=n=>{rq=0;if(!vis)return;const dt=Math.min(.1,(n-was)/1000);was=n;if(!FX.paused){T+=dt;if(clock<0&&here())clock=0;else if(clock>=0)clock=(clock+dt)%ALL}const c=Math.max(0,clock);pos=at_time(c);stage.classList.toggle("dive",c>ALL-DIVE);draw();rq=requestAnimationFrame(loop)};
const wake=()=>{if(vis&&!rq){was=performance.now();rq=requestAnimationFrame(loop)}};
new IntersectionObserver(async e=>{vis=e[0].isIntersecting;if(!vis)clock=-1;if(vis&&!o){img.loading="eager";try{await img.decode();o=gl()}catch{}if(o)stage.classList.add("live")}wake()},{rootMargin:"300px"}).observe(box);
})();
