/* ── GHOST ARCHIVE — script.js ── */

'use strict';

// ─── DATA ───────────────────────────────────────────────────────────────────

const ARCHIVE_DATA = [
  {
    id: 'GVT-0047',
    type: 'op',
    tag: 'OPERATION',
    title: 'OPERATION NIGHTFALL',
    desc: 'Covert surveillance program targeting high-value geopolitical figures across 14 nations. Active since 1989.',
    classification: 'TOP SECRET',
    cls: 'ts',
    date: '1989.03.17',
    body: `<p>Operation Nightfall is a long-standing covert surveillance initiative established in response to growing intelligence gaps in allied and adversarial territories. The program operates under the authority of <span class="redacted">████████████████</span>.</p>
    <ul>
      <li>Scope: <span class="redacted">██</span> nations, <span class="redacted">███</span> targets</li>
      <li>Primary method: SIGINT + HUMINT hybrid collection</li>
      <li>Oversight body: <span class="redacted">████████████████████</span></li>
      <li>Last known status: <strong>ACTIVE</strong></li>
    </ul>
    <p>Documents relating to Phase III and IV remain classified under EO <span class="redacted">██████</span>.</p>`
  },
  {
    id: 'GVT-0112',
    type: 'tech',
    tag: 'TECHNOLOGY',
    title: 'PROJECT LAZARUS',
    desc: 'Neural reactivation research using recovered biological specimens from classified morgue facilities. Status: dormant.',
    classification: 'TOP SECRET',
    cls: 'ts',
    date: '2004.11.02',
    body: `<p>Project Lazarus was initiated following the discovery of anomalous neural activity in specimens recovered from site <span class="redacted">██████</span>. Research was conducted at <span class="redacted">████████████</span> under Dr. <span class="redacted">████████</span>.</p>
    <ul>
      <li>Research phase: IV (Dormant)</li>
      <li>Budget (FY2008): $<span class="redacted">███</span> million</li>
      <li>Results: <span class="redacted">████████████████████████████████</span></li>
    </ul>
    <p>All surviving personnel have been relocated to undisclosed facilities.</p>`
  },
  {
    id: 'GVT-0231',
    type: 'intel',
    tag: 'INTELLIGENCE',
    title: 'DIRECTIVE 7-PHANTOM',
    desc: 'Intelligence directive authorizing the establishment of ghost infrastructure within civilian governmental bodies.',
    classification: 'SECRET',
    cls: 's',
    date: '1997.06.09',
    body: `<p>Directive 7-Phantom authorizes the integration of shadow personnel into civilian governmental departments for intelligence-gathering and operational influence purposes.</p>
    <ul>
      <li>Affected departments: <span class="redacted">████████████████</span></li>
      <li>Personnel deployed: <span class="redacted">███</span></li>
      <li>Operational phase: Sustained</li>
    </ul>
    <p>This directive supersedes all prior inter-agency cooperation agreements signed before <span class="redacted">████</span>.</p>`
  },
  {
    id: 'GVT-0389',
    type: 'bio',
    tag: 'BIOLOGICAL',
    title: 'SHADOW PROTOCOL BIO-7',
    desc: 'Experimental pathogen containment and modification research conducted at sub-zero facilities in <redacted>.',
    classification: 'TOP SECRET',
    cls: 'ts',
    date: '2011.08.25',
    body: `<p>Bio-7 documents the isolation and characteristic profiling of pathogen strains recovered from <span class="redacted">██████████ ████████████</span>. Research was conducted under extreme biosafety protocols.</p>
    <ul>
      <li>Strain designations: <span class="redacted">████████</span>, <span class="redacted">████████</span></li>
      <li>Mutation rate observation period: 36 months</li>
      <li>Containment status: <strong>MAINTAINED</strong></li>
    </ul>
    <p>Release of any portion of this document without Authorization Code <span class="redacted">██████████</span> is a federal offense.</p>`
  },
  {
    id: 'GVT-0445',
    type: 'intel',
    tag: 'INTELLIGENCE',
    title: 'ECHO CHAMBER ANALYSIS',
    desc: 'Domestic information environment assessment related to the influence of ghost government narratives in public discourse.',
    classification: 'CONFIDENTIAL',
    cls: 'c',
    date: '2018.01.14',
    body: `<p>This analysis examines the degree to which ghost government operations have inadvertently shaped public discourse through leaked fragments, whistleblowers, and disinformation cycles.</p>
    <ul>
      <li>Media penetration: <span class="redacted">██</span>%</li>
      <li>Source credibility index: HIGH</li>
      <li>Recommended action: <span class="redacted">██████████████████████████████</span></li>
    </ul>`
  },
  {
    id: 'GVT-0512',
    type: 'tech',
    tag: 'TECHNOLOGY',
    title: 'NODE SHADOW-7 SPEC',
    desc: 'Technical specification for the Shadow-7 secure communication relay node, used for top-tier inter-agency communications.',
    classification: 'SECRET',
    cls: 's',
    date: '2015.03.30',
    body: `<p>Shadow-7 is a hardened, air-gapped communications relay node providing encrypted transmission between Level 4+ classified facilities.</p>
    <ul>
      <li>Encryption: <span class="redacted">████████</span>-bit quantum-resistant</li>
      <li>Location: <span class="redacted">██████████ ████</span></li>
      <li>Uptime: 99.97% (since commissioning)</li>
      <li>Physical access: <span class="redacted">████████████████</span> required</li>
    </ul>`
  }
];

