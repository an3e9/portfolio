/* ============================================================
   Mohammed Aneeq — Portfolio interactions
   Theme toggle · typing · reveal · scrollspy · project filtering
   · GitHub REST API · contact form · counters · hero canvas
   ============================================================ */
'use strict';

/* ---------- CONFIG ---------- */
const CONFIG = {
  email: 'mohammedaneeqq@gmail.com',
  github: 'mohammedaneeq',                      // GitHub username → change here only
  linkedin: 'https://www.linkedin.com/in/mohammed-aneeq',
  ghRepoCount: 6,
};
const GH_PROFILE = `https://github.com/${CONFIG.github}`;

/* ---------- DATA ---------- */
const SKILLS = [
  { name: 'Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
  { name: 'Frontend', icon: 'layout', items: ['React.js', 'React Router', 'Context API', 'Vite', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'Authentication'] },
  { name: 'Databases', icon: 'database', items: ['MySQL', 'MongoDB', 'Schema design'] },
  { name: 'Data & ML', icon: 'chart', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'] },
  { name: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman'] },
];

const ICONS = {
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16l4-6 3 4 4-7"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 1 5 5L20 12l-8 8-4-4 8-8 .3-.3z"/><path d="M6 18l-2 2"/>',
};

const PROJECTS = [
  {
    title: 'TravelWise',
    tagline: 'Smart Travel Planning Platform',
    cats: ['fullstack', 'frontend'],
    badge: 'Full Stack',
    bullets: [
      'Responsive travel planning app with destination browsing, hotel listings, an interactive trip planner and a budget calculator — optimised across desktop, tablet and mobile.',
      'Integrated Leaflet maps for real-time location visualisation, and used Context API with Error Boundaries to harden state management and app stability.',
    ],
    tech: ['React.js', 'Vite', 'JavaScript', 'React Router', 'Leaflet', 'Context API'],
  },
  {
    title: 'TMDB Movie Revenue Analysis',
    tagline: 'Data Science / Regression Modelling',
    cats: ['data'],
    badge: 'Data & ML',
    bullets: [
      'Cleaned and analysed thousands of records from the TMDB dataset — exploratory data analysis, feature engineering and statistical preprocessing.',
      'Built regression models to predict movie revenue and generated visualisations surfacing the key drivers of profitability.',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  },
  {
    title: 'YumYards',
    tagline: 'Restaurant Management Website',
    cats: ['frontend'],
    badge: 'Frontend',
    bullets: [
      'Fully responsive restaurant web app with dynamic menu browsing, a shopping cart and customer feedback forms.',
      'Built from modular, reusable React components with a clean separation between presentation and state.',
    ],
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Duplicate Removal Hunter Arena',
    tagline: 'Interactive Algorithm Visualiser',
    cats: ['fullstack', 'data'],
    badge: 'Full Stack',
    bullets: [
      'Compared duplicate-removal algorithms using Arrays vs. Sets, measuring execution time across varying dataset sizes.',
      'Built an interactive web interface that visualises the comparison with performance graphs demonstrating time-complexity differences.',
    ],
    tech: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'DSA'],
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'data', label: 'Data & ML' },
];

const MARQUEE = ['React.js', 'Python', 'Node.js', 'Express', 'Flask', 'MySQL', 'MongoDB', 'TypeScript',
  'Tailwind CSS', 'Pandas', 'NumPy', 'Scikit-learn', 'Vite', 'Git', 'Java', 'REST APIs', 'Machine Learning', 'DSA'];

const TYPED = ['Full Stack Developer', 'AI & Data Science Student', 'React & Python Engineer', 'I build things end-to-end'];

const svg = (paths, size = 19) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- 1. THEME TOGGLE ---------- */
(function theme() {
  const root = document.documentElement;
  const btn = document.querySelector('[data-theme-toggle]');
  const SUN = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.2M12 20.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M1.5 12h2.2M20.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/></svg>';
  const MOON = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';

  // Theme is remembered with a cookie so it survives reloads on the real host,
  // and degrades to an in-memory value inside sandboxed preview iframes.
  const KEY = 'aneeq-theme';
  const readSaved = () => {
    try {
      const hit = document.cookie.split('; ').find((c) => c.indexOf(KEY + '=') === 0);
      return hit ? decodeURIComponent(hit.split('=')[1]) : null;
    } catch (e) { return null; }
  };
  const writeSaved = (value) => {
    try { document.cookie = `${KEY}=${value}; path=/; max-age=31536000; samesite=lax`; } catch (e) {}
  };

  // Dark is the intentional default for this site; a saved choice always wins.
  const saved = readSaved();
  let mode = saved === 'light' || saved === 'dark' ? saved : 'dark';

  const apply = () => {
    root.setAttribute('data-theme', mode);
    if (!btn) return;
    btn.innerHTML = mode === 'dark' ? SUN : MOON;
    btn.setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`);
  };
  apply();

  btn && btn.addEventListener('click', () => {
    mode = mode === 'dark' ? 'light' : 'dark';
    apply();
    writeSaved(mode);
  });
})();

/* ---------- 2. SOCIAL LINKS ---------- */
document.querySelectorAll('[data-social]').forEach((a) => {
  a.href = a.dataset.social === 'github' ? GH_PROFILE : CONFIG.linkedin;
});
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- 3. MOBILE MENU + HEADER ---------- */
(function nav() {
  const header = document.getElementById('header');
  const navEl = document.getElementById('nav');
  const btn = document.getElementById('menuBtn');

  btn && btn.addEventListener('click', () => {
    const open = navEl.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navEl && navEl.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navEl.classList.remove('is-open');
      btn && btn.setAttribute('aria-expanded', 'false');
    }
  });

  const bar = document.getElementById('progressBar');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('header--scrolled', y > 12);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    toTop && toTop.classList.toggle('is-visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---------- 4. TYPING EFFECT ---------- */
(function typing() {
  const el = document.getElementById('typed');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = TYPED[0]; return; }
  let i = 0, c = 0, deleting = false;

  const tick = () => {
    const word = TYPED[i];
    el.textContent = word.slice(0, c);
    let wait = deleting ? 34 : 62;
    if (!deleting && c === word.length) { deleting = true; wait = 1900; }
    else if (deleting && c === 0) { deleting = false; i = (i + 1) % TYPED.length; wait = 380; }
    else { c += deleting ? -1 : 1; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 700);
})();

/* ---------- 5. MARQUEE ---------- */
(function marquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  const row = MARQUEE.map((t) => `<span class="marquee__item">${esc(t)}</span>`).join('');
  track.innerHTML = row + row; // duplicated for seamless -50% loop
})();

/* ---------- 6. SKILLS ---------- */
(function skills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  grid.innerHTML = SKILLS.map((s, i) => `
    <article class="card skill-card spotlight reveal" data-delay="${Math.min(i, 5)}">
      <div class="skill-card__head">
        <span class="skill-card__icon">${svg(ICONS[s.icon])}</span>
        <h3 class="skill-card__name">${esc(s.name)}</h3>
        <span class="skill-card__count mono">${String(s.items.length).padStart(2, '0')}</span>
      </div>
      <ul class="chips" role="list">${s.items.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
    </article>`).join('');
})();

/* ---------- 7. PROJECTS + FILTERING ---------- */
(function projects() {
  const grid = document.getElementById('projectGrid');
  const filterBar = document.getElementById('filters');
  const empty = document.getElementById('filterEmpty');
  if (!grid || !filterBar) return;

  const countFor = (id) => (id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(id)).length);

  filterBar.innerHTML = FILTERS.map((f, i) => `
    <button class="filter" role="tab" data-filter="${f.id}" aria-selected="${i === 0}">
      ${esc(f.label)} <span class="filter__n mono">${String(countFor(f.id)).padStart(2, '0')}</span>
    </button>`).join('');

  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="card project spotlight reveal" data-delay="${Math.min(i, 3)}" data-cats="${p.cats.join(' ')}">
      <div class="project__top">
        <span class="project__index mono">0${i + 1}</span>
        <span class="project__badge">${esc(p.badge)}</span>
      </div>
      <div>
        <h3 class="project__title">${esc(p.title)}</h3>
        <p class="project__tagline mono">${esc(p.tagline)}</p>
      </div>
      <ul class="project__bullets" role="list">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      <ul class="chips" role="list">${p.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
      <div class="project__links">
        <a class="project__link" href="${GH_PROFILE}" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>
          View code
        </a>
        <a class="project__link" href="#contact">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/></svg>
          Request demo
        </a>
      </div>
    </article>`).join('');

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const id = btn.dataset.filter;
    filterBar.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));

    let shown = 0;
    grid.querySelectorAll('.project').forEach((card, idx) => {
      const match = id === 'all' || card.dataset.cats.split(' ').includes(id);
      card.classList.toggle('is-hidden', !match);
      if (match) {
        shown++;
        card.style.animation = 'none';
        void card.offsetWidth;                                  // restart entry animation
        card.style.animation = `card-in 480ms var(--ease-out) ${idx * 55}ms both`;
      }
    });
    empty.hidden = shown !== 0;
  });
})();

