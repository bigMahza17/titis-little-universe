/* Little Universe / sound.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- Sound ---------- */
let mood="Afrobeats",rec=null;
function recPick(){const m=MOODS[mood];rec=pick(m.q)}
const MI={"Afrobeats":"sun","Rap":"mic","Study focus":"study","Game day":"ball","Wind down":"moon","Space mood":"curiosity"};
function sound(){if(!rec)recPick();const q=encodeURIComponent(rec);
return `${hd("sound","Sound Room","Find something to listen to, by mood.",scSound())}
<div class="moods">${Object.keys(MOODS).map(k=>`<button class="mood" data-mood="${k}" aria-pressed="${k===mood}"><span class="ti">${ic(MI[k],22)}</span><b>${k}</b><span>${MOODS[k].d}</span></button>`).join("")}</div>
<article class="card suggest"><svg class="vinyl" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#172F50"/><circle cx="50" cy="50" r="38" fill="none" stroke="#477FB8" opacity=".6"/><circle cx="50" cy="50" r="28" fill="none" stroke="#477FB8" opacity=".5"/><circle cx="50" cy="50" r="16" fill="#A9D2F5"/><circle cx="50" cy="50" r="3" fill="#172F50"/></svg><div><span class="chip c1">${esc(mood)}</span><p class="mute small" style="margin-top:6px">Suggestion only. Nothing plays here; links open a search on the app you choose.</p><h2>${esc(rec)}</h2><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://open.spotify.com/search/${q}">Search Spotify</a><a class="btn ghost" target="_blank" rel="noopener" href="https://music.apple.com/search?term=${q}">Apple Music</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">YouTube</a><button class="btn ghost" id="again">${ic("shuffle",18)} Another one</button></div></div></article>
<article class="card"><h3>More in ${esc(mood)}</h3><p class="mute">Tap one to switch the search above.</p><div class="row">${MOODS[mood].q.map(x=>`<button class="chip c3" data-rec="${esc(x)}">${esc(x)}</button>`).join("")}</div></article>`}