const PROJECTS_DATA = [
  {
    date: 'CLASSIFIED — CIRCA 1960s',
    title: 'PROJECT NIGHTSHADE',
    status: 'TERMINATED',
    statusCls: 'status-term',
    desc: 'Early-stage psychological conditioning research conducted on unwitting civilian populations across six metropolitan areas. Terminated following internal review.'
  },
  {
    date: '1989 — ONGOING',
    title: 'OPERATION NIGHTFALL',
    status: 'ACTIVE',
    statusCls: 'status-active',
    desc: 'Multi-decade SIGINT and HUMINT fusion surveillance program targeting geopolitical figures. Continues under expanded authority.'
  },
  {
    date: '2004 — DORMANT',
    title: 'PROJECT LAZARUS',
    status: 'DORMANT',
    statusCls: 'status-pending',
    desc: 'Neural reactivation and synthetic cognition research. Program placed in suspended state following audit by <span class="redacted">████████████</span>.'
  },
  {
    date: '2011 — ONGOING',
    title: 'SHADOW PROTOCOL BIO-7',
    status: 'ACTIVE',
    statusCls: 'status-active',
    desc: 'Pathogen characterization and containment program operating from <span class="redacted">████████</span> sub-facility. Full results classified.'
  },
  {
    date: '2019 — PENDING REVIEW',
    title: 'PROJECT HOLLOW MIRROR',
    status: 'PENDING',
    statusCls: 'status-pending',
    desc: 'Deepfake-grade synthetic media generation program intended for strategic disinformation deployment. Pending authorization review.'
  }
];

const TYPEWRITER_STRINGS = [
  'The truth is classified.',
  'You were never meant to find this.',
  'All records are redacted.',
  'Operational silence maintained.',
  'This site does not exist.',
  'Welcome, Agent. Clearance verified.',
];

const CLASS_LEVELS = ['UNCLASSIFIED', 'CONFIDENTIAL', 'SECRET', 'TOP SECRET', '████████'];

// ─── UTILITY ─────────────────────────────────────────────────────────────────

function randomId(prefix) {
  return prefix + '-' + Math.random().toString(36).slice(2,8).toUpperCase();
}

function pad(n) { return String(n).padStart(2, '0'); }

function liveTime() {
  const now = new Date();
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link[data-section]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinkEls.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ─── HERO ────────────────────────────────────────────────────────────────────

// Classification badge cycling
const classLevelEl = document.getElementById('classLevel');
let clIdx = 0;
function cycleClass() {
  classLevelEl.textContent = CLASS_LEVELS[clIdx % CLASS_LEVELS.length];
  clIdx++;
  if (clIdx >= CLASS_LEVELS.length) clIdx = 0;
  setTimeout(cycleClass, clIdx === 0 ? 3000 : 400);
}
setTimeout(cycleClass, 1500);

// Live clock
const heroTimeEl = document.getElementById('heroTime');
setInterval(() => { heroTimeEl.textContent = liveTime(); }, 1000);
heroTimeEl.textContent = liveTime();

// Random access ID
const accessIdEl = document.getElementById('accessId');
function randomizeId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  let id = 'GVT-';
  for (let i = 0; i < 8; i++) id += Math.random() > 0.3 ? chars[Math.floor(Math.random() * chars.length)] : '█';
  accessIdEl.textContent = id;
}
randomizeId();
setInterval(randomizeId, 4000);

