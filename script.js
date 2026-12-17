/* ════════════════════════════════════════════════════════════
   INFYNORA — PREMIUM JAVASCRIPT v2
════════════════════════════════════════════════════════════ */
'use strict';

/* ─── Particle System ───────────────────────────────────────── */
const canvas = document.getElementById('particles-canvas');
const ctx    = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

const COLORS = [
  [0,212,255],    // cyan
  [79,124,255],   // blue
  [155,93,229],   // violet
  [247,37,133],   // pink
  [6,214,160],    // teal
  [255,209,102],  // yellow
];

class Particle {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x = Math.random() * canvas.width;
    this.y = init ? Math.random() * canvas.height : canvas.height + 10;
    this.r = 0.6 + Math.random() * 2.2;
    this.baseOpacity = 0.15 + Math.random() * 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = -(0.2 + Math.random() * 0.55);
    const c = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.color = `rgba(${c[0]},${c[1]},${c[2]},`;
    this.life = 0;
    this.maxLife = 250 + Math.random() * 450;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;

    if (mouse.x !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const d  = Math.hypot(dx, dy);
      if (d < 90) {
        const f = (90 - d) / 90;
        this.x += (dx / d) * f * 2;
        this.y += (dy / d) * f * 2;
      }
    }

    const ratio = this.life / this.maxLife;
    const fade  = ratio < 0.15 ? ratio / 0.15 : ratio > 0.8 ? (1 - ratio) / 0.2 : 1;
    this.op = this.baseOpacity * Math.max(0, fade);

    if (this.life >= this.maxLife || this.y < -10) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.op + ')';
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const n = Math.min(150, Math.floor(canvas.width * canvas.height / 10000));
  for (let i = 0; i < n; i++) {
    const p = new Particle();
    p.life = Math.random() * p.maxLife * 0.9;
    particles.push(p);
  }
}

function drawLines() {
  const maxD = 130;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.hypot(dx, dy);
      if (d < maxD) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,212,255,${(1 - d / maxD) * 0.1})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawLines();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
resizeCanvas(); initParticles(); animate();


/* ─── Navbar ─────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

function updateNav() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  const sections = document.querySelectorAll('section[id]');
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${cur}`);
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


/* ─── Hamburger ──────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = navLinksEl.classList.toggle('open');
  const [s1, s2, s3] = hamburger.querySelectorAll('span');
  if (open) {
    s1.style.transform = 'translateY(7px) rotate(45deg)';
    s2.style.opacity   = '0';
    s3.style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    s1.style.transform = s3.style.transform = '';
    s2.style.opacity   = '';
  }
});

document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
  navLinksEl.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));


/* ─── Scroll Reveal ──────────────────────────────────────────── */
function setupReveal() {
  // Stagger service cards
  document.querySelectorAll('.svc-card').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });
  // Stagger why cards
  document.querySelectorAll('.why-card').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.1}s`;
  });
  // Stagger process steps
  document.querySelectorAll('.proc-step').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.15}s`;
  });
  // Stagger pillars
  document.querySelectorAll('.pillar').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
  });
  // Stagger footer cols
  document.querySelectorAll('.footer-col').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('vis');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .reveal-scale').forEach(el => obs.observe(el));
}
setupReveal();