/* ---------- 8. GITHUB API ---------- */
(function github() {
  const pEl = document.getElementById('ghProfile');
  const rEl = document.getElementById('ghRepos');
  if (!pEl || !rEl) return;

  pEl.innerHTML = `
    <div class="skeleton" style="width:84px;height:84px;border-radius:50%"></div>
    <div style="width:100%"><div class="skeleton sk-line" style="width:60%;margin-inline:auto"></div>
    <div class="skeleton sk-line" style="width:85%;margin-inline:auto"></div></div>`;
  rEl.innerHTML = Array.from({ length: 3 }, () => `
    <div class="card repo"><div class="skeleton sk-line" style="width:55%"></div>
    <div class="skeleton sk-line" style="width:92%"></div>
    <div class="skeleton sk-line" style="width:40%;margin-bottom:0"></div></div>`).join('');

  const fallback = (msg) => {
    pEl.innerHTML = `
      <div class="gh__avatar" style="display:grid;place-items:center;color:var(--color-primary)">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>
      </div>
      <h3 class="gh__name">Mohammed Aneeq</h3>
      <p class="gh__login mono">@${esc(CONFIG.github)}</p>
      <a class="btn btn--ghost btn--sm" href="${GH_PROFILE}" target="_blank" rel="noopener">Open GitHub profile</a>`;
    rEl.innerHTML = `<div class="state">
      <p class="state__title mono">// live feed unavailable</p>
      <p>${esc(msg)} The four featured builds above are listed in the Projects section.</p>
      <a class="btn btn--ghost btn--sm" href="${GH_PROFILE}" target="_blank" rel="noopener">Browse repositories on GitHub</a>
    </div>`;
  };

  const timeAgo = (iso) => {
    const d = Math.floor((Date.now() - new Date(iso)) / 86400000);
    if (d < 1) return 'today';
    if (d === 1) return 'yesterday';
    if (d < 30) return `${d}d ago`;
    if (d < 365) return `${Math.floor(d / 30)}mo ago`;
    return `${Math.floor(d / 365)}y ago`;
  };

  const load = async () => {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${CONFIG.github}`),
      fetch(`https://api.github.com/users/${CONFIG.github}/repos?sort=updated&per_page=100`),
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error('api');
    const u = await uRes.json();
    const repos = (await rRes.json()).filter((r) => !r.fork).slice(0, CONFIG.ghRepoCount);

    pEl.innerHTML = `
      <img class="gh__avatar" src="${esc(u.avatar_url)}" alt="${esc(u.login)} avatar on GitHub" width="84" height="84" loading="lazy" />
      <div>
        <h3 class="gh__name">${esc(u.name || 'Mohammed Aneeq')}</h3>
        <p class="gh__login mono">@${esc(u.login)}</p>
      </div>
      ${u.bio ? `<p class="gh__bio">${esc(u.bio)}</p>` : ''}
      <div class="gh__nums">
        <div class="gh__num"><b>${u.public_repos}</b><span class="mono">repos</span></div>
        <div class="gh__num"><b>${u.followers}</b><span class="mono">followers</span></div>
        <div class="gh__num"><b>${u.following}</b><span class="mono">following</span></div>
      </div>
      <a class="btn btn--ghost btn--sm" href="${esc(u.html_url)}" target="_blank" rel="noopener">Open profile</a>`;

    if (!repos.length) {
      rEl.innerHTML = `<div class="state"><p class="state__title mono">// no public repositories yet</p>
        <p>New work is pushed here as it ships.</p>
        <a class="btn btn--ghost btn--sm" href="${GH_PROFILE}" target="_blank" rel="noopener">Follow on GitHub</a></div>`;
      return;
    }

    rEl.innerHTML = repos.map((r) => `
      <a class="card repo spotlight" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <span class="repo__name">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v13a2 2 0 0 0 2 2h14"/><path d="M6 2h14v17H6a2 2 0 0 1 0-4h14"/></svg>
          ${esc(r.name)}
        </span>
        <span class="repo__desc">${esc(r.description || 'No description provided.')}</span>
        <span class="repo__meta">
          ${r.language ? `<span><i class="repo__lang-dot"></i>${esc(r.language)}</span>` : ''}
          <span>★ ${r.stargazers_count}</span>
          <span>⑂ ${r.forks_count}</span>
          <span>updated ${esc(timeAgo(r.updated_at))}</span>
        </span>
      </a>`).join('');
    initSpotlight();
  };

  load().catch(() => fallback('GitHub’s API is rate-limited or the profile is unavailable right now.'));
})();

