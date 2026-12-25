{
/* Contact details used by the form and project pages. The same details are also written in index.html. */
const CONTACT = { email: 'avoradesigning@gmail.com', whatsapp: '201011592035' };
const wa = t => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t)}`;

const $ = i => document.getElementById(i), all = q => [...document.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* fetch a picture only when it is about to be seen */
const soon = (root, rootMargin) => { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; io.unobserve(t); if (t.dataset.set) t.srcset = t.dataset.set; t.src = t.dataset.src; }), { root, rootMargin }); return io; };
const held = html => html.replace(' srcset=', ' data-set=').replace(' src=', ' data-src=');

/* one picture, in the size the screen needs */
const image = (n, sizes, alt, x = '') => { const d = n.endsWith('*'), f = n.replace('*', ''), [w, h] = IMG[f], p = 'assets/img/' + f;
  return `<img ${w > 1150 ? `srcset="${p}-m.webp 900w, ${p}.webp ${w}w" sizes="${sizes}"` : ''} src="${p}.webp" width="${w}" height="${h}" alt="${alt}" class="${d ? 'draw' : ''}" ${x}>`; };

/* Projects. First image is the cover; r is the cover's width divided by its height; '*' marks a drawing on white. */
const work = [
{ id:'burgundy-residence', t:'Burgundy residence', k:'Interiors', r:1.5, d:'One deep burgundy runs from the kitchen wall to the television wall and into the bedroom, so three rooms read as a single home. Low, soft seating keeps the view open, and brass rings and arcs carry the light. In the bedroom, a lit planted wall grows behind the bed.',
  f:[['Scope','Interior design'],['Spaces','Kitchen, living room, bedroom'],['Shown as','Visualisations']], g:['burgundy-kitchen','burgundy-living','burgundy-bedroom'] },
{ id:'walnut-bedroom', t:'Walnut bedroom', k:'Interiors', r:.8, d:'Timber panels frame a slab of veined marble, and the swirl of the wood ceiling floats inside a glowing recess. Pendant globes replace bedside lamps and leave the tables clear.',
  f:[['Scope','Interior design'],['Spaces','Main bedroom'],['Shown as','Visualisation']], g:['walnut-bedroom'] },
{ id:'games-lounge', t:'Games lounge', k:'Interiors', r:2.6, d:'A structural column in the middle of the plan became the heart of the room: wrapped in oak, ringed with planting and lit from below. Billiards, table tennis, a coffee bar and a sitting area each get their own corner around it.',
  f:[['Scope','Interior design'],['Spaces','Billiards, table tennis, coffee bar, lounge'],['Shown as','Visualisations']], g:['games-lounge','games-planter'] },
{ id:'oasis-of-harmony', t:'Oasis of Harmony', k:'Architecture Landscape', r:1.5, d:'A retreat where musicians can record, rehearse, perform and rest. The plan opens like a hand towards the water, with studios in the fingers and shared space in the palm. Tree-like columns hold up one rolling timber roof, and a central courtyard pulls air through the building.',
  f:[['Scope','Architecture, landscape'],['Place','Bahariya Oasis, Egypt'],['Design','Omar Ezzat El Shenawy'],['Stage','Concept design']], g:['oasis-birdeye','oasis-hall','oasis-amphitheatre','oasis-climate*','oasis-layout*','oasis-plan*','oasis-section*','oasis-elevation*'] },
{ id:'marble-washrooms', t:'Marble washrooms', k:'Interiors', r:.72, d:'White marble with gold veins meets near-black stone in bands that lead you from the door to the basins. Brass frames, vertical lights and a floating counter give a shared washroom the feel of a private one.',
  f:[['Scope','Interior design'],['Spaces','Shared washrooms'],['Shown as','Visualisations']], g:['marble-basins','marble-corner'] },
{ id:'twisting-towers', t:'Twisting towers', k:'Architecture', r:1, d:'Two towers turn as they rise. Each twist opens a planted terrace, so the green climbs the glass from street level to the crown.',
  f:[['Scope','Architecture'],['Use','High-rise towers'],['Shown as','Concept visualisation']], g:['towers'] },
{ id:'memora', t:'Memora', k:'Architecture', r:1.65, d:'What if a souvenir were a place? Memora turns the stepped shape of the pyramids into a mixed-use landmark beside the Grand Egyptian Museum. Shops, workshops and exhibitions fill the lower floors, homes sit in terraces above them, and a shaded courtyard draws cool air through the middle.',
  f:[['Scope','Architecture'],['Place','Giza, Egypt'],['Includes','Homes, shops, workshops, exhibition, restaurant, café'],['Design','Omar Ezzat El Shenawy'],['Stage','Concept design']], g:['memora-aerial','memora-room','memora-climate*','memora-layout*','memora-section*','memora-elevation*'] },
{ id:'garden-of-two-orders', t:'Garden of Two Orders', k:'Landscape', r:1.59, d:'A public park near the Citadel and the Sultan Hassan Mosque in Cairo. Visitors move step by step from a modern garden into one shaped by Islamic design: tall arches, a quiet courtyard, water, and trees named in the Qur’an. Every path, tile and plant is drawn, down to details at 1:20.',
  f:[['Scope','Landscape design'],['Place','Salah El-Din, Cairo'],['Includes','Planting, paving, lighting, water, play and seating areas'],['AVORA designer','Omar Ezzat El Shenawy'],['Stage','Concept design']], g:['garden-plan','garden-planting*','garden-paving*','garden-section*'] },
{ id:'festival-hotel', t:'Festival hotel', k:'Architecture', r:1.75, d:'A performance hall and a hotel share one triangular plot. Guest rooms wrap a garden with a pool, a café and a second event area, and bright vertical fins bring the energy of a festival to the street front.',
  f:[['Scope','Architecture'],['Includes','Hall, guest rooms, pool, gym, kids area'],['Levels','Ground and four floors'],['Stage','Concept drawings']], g:['festival-front','festival-elevation*','festival-plan*','festival-section*'] },
{ id:'restaurant-drawings', t:'Restaurant shop drawings', k:'Technical', r:1.35, d:'The full technical set for a restaurant: floor plans, lighting and ceiling plans, drainage, and close-up sheets for kitchens and washrooms. Everything the site team needs before the first pipe goes in.',
  f:[['Scope','Shop drawings, electrical and drainage'],['Set','16 sheets'],['Scales','1:200 down to 1:20'],['Year','2026']], g:['restaurant-ground*','restaurant-kitchen*','restaurant-washroom-electric*','restaurant-washroom-floor*','restaurant-washroom-section*'] },
{ id:'biohelix-facade', t:'BioHelix facade', k:'Technical', r:1.4, d:'What if a building could breathe? BioHelix is a wall of folding fans shaped by a hedgehog’s back. In summer they open wide to shade the glass and push hot air away. In winter they turn inward and let the low sun in.',
  f:[['Scope','Facade design, climate study'],['Place','Taba, Sinai'],['Design','Omar Ezzat El Shenawy'],['Stage','Concept design, 2025']], g:['biohelix-model','biohelix-front','biohelix-building','biohelix-paper','biohelix-study','biohelix-curve*','biohelix-elevation*'] },
{ id:'shaded-bench', t:'Shaded bench', k:'Technical', r:1.4, d:'Seat, column and canopy made from one repeated plywood rib. The open ring lets people face each other in the shade, and every part can be cut on a CNC router and assembled on site.',
  f:[['Scope','Parametric design, fabrication'],['Made of','225 ribs, 18 mm thick'],['AVORA designer','Omar Ezzat El Shenawy'],['Stage','Concept design']], g:['bench-front','bench-back','bench-top','bench-parts*'] }
];

$('wall').innerHTML = work.map((w, i) => `<button type="button" data-i="${i}" data-k="${w.k}" style="--r:${w.r}"><figure class="${w.g[0].endsWith('*') ? 'draw' : ''}">${image(w.g[0], `(max-width:700px) 75vw, ${Math.min(95, Math.round(w.r * 36))}vw`, '', 'loading="lazy"')}</figure><h3>${w.t}</h3><small>${w.f[0][1]}</small></button>`).join('');
all('#filter button').forEach(b => b.onclick = () => {
  all('#filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
  all('#wall button').forEach(x => x.hidden = b.value && !x.dataset.k.includes(b.value));
});

/* viewer, one address per project */
const v = $('view'), reel = $('reel'); let at = 0;
const nextPics = soon(reel, '0px 70%'), nextLeaves = soon(v, '250px 0px');
/* every sheet of the project, in groups; a sheet opens large and zooms */
const zoom = $('zoom'), box = $('zbox'), big = $('zimg'); let sheets = [], leaf = 0;
function book(w) {
  const groups = SHEETS[w.id] || []; sheets = groups.flatMap(g => g[1]); let k = 0;
  $('book').hidden = $('toall').hidden = !sheets.length; $('toall').textContent = `See all ${sheets.length} sheets`; $('bookn').textContent = `${sheets.length} sheets. Open one to read it up close.`;
  $('bookg').innerHTML = groups.map(([g, list]) => `<h4>${g}</h4><div class="leaves">${list.map(([t, f]) => `<button type="button" data-k="${k++}"><img data-src="assets/sheets/${f}-s.webp" alt=""><span>${t}</span></button>`).join('')}</div>`).join('');
}
const near = on => { // fit the sheet to the screen, or show it large and scroll around it
  const [, , w, h] = sheets[leaf], fit = Math.min(box.clientWidth / w, box.clientHeight / h, 1);
  big.style.width = Math.round(on ? Math.max(w * fit * 2.2, Math.min(w, 1700)) : w * fit) + 'px';
  zoom.classList.toggle('near', on); $('zin').setAttribute('aria-pressed', on); $('zin').textContent = on ? 'Zoom out' : 'Zoom in';
};
function turnTo(k) {
  leaf = (k + sheets.length) % sheets.length; const [t, f, w, h] = sheets[leaf];
  if (!zoom.open) zoom.showModal();
  big.removeAttribute('src'); big.width = w; big.height = h; big.style.backgroundImage = `url(assets/sheets/${f}-s.webp)`; big.src = `assets/sheets/${f}.webp`; big.alt = `${work[at].t}: ${t}`;
  $('zt').textContent = `${t} (${leaf + 1} of ${sheets.length})`; near(false); box.scrollTo(0, 0);
  big.onload = () => { const n = sheets[leaf + 1]; if (n) new Image().src = `assets/sheets/${n[1]}.webp`; }; // the next one is ready before it is asked for
}
$('toall').onclick = () => $('book').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
$('bookg').onclick = e => { const b = e.target.closest('button'); if (b) turnTo(+b.dataset.k); };
big.onclick = e => { const on = !zoom.classList.contains('near'), r = big.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  near(on); if (on) box.scrollTo(big.offsetWidth * x - box.clientWidth / 2, big.offsetHeight * y - box.clientHeight / 2); };
$('zin').onclick = () => { const on = !zoom.classList.contains('near'); near(on); if (on) box.scrollTo((big.offsetWidth - box.clientWidth) / 2, 0); };
$('zleft').onclick = () => turnTo(leaf - 1); $('zright').onclick = () => turnTo(leaf + 1); $('zshut').onclick = () => zoom.close();
zoom.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n && !zoom.classList.contains('near')) { e.preventDefault(); turnTo(leaf + n); } });
addEventListener('resize', () => { if (zoom.open) near(zoom.classList.contains('near')); });

function show(i) {
  at = (i + work.length) % work.length; const w = work[at];
  reel.innerHTML = w.g.map((n, k) => { const [a, b] = IMG[n.replace('*', '')], r = (a / b).toFixed(2);
    return image(n, `(max-width:700px) min(75vw, calc(36vh * ${r})), min(95vw, calc(72vh * ${r}))`, `${w.t}, ${n.endsWith('*') ? 'drawing' : 'view'} ${k + 1} of ${w.g.length}`, k ? '' : 'fetchpriority="high"'); }).map((h, k) => k ? held(h) : h).join('');
  const cover = $('wall').children[at].querySelector('img').currentSrc, first = reel.firstElementChild; // already loaded on the page, so it shows at once
  if (cover) { first.style.background = `#fff url("${cover}") center/contain no-repeat content-box`; first.onload = () => first.style.background = ''; }
  $('vt').textContent = w.t; $('vd').textContent = w.d; $('askp').href = wa(`Hello AVORA, I saw your project "${w.t}" and would like something similar.`);
  $('vf').innerHTML = w.f.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  $('next').textContent = work[(at + 1) % work.length].t; $('prev').textContent = work[(at + work.length - 1) % work.length].t;
  $('turn').hidden = w.g.length < 2; book(w);
  if (!v.open) v.showModal(); v.scrollTop = 0; reel.scrollLeft = 0;
  nextPics.disconnect(); nextLeaves.disconnect(); all('#reel [data-src]').forEach(e => nextPics.observe(e)); all('#bookg img').forEach(e => nextLeaves.observe(e));
}
const go = i => { history.replaceState(null, '', '#' + work[(i + work.length) % work.length].id); show(i); };
const route = () => { const i = work.findIndex(w => '#' + w.id === location.hash); if (i >= 0) show(i); else if (v.open) { zoom.close(); v.close(); } };
const slide = n => { const c = innerWidth / 2, mid = e => { const b = e.getBoundingClientRect(); return Math.abs(b.left + b.width / 2 - c); };
  const im = [...reel.children], now = im.reduce((b, e, k) => mid(e) < mid(im[b]) ? k : b, 0);
  im[Math.max(0, Math.min(im.length - 1, now + n))].scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); };