// Typewriter
const twEl = document.getElementById('typewriter');
let twStringIdx = 0, twCharIdx = 0, twDeleting = false;

function typewriterTick() {
  const str = TYPEWRITER_STRINGS[twStringIdx];
  if (!twDeleting) {
    twEl.innerHTML = str.slice(0, twCharIdx) + '<span class="cursor">_</span>';
    twCharIdx++;
    if (twCharIdx > str.length) {
      twDeleting = true;
      setTimeout(typewriterTick, 2200);
      return;
    }
  } else {
    twEl.innerHTML = str.slice(0, twCharIdx) + '<span class="cursor">_</span>';
    twCharIdx--;
    if (twCharIdx < 0) {
      twDeleting = false;
      twCharIdx = 0;
      twStringIdx = (twStringIdx + 1) % TYPEWRITER_STRINGS.length;
      setTimeout(typewriterTick, 400);
      return;
    }
  }
  setTimeout(typewriterTick, twDeleting ? 40 : 80);
}
typewriterTick();

// ─── PARTICLE CANVAS ─────────────────────────────────────────────────────────

const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

function spawnParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 14000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.1,
      hue: Math.random() > 0.7 ? 280 : 190 // purple or cyan
    });
  }
}
spawnParticles();
window.addEventListener('resize', spawnParticles, { passive: true });

// Mouse influence
let mx = -9999, my = -9999;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    const dx = p.x - mx, dy = p.y - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      p.vx += dx / dist * 0.04;
      p.vy += dy / dist * 0.04;
    }

    p.vx *= 0.98;
    p.vy *= 0.98;
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.alpha})`;
    ctx.fill();
  });

  // Draw lines between close particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 90) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - d / 90)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animParticles);
}
animParticles();

// ─── ARCHIVE CARDS ───────────────────────────────────────────────────────────

const archiveGrid = document.getElementById('archiveGrid');
let visibleCount  = 3;
let activeFilter  = 'all';

function renderCards() {
  archiveGrid.innerHTML = '';
  const filtered = ARCHIVE_DATA.filter(d => activeFilter === 'all' || d.type === activeFilter);
  const toShow   = filtered.slice(0, visibleCount);

  toShow.forEach((d, i) => {
    const card = document.createElement('article');
    card.className = 'archive-card glass-card';
    card.style.animationDelay = `${i * 80}ms`;
    card.innerHTML = `
      <div class="card-meta">
        <span class="card-tag tag-${d.type}">${d.tag}</span>
        <span class="card-id">${d.id}</span>
      </div>
      <h3 class="card-title">${d.title}</h3>
      <p class="card-desc">${d.desc}</p>
      <div class="card-footer">
        <span class="card-cls cls-${d.cls}">${d.classification}</span>
        <span>${d.date}</span>
      </div>
    `;
    card.addEventListener('click', () => openModal(d));
    archiveGrid.appendChild(card);
  });

  document.getElementById('loadMore').style.display =
    visibleCount >= filtered.length ? 'none' : 'inline-flex';
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    visibleCount = 3;
    renderCards();
  });
});

document.getElementById('loadMore').addEventListener('click', () => {
  visibleCount += 3;
  renderCards();
});

renderCards();

// ─── MODAL ───────────────────────────────────────────────────────────────────

const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalTitle   = document.getElementById('modalTitle');
const modalBody    = document.getElementById('modalBody');
const modalTag     = document.getElementById('modalTag');

function openModal(data) {
  modalTag.textContent   = `FILE ID: ${data.id} // ${data.classification}`;
  modalTitle.textContent = data.title;
  modalBody.innerHTML    = data.body;
  modalOverlay.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modalOverlay.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── STATS COUNTER ───────────────────────────────────────────────────────────