/* ─── 3D Tilt on Cards ───────────────────────────────────────── */
document.querySelectorAll('.svc-card, .why-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x  = e.clientX - rect.left;
    const y  = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -6;
    const ry = ((x - cx) / cx) *  6;
    card.style.transform    = `translateY(-10px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
    card.style.transition   = 'transform .08s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform .35s cubic-bezier(.4,0,.2,1), box-shadow .35s ease, border-color .35s ease';
  });
});


/* ─── Cursor Glow ────────────────────────────────────────────── */
const glow = Object.assign(document.createElement('div'), { id: 'cursor-glow' });
Object.assign(glow.style, {
  position:'fixed', width:'400px', height:'400px', borderRadius:'50%',
  pointerEvents:'none', zIndex:'1',
  background:'radial-gradient(circle,rgba(0,212,255,.055) 0%,transparent 68%)',
  transform:'translate(-50%,-50%)', top:'0', left:'0', transition:'opacity .3s',
});
document.body.appendChild(glow);

let gx = 0, gy = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
(function animCursor() {
  gx += (cx - gx) * 0.07;
  gy += (cy - gy) * 0.07;
  glow.style.left = gx + 'px';
  glow.style.top  = gy + 'px';
  requestAnimationFrame(animCursor);
})();


/* ─── Smooth Anchor Scroll ────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 82, behavior:'smooth' });
    }
  });
});


/* ─── Contact Form ────────────────────────────────────────────── */
const form    = document.getElementById('contact-form');
const formOk  = document.getElementById('form-ok');
const submitB = document.getElementById('submit-btn');

form?.addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg   = document.getElementById('message').value.trim();

  if (!name || !email || !msg) {
    [{ id:'name', v:name }, { id:'email', v:email }, { id:'message', v:msg }].forEach(f => {
      if (!f.v) {
        const el = document.getElementById(f.id);
        el.focus();
        el.style.borderColor = 'rgba(247,37,133,.7)';
        el.style.boxShadow   = '0 0 0 4px rgba(247,37,133,.15)';
        setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 1800);
      }
    });
    return;
  }

  submitB.disabled  = true;
  submitB.innerHTML = `<span>Sending...</span> <svg class="spin-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".3"/><path d="M21 12a9 9 0 00-9-9"/></svg>`;
  const style = document.createElement('style');
  style.textContent = '.spin-icon{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}';
  document.head.appendChild(style);

  await new Promise(r => setTimeout(r, 1800));

  const svc  = document.getElementById('service').value;
  const subj = encodeURIComponent(`[Infynora] ${svc || 'Inquiry'} — ${name}`);
  const body  = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${svc||'N/A'}\n\nMessage:\n${msg}`);
  window.open(`mailto:infynora1@gmail.com?subject=${subj}&body=${body}`, '_blank');

  submitB.style.display = 'none';
  formOk.classList.add('show');
  form.reset();

  setTimeout(() => {
    formOk.classList.remove('show');
    submitB.style.display = '';
    submitB.disabled = false;
    submitB.innerHTML = `<span>Send Message</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
  }, 5000);
});


/* ─── Colorful typing text in hero ───────────────────────────── */
(function typingEffect() {
  const words  = ['Innovation', 'Intelligence', 'Excellence', 'Transformation', 'The Future'];
  const colors = ['#00d4ff', '#9b5de5', '#f72585', '#06d6a0', '#ffd166'];
  let wi = 0, ci = 0, deleting = false, txt = '';
  const el = document.querySelector('.hero-badge');
  if (!el) return;

  // We just let the badge pulse naturally, skip typing to keep it clean
  // But add a color-cycling border effect instead
  let colorIdx = 0;
  setInterval(() => {
    const c = colors[colorIdx % colors.length];
    if (el) el.style.borderColor = c + '55';
    colorIdx++;
  }, 1800);
})();


/* ─── Hero tag hover ripple ──────────────────────────────────── */
document.querySelectorAll('.hero-tag').forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.transform = 'translateY(-3px) scale(1.06)';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.transform = '';
  });
});


