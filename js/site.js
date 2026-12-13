import { FILTERS, FEATURED, BENCH, GH_BASE } from './data.js?v=20';
import { DE } from './de.js?v=3';

const STRINGS = {
  en: {
    navWork: 'Projects', navLabs: 'Simulators', navBench: 'Hardware', navExp: 'Experience',
    eyebrow: 'Hardware · mobile · automation · artificial intelligence · web',
    heroTitle: 'I build things that <em>sense</em>, <em>move</em> and end up in your hands.',
    heroLead: 'Hardware, mobile apps, automation, AI, genetics, biometrics and body scanning: from a doorbell that recognizes faces and buzzes your wrist to a phone app that scans the body with LiDAR, a site that reads ancestry from raw DNA and PLC programs that drive elevators and cranes. These are the projects I\'ve built so far, most of them ready to try.',
    ctaWork: 'See the projects', ctaLabs: 'Try a simulator',
    statProjects: 'projects', statInd: 'year in industry', statYears: 'years building',
    liveChip: 'Ready to try',
    workEyebrow: 'Projects', workTitle: 'Selected work',
    benchEyebrow: 'On the workbench', benchTitle: 'Hardware and robotics',
    benchText: 'Smaller builds with motors, sensors and LEDs. The code is on GitHub.',
    open: 'Open site', code: 'Code', parts: 'Repos in this project', isNew: 'New', soon: 'Coming soon',
    carLabel: 'Featured projects', prev: 'Previous project', next: 'Next project', goTo: (n) => `Go to project ${n}`, slideOf: (a, b) => `${a} of ${b}`,
    empty: 'Nothing here for this filter.',
    expEyebrow: 'Experience', expTitle: 'Where I\'ve worked',
    expRole: 'Software contractor · Support engineer', expWhen: 'Sep 2025 – Dec 2026',
    expText: 'I worked as a contractor for Nimble Robotics, the San Francisco company building autonomous, robot-run warehouses for cloud logistics. As a software and support engineer, I helped keep robotic fulfillment running: I dug into issues across the warehouse software, from orders to the robots on the floor, and worked with the engineering teams to get them fixed.',
    expTags: ['Robotics', 'Warehousing', 'Cloud logistics', 'Support engineering'],
    footBig: 'Want to see how something works? Everything is on GitHub.',
  },
  es: {
    navWork: 'Proyectos', navLabs: 'Simuladores', navBench: 'Hardware', navExp: 'Experiencia',
    eyebrow: 'Hardware · móvil · automatización · inteligencia artificial · web',
    heroTitle: 'Construyo cosas que <em>sienten</em>, se <em>mueven</em> y llegan a tus manos.',
    heroLead: 'Hardware, apps móviles, automatización, IA, genética, biometría y escaneo corporal: desde un timbre que reconoce caras y te avisa en la muñeca hasta una app que escanea el cuerpo con LiDAR, un sitio que lee la ascendencia en el ADN crudo y programas de PLC que manejan ascensores y grúas. Estos son los proyectos que hice hasta ahora, la mayoría listos para probar.',
    ctaWork: 'Ver los proyectos', ctaLabs: 'Probar un simulador',
    statProjects: 'proyectos', statInd: 'año en la industria', statYears: 'años construyendo',
    liveChip: 'Listos para probar',
    workEyebrow: 'Proyectos', workTitle: 'Trabajos destacados',
    benchEyebrow: 'En el banco de trabajo', benchTitle: 'Hardware y robótica',
    benchText: 'Proyectos más chicos con motores, sensores y LEDs. El código está en GitHub.',
    open: 'Abrir sitio', code: 'Código', parts: 'Repos de este proyecto', isNew: 'Nuevo', soon: 'Próximamente',
    carLabel: 'Proyectos destacados', prev: 'Proyecto anterior', next: 'Proyecto siguiente', goTo: (n) => `Ir al proyecto ${n}`, slideOf: (a, b) => `${a} de ${b}`,
    empty: 'No hay nada para este filtro.',
    expEyebrow: 'Experiencia', expTitle: 'Dónde trabajé',
    expRole: 'Contractor de software · Support engineer', expWhen: 'sep 2025 – dic 2026',
    expText: 'Trabajé como contractor para Nimble Robotics, la empresa de San Francisco que construye depósitos autónomos operados por robots para logística en la nube. Como ingeniero de software y soporte, ayudé a que el fulfillment robótico siguiera funcionando: investigaba problemas en el software del depósito, desde los pedidos hasta los robots en el piso, y trabajaba con los equipos de ingeniería para resolverlos.',
    expTags: ['Robótica', 'Depósitos', 'Logística en la nube', 'Soporte de ingeniería'],
    footBig: '¿Querés ver cómo funciona algo? Todo está en GitHub.',
  },
  de: {
    navWork: 'Projekte', navLabs: 'Simulatoren', navBench: 'Hardware', navExp: 'Erfahrung',
    eyebrow: 'Hardware · Mobile · Automatisierung · Künstliche Intelligenz · Web',
    heroTitle: 'Ich baue Dinge, die <em>fühlen</em>, sich <em>bewegen</em> und in deinen Händen landen.',
    heroLead: 'Hardware, mobile Apps, Automatisierung, KI, Genetik, Biometrie und Body-Scanning: von einer Türklingel, die Gesichter erkennt und dir am Handgelenk Bescheid gibt, über eine App, die den Körper per LiDAR scannt, und eine Website, die Herkunft aus DNA-Rohdaten liest, bis zu SPS-Programmen, die Aufzüge und Krane steuern. Das sind die Projekte, die ich bisher gebaut habe, die meisten davon zum Ausprobieren.',
    ctaWork: 'Zu den Projekten', ctaLabs: 'Simulator ausprobieren',
    statProjects: 'Projekte', statInd: 'Jahr in der Industrie', statYears: 'Jahre Erfahrung',
    liveChip: 'Zum Ausprobieren',
    workEyebrow: 'Projekte', workTitle: 'Ausgewählte Arbeiten',
    benchEyebrow: 'Auf der Werkbank', benchTitle: 'Hardware und Robotik',
    benchText: 'Kleinere Projekte mit Motoren, Sensoren und LEDs. Der Code liegt auf GitHub.',
    open: 'Website öffnen', code: 'Code', parts: 'Repos in diesem Projekt', isNew: 'Neu', soon: 'Demnächst',
    carLabel: 'Ausgewählte Projekte', prev: 'Vorheriges Projekt', next: 'Nächstes Projekt', goTo: (n) => `Zu Projekt ${n}`, slideOf: (a, b) => `${a} von ${b}`,
    empty: 'Für diesen Filter gibt es nichts.',
    expEyebrow: 'Erfahrung', expTitle: 'Wo ich gearbeitet habe',
    expRole: 'Software-Contractor · Support Engineer', expWhen: 'Sep. 2025 – Dez. 2026',
    expText: 'Ich habe als Contractor für Nimble Robotics gearbeitet, das Unternehmen aus San Francisco, das autonome, von Robotern betriebene Lager für Cloud-Logistik baut. Als Software- und Support-Engineer habe ich dafür gesorgt, dass das robotergestützte Fulfillment lief: Ich habe Probleme in der Lagersoftware untersucht, von den Bestellungen bis zu den Robotern in der Halle, und mit den Engineering-Teams an ihrer Lösung gearbeitet.',
    expTags: ['Robotik', 'Lagerlogistik', 'Cloud-Logistik', 'Support Engineering'],
    footBig: 'Neugierig, wie etwas funktioniert? Alles liegt auf GitHub.',
  },
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const stored = localStorage.getItem('wb-lang');
const params = new URLSearchParams(location.search).get('lang');
const LANGS = ['en', 'es', 'de'];
let lang = LANGS.includes(params) ? params : LANGS.includes(stored) ? stored : 'en';
let filter = 'all';
// Arrays de datos son [en, es]; el alemán sale del diccionario DE (si falta, queda en inglés).
const L = (v) => {
  const en = Array.isArray(v) ? v[0] : v;
  if (lang === 'es') return Array.isArray(v) ? v[1] : v;
  if (lang === 'de') return DE[en] ?? en;
  return en;
};

const ICONS = {
  arm: '<path d="M8 34h16M16 34v-6M16 28l-4-10 10-6 8 6M30 18l4 4"/><circle cx="12" cy="18" r="2.6"/><circle cx="22" cy="12" r="2.6"/><circle cx="30" cy="18" r="2.6"/>',
  stepper: '<circle cx="20" cy="20" r="12"/><circle cx="20" cy="20" r="4"/><path d="M20 8v4M20 28v4M8 20h4M28 20h4M11.5 11.5l2.8 2.8M25.7 25.7l2.8 2.8M11.5 28.5l2.8-2.8M25.7 14.3l2.8-2.8"/>',
  sonar: '<path d="M8 20h6"/><path d="M18 13a10 10 0 010 14M23 9a16 16 0 010 22M28 5a22 22 0 010 30"/>',
  rgb: '<circle cx="15" cy="16" r="7"/><circle cx="25" cy="16" r="7"/><circle cx="20" cy="25" r="7"/>',
};
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const GHI = '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z"/></svg>';

const t = (k) => STRINGS[lang][k];
const catLabel = (c) => L(FILTERS.find((f) => f.id === c).label);

function labsCard(p) {
  const sub = (x) => `<div class="sub" style="--accent:${x.accent}">
      <a class="thumb" href="${x.site}" tabindex="-1" aria-hidden="true"><img src="${x.img}" alt="" loading="lazy" width="960" height="504"></a>
      <div class="sub-body">
        <div class="meta"><span class="year">${x.year}</span></div>
        <h4><a href="${x.site}">${esc(L(x.title))}</a></h4>
        <p class="kicker">${esc(L(x.kicker))}</p>
        <p class="desc">${esc(L(x.desc))}</p>
        <ul class="tags">${x.tags.map((y) => `<li>${esc(L(y))}</li>`).join('')}</ul>
        <div class="parts"><span>${t('parts')}</span><ul>${x.parts.map((y) => `<li><a href="${GH_BASE}${y.repo}" target="_blank" rel="noreferrer">${esc(L(y.name))}</a></li>`).join('')}</ul></div>
        <div class="actions">
          <a class="btn primary small" href="${x.site}">${t('open')}${ARROW}</a>
          <a class="btn small" href="${x.code}" target="_blank" rel="noreferrer">${GHI}${t('code')}</a>
        </div>
      </div>
    </div>`;
  return `<article class="card wide reveal" id="labs" style="--accent:${p.accent}">
    <div class="wide-head">
      <div class="meta"><span class="year">${p.year}</span>${p.cats.map((c) => `<span class="cat">${esc(catLabel(c))}</span>`).join('')}${p.isNew ? `<span class="new">${t('isNew')}</span>` : ''}</div>
      <h3>${esc(L(p.title))}</h3>
      <p class="kicker">${esc(L(p.kicker))}</p>
    </div>
    <div class="subs">${p.subs.map(sub).join('')}</div>
  </article>`;
}

const siteOf = (p) => (lang === 'es' && p.siteEs ? p.siteEs : p.site);

function cardBody(p, H = 'h3') {
  const site = siteOf(p);
  const parts = p.parts ? `<div class="parts"><span>${t('parts')}</span><ul>${p.parts.map((x) => `<li><a href="${GH_BASE}${x.repo}" target="_blank" rel="noreferrer">${esc(L(x.name))}</a></li>`).join('')}</ul></div>` : '';
  return `<div class="meta"><span class="year">${p.year}</span>${p.cats.map((c) => `<span class="cat">${esc(catLabel(c))}</span>`).join('')}${p.isNew ? `<span class="new">${t('isNew')}</span>` : ''}${p.soon ? `<span class="new">${t('soon')}</span>` : ''}</div>
      <${H}><a href="${site}">${esc(L(p.title))}</a></${H}>
      <p class="kicker">${esc(L(p.kicker))}</p>
      <p class="desc">${esc(L(p.desc))}</p>
      <ul class="tags">${p.tags.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>
      ${parts}
      <div class="actions">
        <a class="btn primary small" href="${site}">${t('open')}${ARROW}</a>
        ${p.code ? `<a class="btn small" href="${p.code}" target="_blank" rel="noreferrer">${GHI}${t('code')}</a>` : ''}
      </div>`;
}

function card(p, i) {
  if (p.subs) return labsCard(p);
  return `<article class="card reveal" style="--accent:${p.accent};--i:${i % 2}">
    <a class="thumb" href="${siteOf(p)}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" width="960" height="504"></a>
    <div class="body">
      ${cardBody(p)}
    </div>
  </article>`;
}

function carousel(items) {
  const n = items.length;
  const slides = items.map((p, i) => `<article class="slide" style="--accent:${p.accent}" role="group" aria-roledescription="slide" aria-label="${esc(t('slideOf')(i + 1, n))}: ${esc(L(p.title))}">
      <a class="slide-img" href="${siteOf(p)}" tabindex="-1" aria-hidden="true" style="--bg:url('${new URL(p.img, location.href).href}')"><img src="${p.img}" alt="" width="960" height="504"${i ? ' loading="lazy"' : ''}></a>
      <div class="slide-body">${cardBody(p)}</div>
    </article>`).join('');
  const dots = items.map((p, i) => `<button type="button" class="dot" data-go="${i}" aria-label="${esc(t('goTo')(i + 1))}: ${esc(L(p.title))}" style="--accent:${p.accent}"><i></i></button>`).join('');
  return `<div class="car-stage">
      <div class="viewport"><div class="track" id="track">${slides}</div></div>
      <button type="button" class="car-btn prev" data-step="-1" aria-label="${t('prev')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
      <button type="button" class="car-btn next" data-step="1" aria-label="${t('next')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
    </div>
    <div class="car-ctrl"><div class="dots">${dots}</div></div>`;
}

function mini(p, i) {
  return `<a class="mcard reveal" href="${p.code}" target="_blank" rel="noreferrer" style="--accent:${p.accent};--i:${i % 4}">
    <span class="mico"><svg viewBox="0 0 40 40" aria-hidden="true">${ICONS[p.icon]}</svg></span>
    <div class="meta"><span class="year">${p.year}</span>${p.cats.map((c) => `<span class="cat">${esc(catLabel(c))}</span>`).join('')}</div>
    <h3>${esc(L(p.title))}</h3>
    <p class="desc">${esc(L(p.desc))}</p>
    <ul class="tags">${p.tags.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>
    <span class="mlink">${GHI}${t('code')}${ARROW}</span>
  </a>`;
}

/* ---------- carrusel ---------- */
let carTimer = null, carIdx = 0, carPaused = false;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function setupCarousel() {
  clearInterval(carTimer);
  const track = $('track'); if (!track) return;
  const slides = [...track.children], dots = [...document.querySelectorAll('#carousel .dot')];
  const n = slides.length;
  const go = (i) => {
    carIdx = ((i % n) + n) % n;
    track.style.transform = `translateX(${-100 * carIdx}%)`;
    dots.forEach((d, k) => { d.classList.toggle('on', k === carIdx); d.setAttribute('aria-current', k === carIdx ? 'true' : 'false'); });
    slides.forEach((sl, k) => { sl.inert = k !== carIdx; });
  };
  const stopAuto = () => { clearInterval(carTimer); carTimer = null; };
  document.querySelectorAll('#carousel .car-btn').forEach((b) => b.addEventListener('click', () => { stopAuto(); go(carIdx + Number(b.dataset.step)); }));
  dots.forEach((d) => d.addEventListener('click', () => { stopAuto(); go(Number(d.dataset.go)); }));
  const box = $('carousel');
  box.onkeydown = (e) => {
    if (e.key === 'ArrowRight') { stopAuto(); go(carIdx + 1); }
    if (e.key === 'ArrowLeft') { stopAuto(); go(carIdx - 1); }
  };
  box.onpointerenter = () => { carPaused = true; };
  box.onpointerleave = () => { carPaused = false; };
  box.onfocusin = () => { carPaused = true; };
  box.onfocusout = () => { carPaused = false; };
  // Deslizar con el dedo: más de 50 px horizontales cambia de proyecto.
  let x0 = null, y0 = 0;
  track.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; stopAuto(); }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(carIdx + (dx < 0 ? 1 : -1));
    x0 = null;
  }, { passive: true });
  go(0);
}

