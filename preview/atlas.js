/* Lab Resource Atlas v2 (lighter design) – PREVIEW. The live site still uses ../atlas.js. Data: data/*.json. */
(function () {
function init(root) {
root.dataset.ready = '1';
var BASE = root.getAttribute('data-src') || 'https://enes-stpln.github.io/lab-resource-atlas/';
if (!/\/$/.test(BASE)) BASE += '/';
root.innerHTML = `<div class="wrap">
  <h2 class="title">From Malmö to the world.</h2>
  <p class="lede">Funding, foundations, incubators, training, networks and spaces for creative people. Start at your doorstep and travel outwards.</p>
  <p class="facts" id="la-facts"></p>
  <svg class="wave" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7 Q 7.5 0 15 7 T 30 7 T 45 7 T 60 7 T 75 7 T 90 7 T 105 7 T 120 7 T 135 7 T 150 7 T 165 7 T 180 7 T 195 7 T 210 7 T 225 7 T 240 7 T 255 7 T 270 7 T 285 7 T 300 7 T 315 7 T 330 7 T 345 7 T 360 7 T 375 7 T 390 7 T 405 7 T 420 7 T 435 7 T 450 7 T 465 7 T 480 7 T 495 7 T 510 7 T 525 7 T 540 7 T 555 7 T 570 7 T 585 7 T 600 7 T 615 7 T 630 7 T 645 7 T 660 7 T 675 7 T 690 7 T 705 7 T 720 7 T 735 7 T 750 7 T 765 7 T 780 7 T 795 7 T 810 7 T 825 7 T 840 7 T 855 7 T 870 7 T 885 7 T 900 7 T 915 7 T 930 7 T 945 7 T 960 7 T 975 7 T 990 7 T 1005 7 T 1020 7 T 1035 7 T 1050 7 T 1065 7 T 1080 7 T 1095 7 T 1110 7 T 1125 7 T 1140 7 T 1155 7 T 1170 7 T 1185 7 T 1200 7" fill="none" stroke="#fedf36" stroke-width="3"/></svg>
  <div class="line" id="la-line" role="group" aria-label="Filter by level"></div>
  <div class="levels" id="la-levels" role="group" aria-label="Filter by level"></div>
  <div class="tools">
    <input type="search" id="la-q" placeholder="Search, e.g. residency, dans, games" aria-label="Search">
    <button class="fbtn" id="la-fbtn" type="button" aria-expanded="false" aria-controls="la-panel">Filters <span class="n" id="la-fn" hidden></span></button>
  </div>
  <div class="quick" id="la-quick" aria-label="Popular types"></div>
  <div class="panel" id="la-panel" hidden>
    <div class="row">
      <div><div class="lab">Discipline</div><select id="la-fld"></select></div>
      <div><div class="lab">Who it is for</div><select id="la-aud"></select></div>
      <div><div class="lab">Organisation</div><select id="la-org"></select></div>
    </div>
    <div><div class="lab">Type of resource</div><div class="chips" id="la-chips"></div></div>
    <div><button class="chip" id="la-cult" type="button" aria-pressed="false">Culture-specific only</button></div>
  </div>
  <div class="main">
    <div>
      <div class="bar"><span id="la-count"></span><button class="reset" id="la-reset" type="button" hidden>Clear filters</button></div>
      <ul class="list" id="la-list"></ul>
      <button class="showmore" id="la-more" type="button" hidden></button>
    </div>
    <aside>
      <h2>Current opportunities.</h2>
      <p class="note">Next deadlines. Always check the funder's own page.</p>
      <ul class="dl" id="la-dl"></ul>
      <button class="seeall" id="la-seeall" type="button"></button>
    </aside>
  </div>
  <section class="suggest" id="la-suggest">
    <div><h2>Know something we've missed?</h2><p>Suggest a fund, foundation, incubator, network or space.</p></div>
    <button class="sg-btn" id="la-sg-open" type="button" aria-expanded="false" aria-controls="la-sg">Suggest a resource</button>
    <form id="la-sg" class="sg-form" novalidate hidden>
      <div><label for="la-sg-name">Name of the resource *</label><input id="la-sg-name" type="text" required autocomplete="off"></div>
      <div><label for="la-sg-url">Link *</label><input id="la-sg-url" type="url" required placeholder="https://"></div>
      <div><label for="la-sg-level">Where is it?</label><select id="la-sg-level"><option>Malmö</option><option>Skåne</option><option>Sweden</option><option>Nordic</option><option>EU</option><option>International</option></select></div>
      <div><label for="la-sg-from">Your name (optional)</label><input id="la-sg-from" type="text" autocomplete="name"></div>
      <div class="full"><label for="la-sg-what">What does it offer, and who is it for?</label><textarea id="la-sg-what" rows="3"></textarea></div>
      <div class="full"><button type="submit" class="sg-btn">Send suggestion &rarr;</button> <p class="sg-msg" id="la-sg-msg" role="status">Your email app opens with the suggestion ready to send to lab@stpln.se.</p></div>
    </form>
  </section>
  <p class="foot">Put together by the Lab at STPLN for creative practitioners in Malmö and beyond. Found a broken link? Email lab@stpln.se.</p>
</div>`;
function get(p) { return fetch(BASE + p + '?t=' + Math.floor(Date.now() / 60000)).then(function (r) { if (!r.ok) throw new Error(p); return r.json(); }); }
Promise.all([get('data/resources.json'), get('data/deadlines.json'), get('data/meta.json')]).then(function (res) {
  start(res[0], res[1], res[2]);
}).catch(function () {
  document.getElementById('la-list').innerHTML = '<li class="empty">The atlas could not load just now. Please refresh the page in a minute.</li>';
});
function start(DATA, DEADLINES, META) {
const LEVELS = [{k:'Malmö',c:'var(--malmo)'},{k:'Skåne',c:'var(--skane)'},{k:'Sweden',c:'var(--sweden)'},{k:'Nordic',c:'var(--nordic)'},{k:'EU',c:'var(--eu)'},{k:'International',c:'var(--intl)'}];
const QUICK = ['Funding','Residencies & mobility','Training & workshops','Incubators & accelerators','Spaces & workshops'];
const PAGE = 20, DL_SHOW = 5;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colourOf = k => (LEVELS.find(l => l.k === k) || LEVELS[5]).c;
const uniq = key => [...new Set(DATA.flatMap(r => r[key]))].sort((a,b) => a.localeCompare(b));
const TYPES = uniq('types'), FIELDS = uniq('fields'), AUD = uniq('audience'), ORGS = [...new Set(DATA.map(r => r.org))].sort();
const st = {level:null, types:new Set(), field:'', aud:'', org:'', q:'', culture:false, shown:PAGE, allDl:false};
const ROOT = document.getElementById('lab-atlas');
const $ = id => document.getElementById('la-'+id);
const today = new Date(); today.setHours(0,0,0,0);
const iso = today.toISOString().slice(0,10);
const days = d => Math.round((new Date(d+'T00:00:00') - today) / 864e5);
const short = d => { const x = new Date(d+'T12:00:00'); return x.getDate()+' '+x.toLocaleString('en-GB',{month:'short'}); };
const UPCOMING = DEADLINES.filter(d => d.date >= iso).sort((a,b) => a.date.localeCompare(b.date));
// Nearest upcoming deadline per resource link, so a card can say "Closes 14 Jan".
const norm = u => String(u).replace(/^https?:\/\/(www\.)?/,'').replace(/[#?].*$/,'').replace(/\/$/,'');
const NEXT = {}; UPCOMING.forEach(d => { const k = norm(d.url); if (!NEXT[k]) NEXT[k] = d.date; });

$('fld').innerHTML = '<option value="">All disciplines</option>' + FIELDS.filter(f => f !== 'All').map(f => `<option>${esc(f)}</option>`).join('');
$('aud').innerHTML = '<option value="">Anyone</option>' + AUD.map(f => `<option>${esc(f)}</option>`).join('');
$('org').innerHTML = '<option value="">Any type</option>' + ORGS.map(o => `<option>${esc(o)}</option>`).join('');
const chip = t => `<button class="chip" type="button" aria-pressed="false" data-t="${esc(t)}">${esc(t)}</button>`;
$('chips').innerHTML = TYPES.map(chip).join('');
$('quick').innerHTML = QUICK.filter(t => TYPES.includes(t)).map(chip).join('');
$('facts').textContent = `${DATA.length} resources · ${DATA.filter(r => r.types.includes('Funding')).length} funding routes · ${DATA.filter(r => r.types.includes('Incubators & accelerators')).length} incubators`;
if (META && META.updated) { const x = new Date(META.updated+'T12:00:00'); $('facts').textContent += ` · checked ${x.getDate()} ${x.toLocaleString('en-GB',{month:'long'})} ${x.getFullYear()}`; }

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
const active = () => st.types.size + (st.field?1:0) + (st.aud?1:0) + (st.org?1:0) + (st.culture?1:0);
function syncChips(){ ROOT.querySelectorAll('.chip[data-t]').forEach(c => c.setAttribute('aria-pressed', st.types.has(c.dataset.t))); }
function card(r){
  const nd = NEXT[norm(r.url)], soon = nd && days(nd) <= 30;
  const when = nd ? `<span class="${soon ? 'soon' : ''}">Closes ${short(nd)}</span>` : `<span>${esc(r.when)}</span>`;
  return `<li class="item" style="--c:${colourOf(r.level)}"><span class="dot" aria-hidden="true"></span><div>
    <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h3>
    <p class="desc">${esc(r.desc)}</p>
    <div class="sub"><span class="lv">${esc(r.level)}</span>${when}${r.general ? '<span class="gen">Not culture-specific</span>' : ''}<button class="more" type="button" aria-expanded="false">More</button></div>
    <div class="detail"><span><b>Type:</b> ${esc(r.types.join(', '))}</span><span><b>Disciplines:</b> ${esc(r.fields.join(', '))}</span><span><b>For:</b> ${esc(r.audience.join(', '))}</span><span><b>Organisation:</b> ${esc(r.org)}</span>${nd ? `<span><b>When:</b> ${esc(r.when)}</span>` : ''}</div>
  </div></li>`;
}
function renderList(){
  const order = LEVELS.map(l => l.k);
  const rows = DATA.filter(match).sort((a,b) => order.indexOf(a.level) - order.indexOf(b.level));
  const n = active();
  $('count').textContent = rows.length === DATA.length ? `${rows.length} resources` : `${rows.length} of ${DATA.length} resources`;
  $('reset').hidden = !(n || st.level || st.q);
  $('fn').hidden = !n; $('fn').textContent = n; $('fbtn').classList.toggle('on', !!n);
  $('list').innerHTML = rows.length ? rows.slice(0, st.shown).map(card).join('') : '<li class="empty">Nothing matches. Try fewer filters or another word.</li>';
  const left = rows.length - st.shown;
  $('more').hidden = left <= 0; $('more').textContent = `Show ${Math.min(PAGE, left)} more`;
}
function renderDeadlines(){
  const list = st.allDl ? UPCOMING : UPCOMING.slice(0, DL_SHOW);
  $('dl').innerHTML = list.map(d => { const x = new Date(d.date+'T12:00:00'); return `<li class="${days(d.date) <= 30 ? 'near' : ''}"><span class="dd">${short(d.date)}<small>${x.getFullYear()}</small></span><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.label)}</a></li>`; }).join('') || '<li>No known deadlines right now.</li>';
  $('seeall').hidden = UPCOMING.length <= DL_SHOW;
  $('seeall').textContent = st.allDl ? 'Show fewer' : `See all ${UPCOMING.length} deadlines`;
}
const counts = LEVELS.map(l => DATA.filter(r => r.level === l.k).length);
const line = $('line');
function drawLine(){
  const W = line.clientWidth; if (!W) return;
  const pad = 56, y = 22;
  const pts = LEVELS.map((l,i) => pad + i*(W-2*pad)/(LEVELS.length-1));
  let s = `<line x1="${pts[0]}" y1="${y}" x2="${pts[5]}" y2="${y}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;
  pts.forEach((x,i) => {
    const on = st.level === LEVELS[i].k, dim = st.level && !on;
    s += `<g class="stn" tabindex="0" role="button" aria-pressed="${on}" aria-label="${LEVELS[i].k}, ${counts[i]} resources" data-k="${LEVELS[i].k}" opacity="${dim ? .45 : 1}">
      <rect x="${x-50}" y="0" width="100" height="84" fill="transparent"/>
      <circle cx="${x}" cy="${y}" r="${on ? 12 : 9}" fill="${on ? 'var(--coral)' : 'var(--bg)'}" stroke="${on ? 'var(--coral)' : 'var(--ink)'}" stroke-width="4"/>
      <text x="${x}" y="${y+34}" text-anchor="middle" font-size="15" font-weight="600">${LEVELS[i].k}</text>
      <text x="${x}" y="${y+52}" text-anchor="middle" font-size="13" style="fill:var(--mute)">${counts[i]}</text></g>`;
  });
  line.innerHTML = `<svg viewBox="0 0 ${W} 84">${s}</svg>`;
}
function drawLevels(){
  $('levels').innerHTML = LEVELS.map((l,i) => `<button class="chip" type="button" style="--c:${l.c}" aria-pressed="${st.level === l.k}" data-k="${l.k}"><span class="d"></span>${l.k} <span style="opacity:.6">${counts[i]}</span></button>`).join('');
}
function setLevel(k){ st.level = st.level === k ? null : k; st.shown = PAGE; drawLine(); drawLevels(); renderList(); }
new ResizeObserver(drawLine).observe(line);
line.addEventListener('click', e => { const g = e.target.closest('.stn'); if (g) setLevel(g.dataset.k); });
line.addEventListener('keydown', e => { const g = e.target.closest('.stn'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setLevel(g.dataset.k); } });
$('levels').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) setLevel(b.dataset.k); });
ROOT.addEventListener('click', e => {
  const b = e.target.closest('.chip[data-t]'); if (!b) return;
  const t = b.dataset.t; st.types.has(t) ? st.types.delete(t) : st.types.add(t); st.shown = PAGE; syncChips(); renderList();
});
$('fbtn').addEventListener('click', () => { const open = $('panel').hidden; $('panel').hidden = !open; $('fbtn').setAttribute('aria-expanded', open); });
$('list').addEventListener('click', e => { const b = e.target.closest('.more'); if (!b) return; const li = b.closest('.item'); const o = li.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Less' : 'More'; });
$('more').addEventListener('click', () => { st.shown += PAGE; renderList(); });
$('seeall').addEventListener('click', () => { st.allDl = !st.allDl; renderDeadlines(); });
let qt; $('q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); st.shown = PAGE; renderList(); }, 120); });
$('fld').addEventListener('change', e => { st.field = e.target.value; st.shown = PAGE; renderList(); });
$('aud').addEventListener('change', e => { st.aud = e.target.value; st.shown = PAGE; renderList(); });
$('org').addEventListener('change', e => { st.org = e.target.value; st.shown = PAGE; renderList(); });
$('cult').addEventListener('click', () => { st.culture = !st.culture; $('cult').setAttribute('aria-pressed', st.culture); st.shown = PAGE; renderList(); });
$('reset').addEventListener('click', () => { Object.assign(st, {level:null, field:'', aud:'', org:'', q:'', culture:false, shown:PAGE}); st.types.clear(); ['org','q','fld','aud'].forEach(k => $(k).value = ''); $('cult').setAttribute('aria-pressed','false'); syncChips(); drawLine(); drawLevels(); renderList(); });
$('sg-open').addEventListener('click', () => { const f = $('sg'), open = f.hidden; f.hidden = !open; $('sg-open').hidden = open; $('sg-open').setAttribute('aria-expanded', open); if (open) $('sg-name').focus(); });
$('sg').addEventListener('submit', e => {
  e.preventDefault();
  const g = id => $('sg-'+id), name = g('name').value.trim(), url = g('url').value.trim();
  if (!name || !url) { g('msg').textContent = 'Please add at least the name and a link.'; return; }
  const body = 'Resource: '+name+'\nLink: '+url+'\nLevel: '+g('level').value+'\nWhat it offers: '+g('what').value.trim()+'\nSuggested by: '+(g('from').value.trim() || '-');
  g('msg').textContent = 'Your email app should now open with the suggestion filled in. Press send there. If nothing opens, email it to lab@stpln.se.';
  window.location.href = 'mailto:lab@stpln.se?subject=' + encodeURIComponent('Resource atlas suggestion: '+name) + '&body=' + encodeURIComponent(body);
});
drawLevels(); renderList(); renderDeadlines(); drawLine();
}
}
function boot() { var root = document.getElementById('lab-atlas'); if (root && !root.dataset.ready) init(root); return !!root; }
if (!boot()) { document.addEventListener('DOMContentLoaded', boot); var n = 0, t = setInterval(function () { if (boot() || ++n > 40) clearInterval(t); }, 250); }
window.addEventListener('mercury:load', boot);
window.addEventListener('load', boot);
})();