$('wall').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };
all('[data-open]').forEach(a => a.onclick = e => { e.preventDefault(); go(work.findIndex(w => w.id === a.dataset.open)); });
$('next').onclick = () => go(at + 1); $('prev').onclick = () => go(at - 1);
$('left').onclick = () => slide(-1); $('right').onclick = () => slide(1);
$('shut').onclick = () => v.close();
v.addEventListener('close', () => { if (location.hash === '#' + work[at].id) history.replaceState(null, '', location.pathname + location.search); });
v.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); slide(n); } });
addEventListener('hashchange', route); route();

/* Oasis of Harmony, sketch to finished view */
const steps = [
['Sketch','oasis-sketch','','It begins as a mood: a rolling roof on tree-like columns, half hidden in planting.'],
['Form','oasis-form','','A disc becomes a hand. The fingers reach for the water, the ground opens up, and one roof covers it all.'],
['Climate','oasis-climate','','Sun, wind and shade are tested early. A central courtyard draws air through, and planting blocks the direct sun.'],
['Section','oasis-section','','The floor steps down with the land while the roof keeps moving above it.'],
['Space','oasis-amphitheatre','full','Evening at the open-air stage, with the roof rolling away behind the audience.']];
$('frame').innerHTML = steps.map(s => image(s[1], '(max-width:700px) 75vw, 100vw', s[3], 'loading="lazy"').replace('class=""', `class="${s[2]}"`)).join('');
$('steps').innerHTML = steps.map(s => `<button type="button">${s[0]}</button>`).join('');
const step = i => { all('#frame img').forEach((e, k) => { e.classList.toggle('now', k === i); e.ariaHidden = k !== i; }); all('#steps button').forEach((e, k) => e.setAttribute('aria-pressed', k === i)); $('stepsay').textContent = steps[i][3]; };
all('#steps button').forEach((b, i) => b.onclick = () => step(i)); step(2);