const match = (p) => filter === 'all' || p.cats.includes(filter);

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $('expTags').innerHTML = t('expTags').map((x) => `<li>${esc(x)}</li>`).join('');
  document.querySelectorAll('#lang [data-l]').forEach((el) => { el.classList.toggle('on', el.dataset.l === lang); el.setAttribute('aria-pressed', el.dataset.l === lang); });
  $('filters').setAttribute('aria-label', { en: 'Filter projects', es: 'Filtrar proyectos', de: 'Projekte filtern' }[lang]);
  $('filters').innerHTML = FILTERS.map((f) => `<button type="button" data-f="${f.id}" aria-pressed="${f.id === filter}">${esc(L(f.label))}</button>`).join('');
  const feat = FEATURED.filter(match), bench = BENCH.filter(match);
  const car = filter === 'all' ? feat.filter((p) => p.carousel) : [];
  const grid = feat.filter((p) => !car.includes(p));
  $('carousel').hidden = !car.length;
  $('carousel').setAttribute('aria-label', t('carLabel'));
  $('carousel').innerHTML = car.length ? carousel(car) : '';
  setupCarousel();
  $('cards').innerHTML = grid.map(card).join('');
  $('mini').innerHTML = bench.map(mini).join('');
  $('cards').hidden = !grid.length;
  $('bench').querySelector('.section-head').hidden = !bench.length && !!feat.length;
  $('empty').hidden = !!(feat.length || bench.length);
  observe();
}

const io = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
  : null;
function observe() {
  document.querySelectorAll('.reveal:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
}

$('lang').addEventListener('click', (e) => {
  const b = e.target.closest('[data-l]'); if (!b || b.dataset.l === lang) return;
  lang = b.dataset.l; localStorage.setItem('wb-lang', lang); render();
});
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-f]'); if (!b) return;
  filter = b.dataset.f; render();
  document.querySelectorAll('#cards .reveal, #mini .reveal').forEach((el) => el.classList.add('in'));
});

$('year').textContent = new Date().getFullYear();
render();
