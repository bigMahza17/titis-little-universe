/* Little Universe / snack.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- Snack ---------- */
let sn=null,br=null,lt=pick(LIGHT),since=Date.now();
function snack(){if(!sn)sn=pick(SNACKS);if(!br)br=pick(BREAKS);
const m=Math.round((Date.now()-since)/60000);
return `${hd("snack","Snack Break","Recharge a little.",scSnack())}
<div class="quote">${ic("ai",18)}<i>${esc(lt)}</i></div>
<div class="grid"><article class="card"><span class="badge">${ic("snack",16)} Snack idea</span><h2>${esc(sn[0])}</h2><p>${esc(sn[1])}</p><button class="btn" id="rs">${ic("shuffle",18)} Surprise me</button></article>
<article class="card"><span class="badge">${ic("clock",16)} 2-minute break</span><p style="font:20px/1.4 Georgia,serif">${esc(br)}</p><button class="btn ghost" id="rb">Another activity</button></article></div>
<p class="mute" style="text-align:center">${m>=50?"You\u2019ve been here a while. Maybe a break?":"A gentle reminder: breaks help you focus better."}</p>
<h3 class="sech">All snack ideas</h3><div class="tiles">${SNACKS.map((x,i)=>`<div class="tile static t${i%4}"><span class="ti">${ic("snack",22)}</span><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join("")}</div>`}