/* services, each with its own piece of work */
const serv = [
['Architecture design','Concept, plans and elevations, shaped around your site and the sun.','oasis-birdeye'],
['Interior design','Layout, materials, lighting and furniture, down to the door handles.','burgundy-bedroom'],
['MEP engineering coordination','Electricity, plumbing and air conditioning, coordinated before site work starts.','restaurant-washroom-electric*'],
['Landscape design','Shade, planting and water that suit the local climate.','oasis-amphitheatre'],
['Construction and execution','Building and site supervision that follow the approved drawings.','restaurant-washroom-section*'],
['BIM and technical modeling','One 3D model that shows clashes before they cost you money.','bench-back']];
$('pic').innerHTML = serv.map(s => image(s[2], '(max-width:820px) 75vw, 45vw', s[0], 'loading="lazy"')).join('');
$('rows').innerHTML = serv.map((s, i) => `<div><h3><button type="button" aria-expanded="false">${s[0]}</button></h3><p hidden>${s[1]}</p></div>`).join('');
const serve = i => { all('#rows>div').forEach((e, k) => { e.querySelector('button').setAttribute('aria-expanded', k === i); e.lastElementChild.hidden = k !== i; }); all('#pic img').forEach((e, k) => { e.classList.toggle('now', k === i); e.ariaHidden = k !== i; }); };
all('#rows button').forEach((b, i) => b.onclick = () => serve(i)); serve(1);

