/* Little Universe / core.js (classic script; shares global scope; load order is set in index.html) */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="littleUniverse.v1";
let S={tasks:[],favs:[],seen:[],sessions:[],note:"",quiz:{r:0,t:0}};
let storageOK=true;
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){storageOK=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){storageOK=false}};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2200)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const day=()=>Math.floor(Date.now()/864e5);