const statItems = document.querySelectorAll('.stat-item');
let statsAnimated = false;

function animateStat(el, target, suffix = '') {
  let current = 0;
  const duration = 1800;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    statItems.forEach((item, i) => {
      const target = parseInt(item.dataset.target, 10);
      const el = document.getElementById('stat' + i);
      const suffix = i === 3 ? '%' : '';
      animateStat(el, target, suffix);
    });
  }
}, { threshold: 0.4 });

const statsSection = document.querySelector('.stats-bar');
if (statsSection) statsObserver.observe(statsSection);

// ─── PROJECTS TIMELINE ───────────────────────────────────────────────────────

const timeline = document.getElementById('timeline');
PROJECTS_DATA.forEach((p, i) => {
  const item = document.createElement('article');
  item.className = 'timeline-item glass-card';
  item.innerHTML = `
    <div class="timeline-dot ${p.status === 'ACTIVE' ? 'active' : ''}"></div>
    <div class="timeline-date">${p.date}</div>
    <h3 class="timeline-title">${p.title}</h3>
    <span class="timeline-status ${p.statusCls}">${p.status}</span>
    <p class="timeline-desc">${p.desc}</p>
  `;
  timeline.appendChild(item);
});

const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.timeline-item').forEach(el => timelineObserver.observe(el));

// ─── STATUS TEXT CYCLING ─────────────────────────────────────────────────────

const statusMessages = [
  'SECURE CHANNEL', 'ENCRYPTED', 'NODE: SHADOW-7',
  'AUTH VERIFIED', 'MONITORING', 'UPLINK ACTIVE'
];
let statusIdx = 0;
const statusTextEl = document.getElementById('statusText');
setInterval(() => {
  statusIdx = (statusIdx + 1) % statusMessages.length;
  statusTextEl.textContent = statusMessages[statusIdx];
}, 3000);

// ─── CLEARANCE FORM ───────────────────────────────────────────────────────────

const clearanceForm  = document.getElementById('clearanceForm');
const formSuccess    = document.getElementById('formSuccess');
const submitBtn      = document.getElementById('submitClearance');

clearanceForm.addEventListener('submit', e => {
  e.preventDefault();
  const agentId   = document.getElementById('agentId').value.trim();
  const agentEmail = document.getElementById('agentEmail').value.trim();
  const level      = document.getElementById('clearanceLvl').value;
  const just       = document.getElementById('justification').value.trim();

  if (!agentId || !agentEmail || !level || !just) {
    submitBtn.textContent = '//  INCOMPLETE FIELDS';
    submitBtn.style.background = 'linear-gradient(135deg, #ff3b5c, #ff3b5c)';
    setTimeout(() => {
      submitBtn.innerHTML = '<span class="btn-text">SUBMIT REQUEST</span>';
      submitBtn.style.background = '';
    }, 2000);
    return;
  }

  // Simulate submission delay
  submitBtn.innerHTML = '<span class="btn-text">TRANSMITTING…</span>';
  submitBtn.disabled = true;

  setTimeout(() => {
    clearanceForm.hidden  = true;
    formSuccess.hidden    = false;
  }, 1400);
});

// ─── FOOTER YEAR ─────────────────────────────────────────────────────────────

document.getElementById('footerYear').textContent = new Date().getFullYear();

// ─── GLITCH EFFECT ON TITLE ──────────────────────────────────────────────────

const titleLines = document.querySelectorAll('.title-line');

function glitchEffect() {
  titleLines.forEach(el => {
    el.style.filter = 'blur(2px) brightness(1.4)';
    el.style.transform = `translateX(${(Math.random() - 0.5) * 6}px)`;
    setTimeout(() => {
      el.style.filter = '';
      el.style.transform = '';
    }, 80);
  });
}

setInterval(() => {
  if (Math.random() < 0.3) glitchEffect();
}, 3500);

// ─── SMOOTH SCROLL (close mobile menu on link click) ─────────────────────────

document.querySelectorAll('.nav-link, .btn').forEach(el => {
  el.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});