/* ─── Interactive Product Demo Showcase Modal ────────────────── */
(function initProductDemoModal() {
  const DEMOS = {
    tv: {
      badge: 'TV & Digital Signage',
      badgeClass: '',
      title: 'Infynora TV Sync & Signage Demo',
      slides: [
        {
          src: 'imgs/tv imgs/WhatsApp Image 2026-12-16 at 5.59.25 PM.jpeg',
          title: 'TV Sync Control Panel',
          desc: 'Manage multi-location TV groups (Canteen, QA, Main Gate), playback modes, audio, and daily schedules.',
          tag: 'Remote Control'
        },
        {
          src: 'imgs/tv imgs/img2.jpeg',
          title: 'Media Library & Playlist Scheduler',
          desc: 'Organize 200+ media assets with TV-Safe scaling, instant uploads, and custom time-slot playlists.',
          tag: 'Content CMS'
        },
        {
          src: 'imgs/tv imgs/img1.jpeg',
          title: 'Live Signage Display Output',
          desc: 'Full-screen commercial TV playback with live clock overlay, branding badge, and scrolling announcements.',
          tag: 'Live Display'
        }
      ]
    },
    attendance: {
      badge: 'InfynoraHRM Suite',
      badgeClass: 'badge-pink',
      title: 'Attendance & Workforce Management Demo',
      slides: [
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202338.png',
          title: 'Employee Self-Service Dashboard',
          desc: 'Real-time shift status, punch-in widget, weekly hours graph, leave balances, and quick actions.',
          tag: 'Employee Portal'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202353.png',
          title: 'Attendance Logs & Work Duration',
          desc: 'Automated daily time-in/out tracking, total work hours, late-by/early-out flags, and holiday status.',
          tag: 'Time Tracking'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202410.png',
          title: 'Leave Request Drawer',
          desc: 'Quick leave application drawer with leave-type balances, date pickers, and document attachments.',
          tag: 'Leave Mgmt'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202436.png',
          title: 'Compensation & Payroll Records',
          desc: 'Multi-year CTC package history, IT declarations, tax sheets, and downloadable salary slips.',
          tag: 'Payroll Sync'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202500.png',
          title: 'HR Operations Command Center',
          desc: 'Live workforce KPIs, single-punch & absence alerts, onboarding queue, and pending HR actions.',
          tag: 'HR Analytics'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202516.png',
          title: 'Interactive Shift & Roster Planner',
          desc: 'Weekly shift matrix across A/B/C/General shifts with instant shift and weekly-off reassignment.',
          tag: 'Shift Roster'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202528.png',
          title: 'Leave Approvals & CSV Export',
          desc: 'Filterable HR leave approval queue with instant Approve/Reject actions and historical CSV export.',
          tag: 'Approvals'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202557.png',
          title: 'Task Box — Workflow Queue',
          desc: 'Unified approval tracking across onboarding, comp-off, leave, and attendance regularization.',
          tag: 'Workflows'
        },
        {
          src: 'imgs/attandance imgs/Screenshot 2026-12-17 202636.png',
          title: 'HOD Department Leave Portal',
          desc: 'Department head approval view with team filtering, escalation stage badges, and CSV export.',
          tag: 'HOD Portal'
        }
      ]
    }
  };

  const modal       = document.getElementById('demo-modal');
  const backdrop    = document.getElementById('dm-backdrop');
  const closeBtn    = document.getElementById('dm-close');
  const badgeEl     = document.getElementById('dm-badge');
  const titleEl     = document.getElementById('dm-title');
  const counterEl   = document.getElementById('dm-counter');
  const slideImg    = document.getElementById('dm-slide-img');
  const slideTitle  = document.getElementById('dm-slide-title');
  const slideDesc   = document.getElementById('dm-slide-desc');
  const slideTag    = document.getElementById('dm-slide-tag');
  const thumbsEl    = document.getElementById('dm-thumbs');
  const prevBtn     = document.getElementById('dm-prev');
  const nextBtn     = document.getElementById('dm-next');
  const autoplayBtn = document.getElementById('dm-autoplay-btn');
  const autoplayLbl = document.getElementById('dm-autoplay-label');
  const progressBar = document.getElementById('dm-progress-bar');

  if (!modal) return;

  let currentDemo = null;
  let currentIndex = 0;
  let autoPlay = true;
  let timerId = null;
  let progressId = null;
  const SLIDE_MS = 3800;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function stopAutoPlayTimers() {
    clearInterval(timerId);
    clearInterval(progressId);
    timerId = null;
    progressId = null;
  }

  function startAutoPlayTimers() {
    stopAutoPlayTimers();
    if (!autoPlay || !currentDemo) {
      if (progressBar) progressBar.style.width = '0%';
      return;
    }
    const start = performance.now();
    progressId = setInterval(() => {
      const pct = Math.min(((performance.now() - start) / SLIDE_MS) * 100, 100);
      if (progressBar) progressBar.style.width = `${pct}%`;
    }, 50);
    timerId = setTimeout(() => {
      goToSlide(currentIndex + 1, 'next');
    }, SLIDE_MS);
  }

  function updateAutoPlayUI() {
    if (!autoplayBtn || !autoplayLbl) return;
    autoplayBtn.classList.toggle('paused', !autoPlay);
    autoplayLbl.textContent = autoPlay ? 'Auto-Play: ON' : 'Auto-Play: OFF';
  }

  function renderThumbs() {
    thumbsEl.innerHTML = '';
    currentDemo.slides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dm-thumb ${idx === currentIndex ? 'active' : ''}`;
      btn.setAttribute('aria-label', slide.title);
      const img = document.createElement('img');
      img.src = encodeURI(slide.src);
      img.alt = slide.title;
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        const dir = idx >= currentIndex ? 'next' : 'prev';
        goToSlide(idx, dir);
      });
      thumbsEl.appendChild(btn);
    });
  }

  function goToSlide(idx, dir = 'next') {
    if (!currentDemo) return;
    const total = currentDemo.slides.length;
    currentIndex = (idx + total) % total;
    const slide = currentDemo.slides[currentIndex];

    slideImg.classList.remove('anim-next', 'anim-prev');
    void slideImg.offsetWidth;
    slideImg.src = encodeURI(slide.src);
    slideImg.alt = slide.title;
    slideImg.classList.add(dir === 'prev' ? 'anim-prev' : 'anim-next');

    slideTitle.textContent = slide.title;
    slideDesc.textContent  = slide.desc;
    slideTag.textContent   = slide.tag;
    counterEl.textContent  = `${pad(currentIndex + 1)} / ${pad(total)}`;

    thumbsEl.querySelectorAll('.dm-thumb').forEach((t, i) => {
      const isAct = i === currentIndex;
      t.classList.toggle('active', isAct);
      if (isAct) t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });

    startAutoPlayTimers();
  }

  function openDemo(key) {
    const demo = DEMOS[key];
    if (!demo) return;
    currentDemo  = demo;
    currentIndex = 0;
    autoPlay     = true;

    badgeEl.textContent = demo.badge;
    badgeEl.className   = `dm-badge ${demo.badgeClass || ''}`.trim();
    titleEl.textContent = demo.title;

    updateAutoPlayUI();
    renderThumbs();
    goToSlide(0, 'next');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDemo() {
    stopAutoPlayTimers();
    currentDemo = null;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.svc-demo-btn[data-demo]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openDemo(btn.dataset.demo);
    });
  });

  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1, 'prev'));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1, 'next'));
  autoplayBtn?.addEventListener('click', () => {
    autoPlay = !autoPlay;
    updateAutoPlayUI();
    startAutoPlayTimers();
  });

  closeBtn?.addEventListener('click', closeDemo);
  backdrop?.addEventListener('click', closeDemo);

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeDemo();
    else if (e.key === 'ArrowRight') goToSlide(currentIndex + 1, 'next');
    else if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1, 'prev');
    else if (e.key === ' ') {
      e.preventDefault();
      autoPlay = !autoPlay;
      updateAutoPlayUI();
      startAutoPlayTimers();
    }
  });
})();


/* ─── On load reveal visible elements ───────────────────────── */
window.addEventListener('load', () => {
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
      el.classList.add('vis');
    }
  });
});

console.log('%c🚀 Infynora — Innovate Beyond Infinity',
  'color:#00d4ff;font-size:16px;font-weight:900;font-family:system-ui');
console.log('%c✦ AI • Pharma • Attendance • Web • End-to-End',
  'color:#9b5de5;font-size:12px;font-family:system-ui');