/* lamp over the drawing */
const sheet = $('sheet');
sheet.addEventListener('pointermove', e => { const b = sheet.getBoundingClientRect(); sheet.style.setProperty('--x', e.clientX - b.left + 'px'); sheet.style.setProperty('--y', e.clientY - b.top + 'px'); });
sheet.addEventListener('pointerdown', e => sheet.dispatchEvent(new PointerEvent('pointermove', e)));

/* lights in the villa */
const spots = [
['Architecture design',866,438,'The long roofs shade the glass by day and frame the light at night.',[.35,.35,.5,0,1,0]],
['Interior design',790,524,'Warm surfaces, soft light and a view from every seat.',[1,.12,.8,0,0,0]],
['MEP engineering coordination',880,628,'Lighting, power and air are planned before the walls go up.',[.4,.4,.6,0,0,1]],
['Landscape design',850,742,'Water and planting carry the light out into the garden.',[.5,.5,.35,1,0,0]]];
$('spots').innerHTML = spots.map(s => `<button class="spot" type="button" aria-pressed="false" aria-label="${s[0]}" style="left:calc(50% + ${s[1] - 720}*var(--u) - var(--off));bottom:calc(${860 - s[2]}*var(--u))"><i></i></button>`).join('');
let lit = -1;
all('.spot').forEach((b, i) => b.onclick = () => { lit = lit === i ? -1 : i; const s = spots[lit];
  all('.spot').forEach((x, k) => x.setAttribute('aria-pressed', k === lit));
  ['upper','lower','glow','garden','outline','wires'].forEach((n, k) => all(`[data-o=${n}]`).forEach(e => e.style.opacity = (s ? s[4] : [1,1,1,0,0,0])[k]));
  $('house').classList.toggle('wired', lit === 2); $('tellt').textContent = s ? s[0] : 'Tap a light, or scroll to step inside'; $('tellp').textContent = s ? s[3] : 'Each light shows a part of the project we take care of.'; });

