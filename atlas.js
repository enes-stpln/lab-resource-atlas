/* Lab Resource Atlas – loader (index design, live since 24 Dec 2026). Data lives in data/*.json; edit those, not this file, for content changes. */
(function () {
function init(root) {
root.dataset.ready = '1';
var BASE = root.getAttribute('data-src') || 'https://enes-stpln.github.io/lab-resource-atlas/';
if (!/\/$/.test(BASE)) BASE += '/';
root.innerHTML = `<div class="wrap">
  <div class="head">
    <div><h2 class="title">From Malmö to the world.</h2>
    <p class="lede">An index of funding, foundations, incubators, training, networks and spaces for creative people. Start at your doorstep and travel outwards.</p></div>
    <div class="facts num" id="la-facts"></div>
  </div>
  <svg class="wave" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7 Q 7.5 0 15 7 T 30 7 T 45 7 T 60 7 T 75 7 T 90 7 T 105 7 T 120 7 T 135 7 T 150 7 T 165 7 T 180 7 T 195 7 T 210 7 T 225 7 T 240 7 T 255 7 T 270 7 T 285 7 T 300 7 T 315 7 T 330 7 T 345 7 T 360 7 T 375 7 T 390 7 T 405 7 T 420 7 T 435 7 T 450 7 T 465 7 T 480 7 T 495 7 T 510 7 T 525 7 T 540 7 T 555 7 T 570 7 T 585 7 T 600 7 T 615 7 T 630 7 T 645 7 T 660 7 T 675 7 T 690 7 T 705 7 T 720 7 T 735 7 T 750 7 T 765 7 T 780 7 T 795 7 T 810 7 T 825 7 T 840 7 T 855 7 T 870 7 T 885 7 T 900 7 T 915 7 T 930 7 T 945 7 T 960 7 T 975 7 T 990 7 T 1005 7 T 1020 7 T 1035 7 T 1050 7 T 1065 7 T 1080 7 T 1095 7 T 1110 7 T 1125 7 T 1140 7 T 1155 7 T 1170 7 T 1185 7 T 1200 7" fill="none" stroke="#fedf36" stroke-width="3"/></svg>
  <div class="tools">
    <input type="search" id="la-q" placeholder="Search, e.g. residency, dans, games" aria-label="Search">
    <button class="fbtn" id="la-fbtn" type="button" aria-expanded="false" aria-controls="la-panel">Filters <span class="n" id="la-fn" hidden></span></button>
  </div>
  <div class="seg" id="la-seg" role="group" aria-label="Level"></div>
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
    <div class="idx">
  <div class="bar"><span id="la-count"></span><span class="sort" id="la-sort">Sort: <button type="button" data-s="level" aria-pressed="true">Level</button><button type="button" data-s="deadline" aria-pressed="false">Deadline</button><button type="button" data-s="az" aria-pressed="false">A–Z</button></span></div>
  <p style="margin-top:6px"><button class="reset" id="la-reset" type="button" hidden>Clear filters</button></p>
    <div id="la-index"></div>
    <button class="showmore" id="la-more" type="button" hidden></button></div>
    <aside class="opps" aria-labelledby="la-opps-h">
      <h2 id="la-opps-h">Current opportunities.</h2>
      <p class="in" id="la-opps-in" hidden></p>
      <p class="sub" id="la-checked">Known deadlines. Always check the funder's own page.</p>
      <ul class="dl" id="la-dl"></ul>
      <button class="seeall" id="la-seeall" type="button"></button>
    </aside>
  </div>
  <section class="suggest">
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
</div>
<div class="page" id="la-page" hidden role="dialog" aria-modal="true" aria-labelledby="la-p-title"></div>`;
function get(p) { return fetch(BASE + p + '?t=' + Math.floor(Date.now() / 60000)).then(function (r) { if (!r.ok) throw new Error(p); return r.json(); }); }
Promise.all([get('data/resources.json'), get('data/deadlines.json'), get('data/meta.json')]).then(function (res) {
  start(res[0], res[1], res[2]);
}).catch(function () {
  document.getElementById('la-index').innerHTML = '<p class="empty">The atlas could not load just now. Please refresh the page in a minute.</p>';
});
function start(DATA, DEADLINES, META) {
const LEVELS = [{k:'Malmö',c:'#fe9670'},{k:'Skåne',c:'#e9b400'},{k:'Sweden',c:'#1e2049'},{k:'Nordic',c:'#6c70c4'},{k:'EU',c:'#c8553d'},{k:'International',c:'#9a9bb3'}];
const PAGE = 40;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colourOf = k => (LEVELS.find(l => l.k === k) || LEVELS[5]).c;
const uniq = key => [...new Set(DATA.flatMap(r => r[key]))].sort((a,b) => a.localeCompare(b));
const TYPES = uniq('types'), FIELDS = uniq('fields'), AUD = uniq('audience'), ORGS = [...new Set(DATA.map(r => r.org))].sort();
const st = {level:null, types:new Set(), field:'', aud:'', org:'', q:'', culture:false, shown:PAGE, sort:'level'};
const ROOT = document.getElementById('lab-atlas');
const $ = id => document.getElementById('la-'+id);
const today = new Date(); today.setHours(0,0,0,0);
const iso = today.toISOString().slice(0,10);
const days = d => Math.round((new Date(d+'T00:00:00') - today) / 864e5);
const fmt = (d, o) => new Date(d+'T12:00:00').toLocaleDateString('en-GB', o || {day:'numeric', month:'short'});
const UPCOMING = DEADLINES.filter(d => d.date >= iso).sort((a,b) => a.date.localeCompare(b.date));

// Order resources and give each a stable slug and number for its own page.
const order = LEVELS.map(l => l.k);
DATA.sort((a,b) => order.indexOf(a.level) - order.indexOf(b.level));
const seen = {};
DATA.forEach((r,i) => {
  let s = r.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
  if (seen[s]) s += '-' + (++seen[s]); else seen[s] = 1;
  r.slug = s; r.no = i + 1;
});
// Next known deadline: from the deadlines list (same link) or a full date written in the "when" text.
const norm = u => String(u).replace(/^https?:\/\/(www\.)?/,'').replace(/[#?].*$/,'').replace(/\/$/,'');
const BYURL = {}; UPCOMING.forEach(d => { const k = norm(d.url); if (!BYURL[k]) BYURL[k] = d.date; });
const MON = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
DATA.forEach(r => {
  const c = []; if (BYURL[norm(r.url)]) c.push(BYURL[norm(r.url)]);
  (r.when.match(/\b\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* 20\d\d\b/g) || []).forEach(m => {
    const [d, mo, y] = m.split(' '); const s = `${y}-${String(MON[mo.slice(0,3).toLowerCase()]).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    if (s >= iso) c.push(s);
  });
  r.next = c.sort()[0] || null;
});

$('fld').innerHTML = '<option value="">All disciplines</option>' + FIELDS.filter(f => f !== 'All').map(f => `<option>${esc(f)}</option>`).join('');
$('aud').innerHTML = '<option value="">Anyone</option>' + AUD.map(f => `<option>${esc(f)}</option>`).join('');
$('org').innerHTML = '<option value="">Any type</option>' + ORGS.map(o => `<option>${esc(o)}</option>`).join('');
$('chips').innerHTML = TYPES.map(t => `<button class="chip" type="button" aria-pressed="false" data-t="${esc(t)}">${esc(t)}</button>`).join('');
$('facts').innerHTML = [[DATA.length,'resources'],[DATA.filter(r => r.types.includes('Funding')).length,'funding routes'],[UPCOMING.length,'deadlines']].map(([n,l]) => `<div><b>${n}</b>${l}</div>`).join('');
if (META && META.updated) $('checked').textContent = 'Known deadlines, checked ' + fmt(META.updated, {day:'numeric', month:'long'}) + '. Always confirm on the funder\'s page.';
const counts = LEVELS.map(l => DATA.filter(r => r.level === l.k).length);
function drawSeg(){ $('seg').innerHTML = `<button type="button" data-k="" aria-pressed="${!st.level}">All<span>${DATA.length}</span></button>` + LEVELS.map((l,i) => `<button type="button" data-k="${l.k}" aria-pressed="${st.level === l.k}">${l.k}<span>${counts[i]}</span></button>`).join(''); }

// Current opportunities: the navy panel. Next few deadlines, "See all" opens the rest.
let allDl = false;
function renderDl(){
  const few = window.matchMedia('(max-width:900px)').matches ? 3 : 6;
  const pool = st.level ? UPCOMING.filter(d => d.level === st.level) : UPCOMING;
  const list = allDl ? pool : pool.slice(0, few);
  $('opps-in').textContent = st.level ? 'In ' + st.level : '';
  $('opps-in').hidden = !st.level;
  if (!pool.length) {
    $('dl').innerHTML = `<li class="none">No known deadlines for ${esc(st.level)} right now. Many resources here are open all year, so check the list.</li>`;
    $('seeall').hidden = false; $('seeall').textContent = 'Show deadlines for all levels'; $('seeall').dataset.all = '1';
    return;
  }
  delete $('seeall').dataset.all;
  $('dl').innerHTML = list.map(d => `<li class="${days(d.date) <= 14 ? 'near' : ''}"><span class="d num">${fmt(d.date)}<small>${new Date(d.date+'T12:00:00').getFullYear()}</small></span><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.label)}</a></li>`).join('') || '<li>No known deadlines right now.</li>';
  $('seeall').hidden = pool.length <= few;
  $('seeall').textContent = allDl ? 'Show fewer' : `See all ${pool.length} deadlines`;
}
$('seeall').addEventListener('click', () => { if ($('seeall').dataset.all) { st.level = null; resetPage(); drawSeg(); renderIndex(); renderDl(); return; } allDl = !allDl; renderDl(); if (!allDl) $('opps-h').scrollIntoView({block:'nearest'}); });
window.matchMedia('(max-width:900px)').addEventListener('change', renderDl);
renderDl();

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
const fieldsOf = r => r.fields.includes('All') ? 'All disciplines' : r.fields.join(', ');
const whenOf = r => r.next ? `<span class="dl num${days(r.next) <= 30 ? ' soon' : ''}">Closes ${fmt(r.next)}</span>` : `<span class="dl">${esc(r.when)}</span>`;
const row = r => `<button class="row-r" type="button" data-s="${r.slug}"><span class="no num">${String(r.no).padStart(3,'0')}</span><span><span class="nm">${esc(r.name)}</span><span class="ln">${esc(r.desc)}</span></span><span class="ty">${esc(r.types.join(', '))}</span>${whenOf(r)}</button>`;
const thead = `<div class="thead"><span>No.</span><span>Resource</span><span>Type</span><span>When</span></div>`;
function renderIndex(){
  let rows = DATA.filter(match);
  if (st.sort === 'deadline') rows = rows.slice().sort((a,b) => (a.next || '9999').localeCompare(b.next || '9999') || a.no - b.no);
  if (st.sort === 'az') rows = rows.slice().sort((a,b) => a.name.localeCompare(b.name, 'sv'));
  const n = active();
  $('count').textContent = rows.length === DATA.length ? `${rows.length} resources` : `${rows.length} of ${DATA.length} resources`;
  $('reset').hidden = !(n || st.level || st.q);
  $('fn').hidden = !n; $('fn').textContent = n; $('fbtn').classList.toggle('on', !!n);
  const vis = rows.slice(0, st.shown);
  if (!rows.length) $('index').innerHTML = '<p class="empty">Nothing matches. Try fewer filters or another word.</p>';
  else if (st.sort === 'level') $('index').innerHTML = LEVELS.map(l => { const g = vis.filter(r => r.level === l.k); return g.length ? `<section class="group" style="--c:${l.c}"><h2><span class="d"></span>${l.k}<span class="c">${rows.filter(r => r.level === l.k).length}</span></h2>${thead}${g.map(row).join('')}</section>` : ''; }).join('');
  else $('index').innerHTML = `<section class="group"><h2>${st.sort === 'az' ? 'A–Z' : 'By next deadline'}</h2>${thead}${vis.map(row).join('')}</section>`;
  const left = rows.length - st.shown;
  $('more').hidden = left <= 0; $('more').textContent = `Show ${Math.min(PAGE, left)} more`;
  current = rows;
}
let current = DATA, lastFocus = null;

// Resource page, one per entry, with its own link (#r/slug).
function openPage(slug){
  const r = DATA.find(x => x.slug === slug); if (!r) return closePage(true);
  const list = current.includes(r) ? current : DATA, i = list.indexOf(r);
  const prev = list[i-1], next = list[i+1];
  const rel = DATA.filter(x => x !== r && x.level === r.level && x.types.some(t => r.types.includes(t))).slice(0, 4);
  const p = $('page');
  p.innerHTML = `<div class="in" style="--c:${colourOf(r.level)}">
    <nav><button type="button" data-a="close">&larr; Back to the index</button><span class="pn">${prev ? `<button type="button" data-go="${prev.slug}" aria-label="Previous resource">&larr; Prev</button>` : ''}${next ? `<button type="button" data-go="${next.slug}" aria-label="Next resource">Next &rarr;</button>` : ''}</span></nav>
    <p class="lvl"><i></i>${esc(r.level)} · No. ${String(r.no).padStart(3,'0')}</p>
    <h1 id="la-p-title">${esc(r.name)}</h1>
    <p class="pdesc">${esc(r.desc)}</p>
    <a class="go" href="${esc(r.url)}" target="_blank" rel="noopener">Visit their website &rarr;</a>
    <svg class="wave" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7 Q 7.5 0 15 7 T 30 7 T 45 7 T 60 7 T 75 7 T 90 7 T 105 7 T 120 7 T 135 7 T 150 7 T 165 7 T 180 7 T 195 7 T 210 7 T 225 7 T 240 7 T 255 7 T 270 7 T 285 7 T 300 7 T 315 7 T 330 7 T 345 7 T 360 7 T 375 7 T 390 7 T 405 7 T 420 7 T 435 7 T 450 7 T 465 7 T 480 7 T 495 7 T 510 7 T 525 7 T 540 7 T 555 7 T 570 7 T 585 7 T 600 7 T 615 7 T 630 7 T 645 7 T 660 7 T 675 7 T 690 7 T 705 7 T 720 7 T 735 7 T 750 7 T 765 7 T 780 7 T 795 7 T 810 7 T 825 7 T 840 7 T 855 7 T 870 7 T 885 7 T 900 7 T 915 7 T 930 7 T 945 7 T 960 7 T 975 7 T 990 7 T 1005 7 T 1020 7 T 1035 7 T 1050 7 T 1065 7 T 1080 7 T 1095 7 T 1110 7 T 1125 7 T 1140 7 T 1155 7 T 1170 7 T 1185 7 T 1200 7" fill="none" stroke="#fedf36" stroke-width="3"/></svg>
    <dl>
      <dt>When</dt><dd>${r.next ? `<span class="${days(r.next) <= 30 ? 'soon' : ''}">Next deadline ${fmt(r.next, {day:'numeric', month:'long', year:'numeric'})}</span><br>` : ''}${esc(r.when)}</dd>
      <dt>Type</dt><dd>${esc(r.types.join(', '))}</dd>
      <dt>Disciplines</dt><dd>${esc(fieldsOf(r))}</dd>
      <dt>For</dt><dd>${esc(r.audience.join(', '))}</dd>
      <dt>Organisation</dt><dd>${esc(r.org)}${r.general ? '<br><span class="soon">Not culture-specific; look for its culture strand.</span>' : ''}</dd>
    </dl>
    ${rel.length ? `<div class="rel"><h2>Also in ${esc(r.level)}</h2>${rel.map(x => `<button type="button" data-go="${x.slug}">${esc(x.name)}</button>`).join('')}</div>` : ''}
  </div>`;
  if (p.hidden) lastFocus = document.activeElement;
  p.hidden = false; p.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
  p.querySelector('nav button').focus({preventScroll:true});
}
function closePage(fromHash){
  const p = $('page'); if (p.hidden) return;
  p.hidden = true; document.documentElement.style.overflow = '';
  if (!fromHash && /^#r\//.test(location.hash)) history.pushState(null, '', location.pathname + location.search);
  if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
}
const go = slug => { if (location.hash !== '#r/' + slug) location.hash = 'r/' + slug; else openPage(slug); };
function route(){ const m = location.hash.match(/^#r\/(.+)$/); if (m) openPage(decodeURIComponent(m[1])); else closePage(true); }
window.addEventListener('hashchange', route);
$('page').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a === 'close') closePage(); else if (b.dataset.go) go(b.dataset.go); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('page').hidden) closePage(); });
$('index').addEventListener('click', e => { const b = e.target.closest('.row-r'); if (b) go(b.dataset.s); });

const resetPage = () => { st.shown = PAGE; };
$('seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.k || null; allDl = false; resetPage(); drawSeg(); renderIndex(); renderDl(); });
$('chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const t = b.dataset.t; st.types.has(t) ? st.types.delete(t) : st.types.add(t); b.setAttribute('aria-pressed', st.types.has(t)); resetPage(); renderIndex(); });
$('sort').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.sort = b.dataset.s; $('sort').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); resetPage(); renderIndex(); });
$('fbtn').addEventListener('click', () => { const open = $('panel').hidden; $('panel').hidden = !open; $('fbtn').setAttribute('aria-expanded', open); });
$('more').addEventListener('click', () => { st.shown += PAGE; renderIndex(); });
let qt; $('q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); resetPage(); renderIndex(); }, 120); });
$('fld').addEventListener('change', e => { st.field = e.target.value; resetPage(); renderIndex(); });
$('aud').addEventListener('change', e => { st.aud = e.target.value; resetPage(); renderIndex(); });
$('org').addEventListener('change', e => { st.org = e.target.value; resetPage(); renderIndex(); });
$('cult').addEventListener('click', () => { st.culture = !st.culture; $('cult').setAttribute('aria-pressed', st.culture); resetPage(); renderIndex(); });
$('reset').addEventListener('click', () => { Object.assign(st, {level:null, field:'', aud:'', org:'', q:'', culture:false, shown:PAGE}); st.types.clear(); ['org','q','fld','aud'].forEach(k => $(k).value = ''); $('cult').setAttribute('aria-pressed','false'); ROOT.querySelectorAll('#la-chips .chip').forEach(c => c.setAttribute('aria-pressed','false')); drawSeg(); renderIndex(); renderDl(); });
$('sg-open').addEventListener('click', () => { $('sg').hidden = false; $('sg-open').hidden = true; $('sg-name').focus(); });
$('sg').addEventListener('submit', e => {
  e.preventDefault();
  const g = id => $('sg-'+id), name = g('name').value.trim(), url = g('url').value.trim();
  if (!name || !url) { g('msg').textContent = 'Please add at least the name and a link.'; return; }
  const body = 'Resource: '+name+'\nLink: '+url+'\nLevel: '+g('level').value+'\nWhat it offers: '+g('what').value.trim()+'\nSuggested by: '+(g('from').value.trim() || '-');
  g('msg').textContent = 'Your email app should now open with the suggestion filled in. Press send there. If nothing opens, email it to lab@stpln.se.';
  window.location.href = 'mailto:lab@stpln.se?subject=' + encodeURIComponent('Resource atlas suggestion: '+name) + '&body=' + encodeURIComponent(body);
});
drawSeg(); renderIndex(); route();
}
}
function boot() { var root = document.getElementById('lab-atlas'); if (root && !root.dataset.ready) init(root); return !!root; }
if (!boot()) { document.addEventListener('DOMContentLoaded', boot); var n = 0, t = setInterval(function () { if (boot() || ++n > 40) clearInterval(t); }, 250); }
window.addEventListener('mercury:load', boot);
window.addEventListener('load', boot);
})();