/* ---------- 9. CONTACT FORM ---------- */
(function contact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const RULES = {
    cName: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    cEmail: (v) => (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) ? '' : 'Please enter a valid email address.'),
    cSubject: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject.'),
    cMsg: (v) => (v.trim().length >= 12 ? '' : 'Please write at least 12 characters.'),
  };

  const check = (id) => {
    const input = document.getElementById(id);
    const field = input.closest('.field');
    const err = form.querySelector(`[data-error-for="${id}"]`);
    const msg = RULES[id](input.value);
    field.classList.toggle('has-error', !!msg);
    err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  Object.keys(RULES).forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener('blur', () => check(id));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('has-error')) check(id);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = Object.keys(RULES).map(check).every(Boolean);
    if (!ok) {
      status.textContent = '// please fix the highlighted fields';
      form.querySelector('.has-error input, .has-error textarea')?.focus();
      return;
    }
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const message = document.getElementById('cMsg').value.trim();
    const body = `${message}\n\n—\nFrom: ${name}\nReply to: ${email}\nSent via aneeq.dev portfolio`;

    window.location.href =
      `mailto:${CONFIG.email}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(body)}`;

    status.textContent = '// opening your email client — thanks for reaching out';
    toast('Message ready to send');
    setTimeout(() => { form.reset(); status.textContent = ''; }, 4000);
  });
})();