/* scroll through the living room window: the drawing becomes the room */
const house = $('house'), stage = house.firstElementChild, villa = stage.querySelector('.villa'), room = $('room'), bar = $('bar');
const mix = (a, b, t) => a + (b - a) * t, cap = x => Math.max(0, Math.min(1, x));
const pan = room.firstElementChild, photo = room.querySelector('img'), inside = $('inside'), front = [$('hello'), $('spots'), $('tell')];
let W, H, far, pos = -1, last = 0, due = 0;
const measure = () => { W = stage.clientWidth; H = stage.clientHeight; far = house.offsetHeight; };
function draw(p) {
  const u = Math.max(W / 1440, H / 860), q = cap(p / .72), t = q * q * (3 - 2 * q);
  const x0 = W / 2 + 10 * u, x = x0 - (W <= 700 ? 150 * u : 0), y = H - 292 * u, w = 330 * u, k = 132 * u; // window in the drawing
  const s = Math.pow(Math.max(W / w, H / k) * 1.02, t), R = w * s, B = k * s; // grows evenly until the glass covers the screen
  const X = mix(x + w / 2, W / 2, t) - R / 2, Y = mix(y + k / 2, H / 2, t) - B / 2, a = R / W, b = B / H;
  villa.style.transform = `translate(${X - x0 * s}px,${Y - y * s}px) scale(${s})`;
  villa.style.visibility = t === 1 ? 'hidden' : '';
  // the frame shrinks to the window and the photo inside is scaled back, so nothing is cut or painted again
  room.style.transform = `translate(${X}px,${Y}px) scale(${a},${b})`;
  pan.style.transform = `scale(${1 / a},${1 / b}) translate(${-X}px,${-Y}px)`;
  room.style.opacity = cap(p / .14);
  photo.style.transform = `scale(${mix(1.25, 1, t)})`;
  const f = 1 - cap(p / .2), z = cap((p - .68) / .16);
  for (const e of front) { e.style.opacity = f; e.style.visibility = f ? '' : 'hidden'; }
  inside.style.opacity = z; inside.style.visibility = z ? 'visible' : 'hidden';
  bar.classList.toggle('lit', p > .06);
}
function move(now) {
  due = 0; bar.classList.toggle('on', scrollY > far - 70);
  if (calm) return;
  const to = cap(scrollY / (far - H)), gap = to - pos, dt = Math.min(50, last ? now - last : 16);
  if (!gap) { last = 0; return; }
  // glide to the finger instead of jumping; far jumps and the first view are set at once
  pos = pos < 0 || Math.abs(gap) > .5 || Math.abs(gap) < .0005 ? to : pos + gap * (1 - Math.exp(-dt / 55));
  draw(pos); last = now;
  if (pos !== to) ask(); else last = 0;
}
const ask = () => { due ||= requestAnimationFrame(move); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { measure(); if (!calm && pos >= 0) draw(pos); ask(); });
measure(); move(0);
photo.decode?.().catch(() => {}); // ready before the first scroll

