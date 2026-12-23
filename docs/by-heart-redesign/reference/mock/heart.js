// The app's heart and note drawings, drawn from shapes exported from the app's code (heart-data.js).
const piece=(p,w)=>`<polygon points="${p.points}" fill="${p.fill}" stroke="${p.fill}" stroke-width="${w}" stroke-linejoin="round"${p.opacity<1?` opacity="${p.opacity}"`:''}/>`;
const viewBox=b=>[b.x,b.y,b.width,b.height].join(' ');
const STILL=matchMedia('(prefers-reduced-motion:reduce)').matches;
// One corner's flash: its pieces lit from the corner, and glints along its seams.
const flash=s=>`<g class="flash" opacity="0"><radialGradient id="flash${s.corner}" gradientUnits="userSpaceOnUse" cx="${s.x}" cy="${s.y}" r="${s.radius}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#DFFFFA" stop-opacity=".82"/><stop offset=".68" stop-color="#8AF0E0" stop-opacity=".3"/><stop offset="1" stop-color="#5FD9C8" stop-opacity="0"/></radialGradient>${s.pieces.map(i=>`<polygon points="${HEART_DATA.logo[i].points}" fill="url(#flash${s.corner})"/>`).join('')}${s.glints.map(p=>`<polygon points="${p}" fill="#FFFFFF" fill-opacity=".9"/>`).join('')}</g>`;
function brandHeart(flashes){
  const groups=HEART_DATA.groups.filter(g=>g.length).map((g,k)=>`<g class="group" style="--d:${k*90}ms">${g.map(i=>piece(HEART_DATA.logo[i],1)).join('')}</g>`).join('');
  return `<svg class="brand" viewBox="${viewBox(HEART_DATA.boxes.logo)}" aria-hidden="true"><image class="glow" href="img/heart-glow.png" x="-80" y="-78" width="400" height="400" opacity=".3"/>${groups}${flashes?HEART_DATA.landing.map(flash).join(''):''}</svg>`;
}
// Plays the reaction once, after the last group has arrived.
function react(el){
  const after=(HEART_DATA.groups.filter(g=>g.length).length-1)*90+420;
  el.querySelectorAll('.flash').forEach((g,i)=>{const s=HEART_DATA.landing[i],ease='cubic-bezier(.25,.46,.45,.94)';
    g.animate([[0,0],[.09,1],[.17,.86],[.42,.34],[1,0]].map(([offset,v])=>({offset,opacity:v*s.peak,easing:ease})),{duration:HEART_DATA.sparkMs,delay:after+s.at})});
}
// One note drawing: pale glass until saved, full color once saved.
function noteArt(id){const n=HEART_DATA.notes[id];
  return `<svg class="note-art" viewBox="${viewBox(HEART_DATA.noteBox)}" aria-hidden="true">${['unsaved','saved'].map(k=>`<g class="${k}">${n[k].map(p=>piece(p,.5)).join('')}</g>`).join('')}</svg>`}
document.querySelectorAll('[data-heart]').forEach(e=>{const flashes=e.dataset.heart==='react'&&!STILL;e.innerHTML=brandHeart(flashes);if(flashes)react(e)});