/* ---------- 10. COPY BUTTONS + TOAST ---------- */
function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('is-visible'), 2100);
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    btn.textContent = 'Copied';
    toast('Copied to clipboard');
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
});

/* ---------- 11. REVEAL + COUNTERS + SCROLLSPY ---------- */
(function observers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // counters
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      cio.unobserve(el);
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      if (el.dataset.raw) { el.textContent = target + suffix; return; }
      const dur = 1100, t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

  // scrollspy
  const links = [...document.querySelectorAll('.nav a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const sio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => sio.observe(s));
})();

/* ---------- 12. SPOTLIGHT HOVER ---------- */
function initSpotlight() {
  document.querySelectorAll('.spotlight:not([data-sl])').forEach((card) => {
    card.dataset.sl = '1';
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}
initSpotlight();

/* ---------- 13. HERO CANVAS (procedural — no images, preview-safe) ---------- */
(function heroCanvas() {
  const cv = document.getElementById('heroCanvas');
  if (!cv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d');
  let w = 0, h = 0, dpr = 1, nodes = [], raf = null;

  const accent = () =>
    document.documentElement.getAttribute('data-theme') === 'light' ? [4, 121, 90] : [52, 229, 164];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(64, Math.max(22, Math.round((w * h) / 26000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.5 + 0.7,
    }));
  };

  const draw = () => {
    const [R, G, B] = accent();
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < 132) {
          ctx.strokeStyle = `rgba(${R},${G},${B},${(1 - d / 132) * 0.22})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${R},${G},${B},0.5)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };

  resize();
  draw();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 160); });
  // pause offscreen to save cycles
  new IntersectionObserver((e) => {
    if (e[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(draw); }
    else { cancelAnimationFrame(raf); raf = null; }
  }, { threshold: 0 }).observe(cv);
})();
