const TRACKS=[
 ["¿?¿","audio/interrogacion.mp3"],
 ["XoXos KoraZon","audio/xoxos-korazon.mp3"],
 ["Eko","audio/eko.mp3"],
 ["Noche (skit)","audio/noche-skit.mp3"],
 ["teodioyextrañomuxo","audio/teodioyextranomuxo.mp3"]
];
const fmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
const deck=document.getElementById("deck"),au=new Audio();au.preload="none";
const P='<svg viewBox="0 0 16 16"><path d="M3 1.5v13l11-6.5z"/></svg>',Z='<svg viewBox="0 0 16 16"><path d="M3 1.5h4v13H3zM9 1.5h4v13H9z"/></svg>';
let cur=-1;const rows=[];
TRACKS.forEach(([n,src],i)=>{
 const r=document.createElement("div");r.className="trk";
 r.innerHTML='<button class="play" aria-label="Reproducir '+n+'">'+P+'</button><div><div class="nm"><div class="name"></div><div class="eq" aria-hidden="true"><s></s><s></s><s></s><s></s></div></div><div class="bar"><i></i></div></div><div class="time">0:00 / 0:00</div>';
 r.querySelector(".name").textContent=n;deck.appendChild(r);
 const btn=r.querySelector(".play"),bar=r.querySelector(".bar"),fill=bar.firstChild,tm=r.querySelector(".time");
 rows.push({r,btn,fill,tm});
 btn.onclick=()=>{
  if(cur===i){au.paused?au.play():au.pause();return}
  if(cur>-1){rows[cur].r.classList.remove("on","run");rows[cur].btn.innerHTML=P;rows[cur].fill.style.width="0"}
  cur=i;au.src=src;au.play();r.classList.add("on")};
 bar.onclick=e=>{if(cur!==i||!au.duration)return;const b=bar.getBoundingClientRect();au.currentTime=au.duration*(e.clientX-b.left)/b.width};
});
au.onplay=()=>{const x=rows[cur];x.r.classList.add("run");x.btn.innerHTML=Z};
au.onpause=()=>{if(cur<0)return;const x=rows[cur];x.r.classList.remove("run");x.btn.innerHTML=P};
au.ontimeupdate=()=>{if(cur<0)return;const x=rows[cur];x.fill.style.width=(au.currentTime/au.duration*100||0)+"%";x.tm.textContent=fmt(au.currentTime)+" / "+fmt(au.duration)};
au.onended=()=>{const x=rows[cur];x.r.classList.remove("on","run");x.btn.innerHTML=P;x.fill.style.width="0";if(cur<TRACKS.length-1)rows[cur+1].btn.click();else cur=-1};

/* cuenta regresiva: martes 1 de diciembre 2026, 00:00 */
const T=new Date(2026,11,1,0,0,0).getTime(),q=id=>document.getElementById(id);
function tick(){let t=Math.max(0,T-Date.now());
 q("d").textContent=String(Math.floor(t/864e5)).padStart(2,"0");
 q("h").textContent=String(Math.floor(t/36e5)%24).padStart(2,"0");
 q("m").textContent=String(Math.floor(t/6e4)%60).padStart(2,"0");
 q("s").textContent=String(Math.floor(t/1e3)%60).padStart(2,"0");
 if(t===0)q("go").hidden=false}
tick();setInterval(tick,1000);

/* aparición al hacer scroll */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));

/* barra de progreso de scroll */
const prog=document.getElementById("prog");
addEventListener("scroll",()=>{const h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
