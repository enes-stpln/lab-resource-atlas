/* Lab Resource Atlas – loader. Data lives in data/*.json; edit those, not this file, for content changes. */
(function () {
function init(root) {
root.dataset.ready = '1';
var BASE = root.getAttribute('data-src') || 'https://enes-stpln.github.io/lab-resource-atlas/';
if (!/\/$/.test(BASE)) BASE += '/';
root.innerHTML = "<div class=\"wrap\">\n  <div class=\"top\">\n    <div>\n      <h2 class=\"title\">From Malmö to the world.</h2>\n      <p class=\"lede\"><strong>Funding, foundations, incubators, training, networks, spaces and advice for creative people.</strong> Start at your doorstep and travel outwards.</p>\n      <p class=\"updated\" id=\"la-updated\"></p>\n    </div>\n    <div class=\"stats\" id=\"la-stats\"></div>\n  </div>\n  <svg class=\"wave\" viewBox=\"0 0 1200 14\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 7 Q 7.5 0 15 7 T 30 7 T 45 7 T 60 7 T 75 7 T 90 7 T 105 7 T 120 7 T 135 7 T 150 7 T 165 7 T 180 7 T 195 7 T 210 7 T 225 7 T 240 7 T 255 7 T 270 7 T 285 7 T 300 7 T 315 7 T 330 7 T 345 7 T 360 7 T 375 7 T 390 7 T 405 7 T 420 7 T 435 7 T 450 7 T 465 7 T 480 7 T 495 7 T 510 7 T 525 7 T 540 7 T 555 7 T 570 7 T 585 7 T 600 7 T 615 7 T 630 7 T 645 7 T 660 7 T 675 7 T 690 7 T 705 7 T 720 7 T 735 7 T 750 7 T 765 7 T 780 7 T 795 7 T 810 7 T 825 7 T 840 7 T 855 7 T 870 7 T 885 7 T 900 7 T 915 7 T 930 7 T 945 7 T 960 7 T 975 7 T 990 7 T 1005 7 T 1020 7 T 1035 7 T 1050 7 T 1065 7 T 1080 7 T 1095 7 T 1110 7 T 1125 7 T 1140 7 T 1155 7 T 1170 7 T 1185 7 T 1200 7\" fill=\"none\" stroke=\"#fedf36\" stroke-width=\"4\"/></svg>\n  <div class=\"line\" id=\"la-line\" role=\"group\" aria-label=\"Filter by level\"></div>\n  <p class=\"hint\">Tap a stop on the line to see only that level. Tap it again to see everything.</p>\n  <div class=\"main\">\n    <div>\n      <div class=\"filters\">\n        <input type=\"search\" id=\"la-q\" placeholder=\"Search a name, topic or keyword (e.g. residency, dans, games)\" aria-label=\"Search\">\n        <select id=\"la-fld\" aria-label=\"Discipline\"></select>\n        <select id=\"la-aud\" aria-label=\"Who it is for\"></select>\n        <select id=\"la-org\" aria-label=\"Type of organisation\"></select>\n        <button class=\"chip cult\" id=\"la-cult\" type=\"button\" aria-pressed=\"false\">Culture-specific only</button>\n      </div>\n      <div class=\"chips\" id=\"la-chips\" aria-label=\"Type of resource\"></div>\n      <div class=\"bar\"><span id=\"la-count\"></span><button class=\"reset\" id=\"la-reset\" type=\"button\">Clear all filters</button></div>\n      <ul class=\"list\" id=\"la-list\"></ul>\n    </div>\n    <aside>\n      <h2>Current opportunities.</h2>\n      <p class=\"sub\">Known deadlines, December 2026 to September 2027. Always double-check on the funder's own page.</p>\n      <ul class=\"dl\" id=\"la-dl\"></ul>\n    </aside>\n  </div>\n\n<section class=\"suggest\" id=\"la-suggest\">\n  <div class=\"sg-intro\">\n    <h2>Know something we've missed?</h2>\n    <p>Suggest a fund, foundation, incubator, network or space for the atlas. Your email app opens with the suggestion ready to send to <strong>lab@stpln.se</strong>. We check every suggestion before adding it.</p>\n  </div>\n  <form id=\"la-sg\" class=\"sg-form\" novalidate>\n    <label for=\"la-sg-name\">Name of the resource *</label>\n    <input id=\"la-sg-name\" type=\"text\" required autocomplete=\"off\">\n    <label for=\"la-sg-url\">Link *</label>\n    <input id=\"la-sg-url\" type=\"url\" required placeholder=\"https://\">\n    <label for=\"la-sg-level\">Where is it?</label>\n    <select id=\"la-sg-level\"><option>Malmö</option><option>Skåne</option><option>Sweden</option><option>Nordic</option><option>EU</option><option>International</option></select>\n    <label for=\"la-sg-what\">What does it offer, and who is it for?</label>\n    <textarea id=\"la-sg-what\" rows=\"3\"></textarea>\n    <label for=\"la-sg-from\">Your name (optional)</label>\n    <input id=\"la-sg-from\" type=\"text\" autocomplete=\"name\">\n    <button type=\"submit\" class=\"sg-btn\">Send suggestion &rarr;</button>\n    <p class=\"sg-msg\" id=\"la-sg-msg\" role=\"status\"></p>\n  </form>\n</section>\n  <p class=\"foot\">Put together by the Lab at STPLN for creative practitioners in Malmö and beyond. Found a broken link? Email lab@stpln.se.</p>\n</div>";
function get(p) { return fetch(BASE + p + '?t=' + Math.floor(Date.now() / 60000)).then(function (r) { if (!r.ok) throw new Error(p); return r.json(); }); }
Promise.all([get('data/resources.json'), get('data/deadlines.json'), get('data/meta.json')]).then(function (res) {
  start(res[0], res[1].map(function (d) { return [d.date, d.label, d.url]; }), res[2]);
}).catch(function () {
  document.getElementById('la-list').innerHTML = '<li class="empty">The atlas could not load just now. Please refresh the page in a minute.</li>';
});
function start(DATA, DEADLINES, META) {
{
const LEVELS = [
  {k:'Malmö', c:'var(--malmo)'},
  {k:'Skåne', c:'var(--skane)'},
  {k:'Sweden', c:'var(--sweden)'},
  {k:'Nordic', c:'var(--nordic)'},
  {k:'EU', c:'var(--eu)'},
  {k:'International', c:'var(--intl)'}
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colourOf = k => (LEVELS.find(l => l.k === k) || LEVELS[5]).c;
const uniq = key => [...new Set(DATA.flatMap(r => r[key]))].sort((a,b) => a.localeCompare(b));
const TYPES = uniq('types'), FIELDS = uniq('fields'), AUD = uniq('audience'), ORGS = [...new Set(DATA.map(r => r.org))].sort();
const st = {level:null, types:new Set(), field:'', aud:'', org:'', q:'', culture:false};
const ROOT = document.getElementById('lab-atlas');
const $ = id => document.getElementById('la-'+id);

$('fld').innerHTML = '<option value="">All disciplines</option>' + FIELDS.filter(f => f !== 'All').map(f => `<option>${esc(f)}</option>`).join('');
$('aud').innerHTML = '<option value="">For anyone</option>' + AUD.map(f => `<option>${esc(f)}</option>`).join('');
$('org').innerHTML = '<option value="">Any organisation type</option>' + ORGS.map(o => `<option>${esc(o)}</option>`).join('');
$('chips').innerHTML = TYPES.map(t => `<button class="chip" type="button" aria-pressed="false" data-t="${esc(t)}">${esc(t)} <span style="opacity:.6">${DATA.filter(r => r.types.includes(t)).length}</span></button>`).join('');
const funders = DATA.filter(r => r.types.includes('Funding')).length;
$('stats').innerHTML = [[DATA.length,'resources'],[funders,'funding routes'],[DATA.filter(r => r.types.includes('Incubators & accelerators')).length,'incubators and accelerators']].map(([n,l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('');

function match(r){
  if (st.level && r.level !== st.level) return false;
  if (st.types.size && ![...st.types].some(t => r.types.includes(t))) return false;
  if (st.field && !(r.fields.includes(st.field) || r.fields.includes('All'))) return false;
  if (st.aud && !r.audience.includes(st.aud)) return false;
  if (st.org && r.org !== st.org) return false;
  if (st.culture && r.general) return false;
  if (st.q){
    const hay = (r.name+' '+r.desc+' '+r.types.join(' ')+' '+r.fields.join(' ')+' '+r.when+' '+r.level+' '+r.org).toLowerCase();
    if (!st.q.split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}
function renderList(){
  const order = LEVELS.map(l => l.k);
  const rows = DATA.filter(match).sort((a,b) => order.indexOf(a.level) - order.indexOf(b.level));
  $('count').textContent = rows.length === DATA.length ? `Showing all ${rows.length}` : `Showing ${rows.length} of ${DATA.length}`;
  $('list').scrollTop = 0; $('list').innerHTML = rows.length ? rows.map(r => `<li class="item" style="--c:${colourOf(r.level)}"><span class="dot"></span><div>
    <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h3>
    <p>${esc(r.desc)}</p>
    <div class="meta"><span class="lv">${esc(r.level)}</span>${r.general ? '<span class="gen">General source</span>' : ''}<span>${esc(r.org)}</span><span>${esc(r.types.join(', '))}</span><span>${esc(r.fields.join(', '))}</span><span>For: ${esc(r.audience.join(', ').toLowerCase())}</span></div>
    <span class="when">${esc(r.when)}</span></div></li>`).join('') : '<li class="empty">Nothing matches. Try fewer filters or another word.</li>';
}
function renderDeadlines(){
  const today = new Date().toISOString().slice(0,10);
  const fmt = d => { const x = new Date(d+'T12:00:00'); return [x.getDate(), x.toLocaleString('en-GB',{month:'short'}), x.getFullYear()]; };
  $('dl').innerHTML = DEADLINES.map(([d,l,u]) => { const [dd,mm,yy] = fmt(d); return `<li class="${d < today ? 'past' : ''}"><span class="d">${dd} ${mm}<small>${yy}</small></span><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a></li>`; }).join('');
}
const line = $('line');
function drawLine(){
  const W = line.clientWidth, H = line.clientHeight, vert = W < 520;
  const counts = LEVELS.map(l => DATA.filter(r => r.level === l.k).length);
  const max = Math.max(...counts);
  const pts = LEVELS.map((l,i) => vert ? [28, 24 + i*(H-48)/(LEVELS.length-1)] : [40 + i*(W-80)/(LEVELS.length-1), 52]);
  let s = '';
  for (let i = 0; i < pts.length-1; i++) s += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="${LEVELS[i].c}" stroke-width="12" stroke-linecap="round"/>`;
  pts.forEach(([x,y],i) => {
    const r = vert ? 8 + 8*Math.sqrt(counts[i]/max) : 11 + 15*Math.sqrt(counts[i]/max), on = st.level === LEVELS[i].k, dim = st.level && !on;
    const lx = vert ? x + 30 : x, ly = vert ? y + 5 : y + 26 + 26, anc = vert ? 'start' : 'middle';
    s += `<g class="stn" tabindex="0" role="button" aria-pressed="${on}" data-k="${LEVELS[i].k}" opacity="${dim ? .35 : 1}">
      <circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="${on ? LEVELS[i].c : 'var(--bg)'}" stroke="${LEVELS[i].c}" stroke-width="6"/>
      <text x="${lx}" y="${ly}" text-anchor="${anc}" font-size="16" font-weight="600">${LEVELS[i].k}${vert ? `<tspan dx="8" font-size="14" font-weight="500" style="fill:var(--mute)">${counts[i]}</tspan>` : ''}</text>
      ${vert ? '' : `<text x="${lx}" y="${ly + 20}" text-anchor="middle" font-size="14" style="fill:var(--mute)">${counts[i]}</text>`}</g>`;
  });
  line.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="false">${s}</svg>`;
}
const ro = new ResizeObserver(drawLine); ro.observe(line);
line.addEventListener('click', e => { const g = e.target.closest('.stn'); if (!g) return; st.level = st.level === g.dataset.k ? null : g.dataset.k; drawLine(); renderList(); });
line.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.stn')){ e.preventDefault(); e.target.closest('.stn').dispatchEvent(new MouseEvent('click',{bubbles:true})); } });
$('chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const t = b.dataset.t; st.types.has(t) ? st.types.delete(t) : st.types.add(t); b.setAttribute('aria-pressed', st.types.has(t)); renderList(); });
$('q').addEventListener('input', e => { st.q = e.target.value.trim().toLowerCase(); renderList(); });
$('fld').addEventListener('change', e => { st.field = e.target.value; renderList(); });
$('aud').addEventListener('change', e => { st.aud = e.target.value; renderList(); });
$('org').addEventListener('change', e => { st.org = e.target.value; renderList(); });
$('cult').addEventListener('click', () => { st.culture = !st.culture; $('cult').setAttribute('aria-pressed', st.culture); renderList(); });
$('reset').addEventListener('click', () => { st.level = null; st.types.clear(); st.field = ''; st.aud = ''; st.org = ''; st.culture = false; $('cult').setAttribute('aria-pressed','false'); st.q = ''; $('org').value = ''; $('q').value = ''; $('fld').value = ''; $('aud').value = ''; ROOT.querySelectorAll('#la-chips .chip').forEach(c => c.setAttribute('aria-pressed','false')); drawLine(); renderList(); });
renderList(); renderDeadlines(); drawLine();
}

{
const f = document.getElementById('la-sg'), g = id => document.getElementById('la-sg-'+id);
f.addEventListener('submit', e => {
  e.preventDefault();
  const name = g('name').value.trim(), url = g('url').value.trim();
  if (!name || !url) { g('msg').textContent = 'Please add at least the name and a link.'; return; }
  const body = 'Resource: '+name+'\nLink: '+url+'\nLevel: '+g('level').value+'\nWhat it offers: '+g('what').value.trim()+'\nSuggested by: '+(g('from').value.trim() || '-');
  g('msg').textContent = 'Your email app should now open with the suggestion filled in. Press send there. If nothing opens, email it to lab@stpln.se.';
  window.location.href = 'mailto:lab@stpln.se?subject=' + encodeURIComponent('Resource atlas suggestion: '+name) + '&body=' + encodeURIComponent(body);
});
}
var up = document.getElementById('la-updated');
if (up && META && META.updated) { var x = new Date(META.updated + 'T12:00:00'); up.textContent = 'Links and deadlines last checked ' + x.getDate() + ' ' + x.toLocaleString('en-GB', {month: 'long'}) + ' ' + x.getFullYear() + '.'; }
}
}
function boot() {
  var root = document.getElementById('lab-atlas');
  if (root && !root.dataset.ready) init(root);
  return !!root;
}
// Squarespace can insert the block after this script runs (AJAX page loads), so try several times.
if (!boot()) {
  document.addEventListener('DOMContentLoaded', boot);
  var n = 0, t = setInterval(function () { if (boot() || ++n > 40) clearInterval(t); }, 250);
}
window.addEventListener('mercury:load', boot);
window.addEventListener('load', boot);
})();
