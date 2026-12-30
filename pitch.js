// the video: a button at the top, a small player in the corner once you scroll, and the full film when you press either
{const film=$(".pv-film"),v=$("video",film),dock=$(".pv-dock"),dv=$("video",dock),btn=$(".pv-btn"),bv=$("video",btn),end=$("#talk"),busy=[$("#million"),$(".loft")];let gone=false,q=0;
try{gone=sessionStorage.getItem("cf-dock")==="off"}catch{}
const roll=(m,box,on)=>{if(on&&!calm&&!FX.paused){const p=m.play();p&&p.then(()=>box.classList.add("play")).catch(()=>{})}else{m.pause();box.classList.remove("play")}};
const watch=()=>{if(film.open)return;film.showModal();document.documentElement.classList.add("pv-lock");roll(bv,btn,false);see();const p=v.play();p&&p.catch(()=>{});v.focus({preventScroll:true})};
$$("[data-film]").forEach(a=>a.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();watch()}));
$(".pv-x",film).onclick=()=>film.close();
film.addEventListener("click",e=>{if(e.target===film)film.close()});
film.addEventListener("close",()=>{v.pause();document.documentElement.classList.remove("pv-lock");see()});
const over=e=>{const r=e.getBoundingClientRect();return r.top<innerHeight-60&&r.bottom>innerHeight*.5};
function see(){q=0;const on=!gone&&!film.open&&scrollY>innerHeight*.6&&end.getBoundingClientRect().top>innerHeight-40&&!busy.some(over);if(on===dock.classList.contains("on"))return;dock.classList.toggle("on",on);roll(dv,dock,on)}
const soon=()=>{q||=requestAnimationFrame(see)};addEventListener("scroll",soon,{passive:true});addEventListener("resize",soon);FX.onPause(()=>roll(dv,dock,dock.classList.contains("on")));see();
$(".pv-hide",dock).onclick=()=>{gone=true;try{sessionStorage.setItem("cf-dock","off")}catch{}see()};
if(matchMedia("(hover:hover) and (pointer:fine)").matches)for(const[a,b]of[["pointerenter","pointerleave"],["focus","blur"]]){btn.addEventListener(a,()=>roll(bv,btn,true));btn.addEventListener(b,()=>roll(bv,btn,false))}
}
