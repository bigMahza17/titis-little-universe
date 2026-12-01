/* Little Universe / navigation.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- navigation ---------- */
const P={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',study:'<path d="M4 4h12a3 3 0 013 3v13H7a3 3 0 01-3-3z"/><path d="M8 9h7M8 13h5"/>',curiosity:'<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-25 12 12)"/>',ai:'<path d="M12 3l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/><path d="M19 3v4M17 5h4"/>',sound:'<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',snack:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="14" cy="14" r="1"/><circle cx="15" cy="9" r=".8"/>',note:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 114 2c-1 .8-1.5 1.2-1.5 2.5M12 17h.01"/>',code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',moon:'<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>',play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 4v16M16 4v16"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const hd=(k,t,sub,art="")=>`<header class="hd hd-${k}${art?" art":""}"><span class="hdi">${ic(k,28)}</span><div><h1>${t}</h1><p>${sub}</p></div>${art?`<div class="hdart">${art}</div>`:""}</header>`;
const TABS=[["home","Home","Home"],["study","Study Corner","Study"],["curiosity","Curiosity Corner","Curiosity"],["ai","Titi AI","Titi AI"],["sound","Sound Room","Sound"],["snack","Snack Break","Snack"],["note","A Little Note","Note"]];
let tab="home";
function nav(){$("#nav").innerHTML=`<div class="navbrand">${ic("ai",22)} Little Universe</div>`+TABS.map(([k,l,sh])=>`<button class="nb ${k==="ai"?"ai":""}" data-go="${k}" ${k===tab?'aria-current="page"':""}><span class="ni">${ic(k,22)}</span><span class="ll">${l}</span><span class="ls">${sh}</span></button>`).join("");const f=$("#fab");if(f)f.hidden=tab==="ai"}
function go(k){if(!TABS.some(t=>t[0]===k))k="home";tab=k;if(location.hash!=="#"+k)history.replaceState(null,"","#"+k);if(k==="ai")probeAI();nav();render();const m=$("#main");m.classList.remove("view");void m.offsetWidth;m.classList.add("view");scrollTo(0,0)}
addEventListener("hashchange",()=>go(location.hash.slice(1)));
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)go(g.dataset.go)});
// Restore the user's saved theme.
try {
  const savedTheme = localStorage.getItem("lu.theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch (e) {}

// Save every manual theme change.
$("#theme").onclick = () => {
  const root = document.documentElement;
  const current = root.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;

  try {
    localStorage.setItem("lu.theme", next);
  } catch (e) {}
};
/* floating Titi AI button */
const fab=$("#fab");fab.innerHTML=mascot(40);let fp=null,drag=null,moved=false;try{fp=JSON.parse(localStorage.getItem("lu.fab"))}catch(e){}
function placeFab(){const w=innerWidth,h=innerHeight;let x=fp?fp.x:w-70,y=fp?fp.y:h-190;x=Math.max(8,Math.min(x,w-66));y=Math.max(8,Math.min(y,h-66));fab.style.left=x+"px";fab.style.top=y+"px";return[x,y]}
placeFab();addEventListener("resize",placeFab);
fab.addEventListener("pointerdown",e=>{const[x,y]=placeFab();drag={sx:e.clientX,sy:e.clientY,x,y};moved=false;fab.setPointerCapture(e.pointerId)});
fab.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(!moved&&Math.hypot(dx,dy)<6)return;moved=true;fab.classList.add("drag");fp={x:drag.x+dx,y:drag.y+dy};placeFab()});
fab.addEventListener("pointerup",()=>{if(!drag)return;drag=null;fab.classList.remove("drag");if(moved&&fp){fp.x=fp.x+29<innerWidth/2?12:innerWidth-70;placeFab();try{localStorage.setItem("lu.fab",JSON.stringify(fp))}catch(e){}}});
fab.addEventListener("click",()=>{if(moved){moved=false;return}go("ai")});
fab.addEventListener("keydown",e=>{const m={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(m){e.preventDefault();const[x,y]=placeFab();fp={x:x+m[0],y:y+m[1]};placeFab()}});