/* day and night */
const mode = m => { document.documentElement.dataset.mode = m; $('moon').ariaLabel = m === 'day' ? 'Switch to night' : 'Switch to day'; };
try { mode(localStorage.getItem('avora-mode') || 'night'); } catch { mode('night'); }
$('moon').onclick = () => { const m = document.documentElement.dataset.mode === 'day' ? 'night' : 'day'; mode(m); try { localStorage.setItem('avora-mode', m); } catch {} };

/* contact: the two send links always hold the message as typed */
const kinds = [['Villa','villa'],['Office','office'],['Restaurant or café','restaurant'],['Shop','shop'],['Something else','idea']];
$('kinds').innerHTML = kinds.map(([a, b]) => `<label><input type="radio" name="kind" id="k-${b}" value="${a}"><span>${a}</span></label>`).join('');
$('kinds').onchange = e => $('place').textContent = kinds.find(k => k[0] === e.target.value)[1];
const form = $('form'), sync = () => {
  const kind = document.querySelector('[name=kind]:checked')?.value, text = `Hello AVORA, I am ${$('who').value.trim()}.\n${kind ? 'Project: ' + kind + '\n' : ''}\n${$('msg').value.trim()}`;
  $('bywa').href = wa(text); $('bymail').href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('New project' + (kind ? ': ' + kind : ''))}&body=${encodeURIComponent(text)}`; };
form.addEventListener('input', sync); form.addEventListener('change', sync); sync();
for (const i of ['bywa', 'bymail']) $(i).addEventListener('click', e => { if (!form.reportValidity()) e.preventDefault(); else $('note').textContent = i === 'bywa' ? 'WhatsApp is opening with your message. Press send there.' : 'Your email app is opening. If nothing happens, write to ' + CONTACT.email + '.'; });
form.onsubmit = e => { e.preventDefault(); $('bywa').click(); };
all('[data-copy]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(b.previousElementSibling.lastElementChild); b.textContent = 'Selected'; } setTimeout(() => b.textContent = 'Copy', 2500); });

/* WhatsApp button follows the visitor between the opening and the contact section */
let past = false, end = false; const floater = () => $('float').classList.toggle('on', past && !end);
const houseSeen = new IntersectionObserver(e => { past = !e[0].isIntersecting; house.classList.toggle('away', past); floater(); }); houseSeen.observe(house);
const endSeen = new IntersectionObserver(e => { end = e[0].isIntersecting; floater(); }); endSeen.observe($('contact'));
}
