/**
 * app.js — Cinematic Scroll Portfolio Engine
 * Orchestrates video streaming, scroll mapping, lerped playhead scrubbing,
 * stage shifts, and dynamic DOM rendering from window.CONFIG.
 */

const CONFIG = window.CONFIG;

/* ── 1. Application State ─────────────────────────────────────────── */
const state = {
  scrollY: 0,
  targetFilmTime: 0,
  currentFilmTime: 0,
  isSeeking: false,
  filmLoaded: false,
  totalScrollHeight: 0,
  activeSectionId: 'hero',
  scrollMap: []
};

/* ── 2. DOM Elements ──────────────────────────────────────────────── */
const el = {
  loader: document.getElementById('loader'),
  loaderBar: document.getElementById('loader-bar'),
  loaderPct: document.getElementById('loader-pct'),
  progressBar: document.getElementById('progress-bar'),
  stage: document.getElementById('stage'),
  filmWrap: document.getElementById('film-wrap'),
  video: document.getElementById('film-video'),
  content: document.getElementById('content'),
  scrollHint: document.getElementById('scroll-hint'),
  navLinks: document.querySelectorAll('.nav-link')
};

/* ── 3. Render HTML Content from CONFIG ───────────────────────────── */
function renderContent() {
  const C = CONFIG;

  el.content.innerHTML = `
    <!-- HERO SECTION (Clip 1) -->
    <section id="hero" class="section visible" aria-label="Introduction">
      <div class="hero-inner glass">
        <div class="eyebrow">Performance Marketing</div>
        <div class="hero-intro">HI, I'M</div>
        <h1>${C.IDENTITY.fullName.toUpperCase()}</h1>
        <h3 class="amber-highlight" style="margin-top: 6px;">${C.IDENTITY.title}</h3>
        <p class="hero-tagline">"${C.IDENTITY.tagline}"</p>
        <div class="hero-statement">${C.IDENTITY.alternativeStatement}</div>
        <div class="hero-chips">
          ${C.IDENTITY.positioning.split('|').map(s => `<span class="hero-chip">${s.trim()}</span>`).join('')}
        </div>
      </div>
    </section>

    <!-- ABOUT SECTION (Clip 2) -->
    <section id="about" class="section" aria-label="About Sanjeev Kumar">
      <div class="about-panel glass">
        <div class="eyebrow">${C.ABOUT.heading}</div>
        <h2>${C.ABOUT.mainTitle}</h2>
        ${C.ABOUT.introParagraphs.map(p => `<p>${p}</p>`).join('')}
        <div class="stats-grid">
          ${C.ABOUT.stats.map(s => `
            <div class="stat-card">
              <span class="stat-val">${s.value}</span>
              <span class="stat-lbl">${s.label}</span>
            </div>
          `).join('')}
        </div>
        <div class="about-statement">"${C.ABOUT.statement}"</div>
      </div>
    </section>

    <!-- EXPERIENCE SECTION (Clip 3 - Interactive Timeline) -->
    <section id="experience" class="section" aria-label="Professional Experience">
      <div class="exp-panel glass">
        <div class="eyebrow">CAREER TIMELINE</div>
        <h2>10+ YEARS PROVEN IMPACT</h2>
        <p style="margin-bottom: 8px;">Explore ${C.EXPERIENCE.length} roles across Delhi NCR and international markets.</p>
        <div class="exp-timeline-wrap">
          ${C.EXPERIENCE.map((exp, idx) => `
            <div class="exp-item">
              <div class="exp-period">${exp.period} · ${exp.location}</div>
              <div class="exp-role">${exp.role}</div>
              <div class="exp-company">${exp.company}</div>
              <ul class="exp-bullets">
                ${exp.achievements.map(ach => `<li class="exp-bullet">${ach}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- WORK SECTION (Clip 4 - Featured Projects around Laptop) -->
    <section id="work" class="section" aria-label="Featured Projects">
      <div class="work-panel glass">
        <div class="eyebrow">CASE STUDIES</div>
        <h2>FEATURED PERFORMANCE PROJECTS</h2>
        <div class="project-tabs" role="tablist">
          ${C.PROJECTS.map((proj, idx) => `
            <button class="project-tab-btn ${idx === 0 ? 'active' : ''}" data-target="${proj.id}" role="tab">
              0${idx + 1} · ${proj.tag.split(' ')[0]}
            </button>
          `).join('')}
        </div>
        <div class="project-cards-container">
          ${C.PROJECTS.map((proj, idx) => `
            <div id="${proj.id}" class="project-card ${idx === 0 ? 'active' : ''}">
              <span class="proj-client-tag">${proj.client} · ${proj.tag}</span>
              <div class="proj-title">${proj.title}</div>
              <p class="proj-desc"><strong>Strategy:</strong> ${proj.strategy}</p>
              ${proj.keyInsight ? `<p class="about-statement" style="margin: 10px 0;">"${proj.keyInsight}"</p>` : ''}
              
              <div class="proj-results-grid">
                ${proj.results.map(r => `
                  <div class="proj-result-item">
                    <span class="proj-metric-val">${r.metric}</span>
                    <span class="proj-metric-lbl">${r.label}</span>
                  </div>
                `).join('')}
              </div>

              ${proj.chartData ? `
                <div class="camp-chart">
                  ${proj.chartData.map(c => `
                    <div class="camp-row">
                      <span>${c.location}</span>
                      <div class="camp-bar-track">
                        <div class="camp-bar-fill" style="width: ${c.cpl.includes('1,092') ? '90%' : c.cpl.includes('1,805') ? '70%' : '60%'}"></div>
                      </div>
                      <span class="amber-highlight">${c.cpl}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <div class="proj-note">${proj.periodNote}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SKILLS SECTION (Clip 5) -->
    <section id="skills" class="section" aria-label="Skills & Expertise">
      <div class="skills-panel glass">
        <div class="eyebrow">CAPABILITIES</div>
        <h2>SKILLS & TOOLKIT</h2>
        <p>Comprehensive performance marketing stack honed over a decade of high-budget campaign execution.</p>
        <div class="skills-cats">
          ${C.SKILLS.map(cat => `
            <div>
              <div class="skills-cat-title"><span>${cat.icon}</span> ${cat.category}</div>
              <div class="skill-chips">
                ${cat.items.map(item => `<span class="skill-chip">${item}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- RÉSUMÉ SECTION (Clip 6 Part 1 - Drop-down Screen) -->
    <section id="resume" class="section" aria-label="Curriculum Vitae">
      <div class="resume-drop-card glass">
        <div class="resume-header">
          <div>
            <div class="eyebrow">${C.RESUME.title}</div>
            <h2>SANJEEV KUMAR</h2>
            <p>${C.RESUME.subtitle}</p>
          </div>
          <a href="${C.RESUME.downloadUrl}" class="resume-btn-download" download="Sanjeev_Kumar_Resume.pdf">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
            </svg>
            ${C.RESUME.downloadText}
          </a>
        </div>

        <div class="resume-section-block">
          <div class="resume-sec-title">Education</div>
          ${C.EDUCATION.map(edu => `
            <p style="margin-bottom: 4px;"><strong>${edu.degree}</strong> — ${edu.institution}</p>
          `).join('')}
        </div>

        <div class="resume-section-block">
          <div class="resume-sec-title">Certifications</div>
          <div class="cert-badges">
            ${C.CERTIFICATIONS.map(cert => `
              <span class="cert-badge">${cert.name}${cert.issuer ? ` · <em>${cert.issuer}</em>` : ''}</span>
            `).join('')}
          </div>
        </div>

        <div class="resume-section-block">
          <div class="resume-sec-title">Executive Summary</div>
          <p>${C.ABOUT.introParagraphs[0]}</p>
          <p>${C.ABOUT.introParagraphs[1]}</p>
        </div>
      </div>
    </section>

    <!-- CONTACT SECTION (Clip 6 Part 2 - Waving with Amber Frame) -->
    <section id="contact" class="section" aria-label="Contact">
      <div class="contact-panel glass">
        <div class="eyebrow">GET IN TOUCH</div>
        <h2>${C.CONTACT.heading}</h2>
        <p style="white-space: pre-line; margin-bottom: 18px;">${C.CONTACT.supportingText}</p>
        
        <div class="contact-cta-buttons">
          <a href="mailto:${C.IDENTITY.email}" class="contact-btn contact-btn-primary">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Email Sanjeev
          </a>
          <a href="tel:${C.IDENTITY.phone.replace(/[^0-9+]/g, '')}" class="contact-btn contact-btn-secondary">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            Call
          </a>
          <a href="${C.IDENTITY.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-btn contact-btn-secondary">
            LinkedIn
          </a>
        </div>

        <div class="contact-info-list">
          <div class="contact-info-item">
            <svg class="contact-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span>${C.IDENTITY.location}</span>
          </div>
          <a href="mailto:${C.IDENTITY.email}" class="contact-info-item">
            <svg class="contact-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>${C.IDENTITY.email}</span>
          </a>
          <a href="tel:${C.IDENTITY.phone.replace(/[^0-9+]/g, '')}" class="contact-info-item">
            <svg class="contact-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <span>${C.IDENTITY.phone}</span>
          </a>
        </div>
      </div>

      <!-- Résumé sheet held in the character's hands (desktop) -->
      <aside id="held-resume" aria-label="Résumé summary">
        <div class="held-scroll">
          <div class="held-eyebrow">${C.RESUME.title}</div>
          <div class="held-name">${C.IDENTITY.fullName}</div>
          <div class="held-role">${C.IDENTITY.title}</div>
          <div class="held-title">Experience</div>
          ${C.EXPERIENCE.slice(0, 5).map(exp => `
            <div class="held-row">
              <div><strong>${exp.company}</strong><br>${exp.role}</div>
              <span>${(exp.period.match(/\d{4}|Present/g) || []).filter((y, i, a) => a.indexOf(y) === i).join('–')}</span>
            </div>
          `).join('')}
          <div class="held-row">
            <div><strong>Earlier roles</strong><br>${C.EXPERIENCE.slice(5).map(exp => exp.company).join(', ')}</div>
            <span>2015–2018</span>
          </div>
          <div class="held-title">Education</div>
          ${C.EDUCATION.map(edu => `
            <div class="held-row"><div><strong>${edu.degree}</strong><br>${edu.institution}</div></div>
          `).join('')}
        </div>
        <a href="${C.RESUME.downloadUrl}" class="held-btn" download="Sanjeev_Kumar_Resume.pdf">Download résumé</a>
      </aside>
    </section>
  `;

  // Attach tab switching listeners for project cards
  document.querySelectorAll('.project-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.project-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.project-card').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const targetCard = document.getElementById(btn.dataset.target);
      if (targetCard) targetCard.classList.add('active');
    });
  });
}

/* ── 4. Build Scroll Mapping Table ────────────────────────────────── */
function buildScrollMap() {
  state.scrollMap = [];
  let accumulatedPx = 0;
  const vh = window.innerHeight;

  CONFIG.FILM.segments.forEach(seg => {
    const segmentPx = seg.h * vh;
    state.scrollMap.push({
      startPx: accumulatedPx,
      endPx: accumulatedPx + segmentPx,
      tStart: seg.t[0],
      tEnd: seg.t[1],
      isHold: seg.isHold || false,
      id: seg.id || null
    });
    accumulatedPx += segmentPx;
  });

  state.totalScrollHeight = accumulatedPx;
  document.body.style.height = `${state.totalScrollHeight}px`;
}

/** Map current scroll position in pixels to film time in seconds */
function scrollYToFilmTime(y) {
  const clampedY = Math.max(0, Math.min(y, state.totalScrollHeight));
  
  for (let i = 0; i < state.scrollMap.length; i++) {
    const seg = state.scrollMap[i];
    if (clampedY <= seg.endPx || i === state.scrollMap.length - 1) {
      if (seg.isHold || seg.tStart === seg.tEnd) {
        return seg.tStart;
      }
      const range = seg.endPx - seg.startPx;
      if (range <= 0) return seg.tStart;
      const progress = Math.max(0, Math.min(1, (clampedY - seg.startPx) / range));
      return seg.tStart + (seg.tEnd - seg.tStart) * progress;
    }
  }
  return CONFIG.FILM.duration;
}

/** Get horizontal stage shift in vw based on film time */
function getStageShift(t) {
  if (window.innerWidth <= 760) return 0;
  const shifts = CONFIG.FILM.stageShifts;
  if (!shifts || shifts.length === 0) return 0;

  if (t <= shifts[0].time) return shifts[0].shift;
  if (t >= shifts[shifts.length - 1].time) return shifts[shifts.length - 1].shift;

  for (let i = 0; i < shifts.length - 1; i++) {
    const cur = shifts[i];
    const nxt = shifts[i + 1];
    if (t >= cur.time && t <= nxt.time) {
      const p = (t - cur.time) / (nxt.time - cur.time);
      // smooth cubic ease
      const ease = p * p * (3 - 2 * p);
      return cur.shift + (nxt.shift - cur.shift) * ease;
    }
  }
  return 0;
}

/* ── 5. Responsive Stage Fit (16:9) ──────────────────────────────── */
function updateStageDimensions() {
  if (window.innerWidth <= 760) return; // Handled in CSS for mobile
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const aspect = 16 / 9;
  let w = vw;
  let h = vw / aspect;
  if (h > vh) {
    h = vh;
    w = vh * aspect;
  }
  el.filmWrap.style.width = `${w}px`;
  el.filmWrap.style.height = `${h}px`;
}

/* ── 6. Section Visibility & Active Navigation ────────────────────── */
const SECTION_ORDER = ['hero', 'about', 'experience', 'work', 'skills', 'resume', 'contact'];

function updateActiveSection(y) {
  let activeId = 'hero';
  const vh = window.innerHeight;

  SECTION_ORDER.forEach((id, idx) => {
    const seg = state.scrollMap.find(s => s.id === id);
    if (!seg) return;

    const nextId = SECTION_ORDER[idx + 1];
    const nextSeg = nextId ? state.scrollMap.find(s => s.id === nextId) : null;
    const endBound = nextSeg ? nextSeg.startPx - 0.2 * vh : state.totalScrollHeight;

    const isVisible = y >= (seg.startPx - 0.3 * vh) && y < endBound;
    const secEl = document.getElementById(id);
    if (secEl) {
      secEl.classList.toggle('visible', isVisible);
    }
    if (y >= (seg.startPx - 0.35 * vh)) {
      activeId = id;
    }
  });

  state.activeSectionId = activeId;

  // Update top navigation active underline
  el.navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === activeId);
  });

  // Progress Bar width
  const maxScroll = state.totalScrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (y / maxScroll) * 100 : 0;
  el.progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

}

/* ── 7. Scroll Listener ───────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  state.scrollY = window.scrollY;
  state.targetFilmTime = scrollYToFilmTime(state.scrollY);
  updateActiveSection(state.scrollY);

  if (state.scrollY > 30) {
    el.scrollHint.classList.add('hidden');
  } else {
    el.scrollHint.classList.remove('hidden');
  }
}, { passive: true });

/* ── 8. Navigation Click Smooth Scroll ────────────────────────────── */
function setupNavigation() {
  document.querySelectorAll('.nav-link, .nav-brand').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href').replace('#', '');
      const targetSeg = state.scrollMap.find(s => s.id === targetId);
      if (targetSeg) {
        // Scroll to the hold segment following this section id
        const idx = state.scrollMap.indexOf(targetSeg);
        const holdSeg = state.scrollMap[idx + 1] && state.scrollMap[idx + 1].isHold
          ? state.scrollMap[idx + 1]
          : targetSeg;

        window.scrollTo({
          top: holdSeg.startPx + 10,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ── 9. Video Preload with Fetch + Progress ───────────────────────── */
async function preloadFilm() {
  const isMobile = window.innerWidth <= 760;
  const videoSrc = isMobile ? 'media/film_mobile.mp4' : 'media/film.mp4';

  try {
    const response = await fetch(videoSrc);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);

    const contentLength = Number(response.headers.get('content-length')) || 0;
    const reader = response.body.getReader();
    const chunks = [];
    let received = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;

      if (contentLength > 0) {
        const percent = Math.min(100, Math.round((received / contentLength) * 100));
        el.loaderBar.style.width = `${percent}%`;
        el.loaderPct.textContent = `${percent}%`;
      } else {
        el.loaderBar.style.width = '70%';
        el.loaderPct.textContent = 'Loading...';
      }
    }

    const blob = new Blob(chunks, { type: 'video/mp4' });
    el.video.src = URL.createObjectURL(blob);

  } catch (err) {
    console.warn('Blob preload failed, falling back to direct video src:', err);
    el.video.src = videoSrc;
  }

  // Ensure metadata is ready
  await new Promise(resolve => {
    if (el.video.readyState >= 1) {
      resolve();
    } else {
      el.video.addEventListener('loadedmetadata', resolve, { once: true });
      el.video.addEventListener('error', resolve, { once: true });
    }
  });

  el.video.pause();
  el.video.currentTime = 0;
  state.filmLoaded = true;

  el.loaderBar.style.width = '100%';
  el.loaderPct.textContent = '100%';

  setTimeout(() => {
    el.loader.classList.add('hidden');
  }, 400);
}

/* ── 10. iOS First-Touch Audio/Video Unlock ────────────────────────── */
function setupIosUnlock() {
  const unlock = () => {
    el.video.play().then(() => el.video.pause()).catch(() => {});
    document.removeEventListener('touchstart', unlock);
  };
  document.addEventListener('touchstart', unlock, { once: true });
}

/* ── 11. Main RAF Animation Loop (Lerping + Seeking + Shift) ──────── */
function animationLoop() {
  requestAnimationFrame(animationLoop);

  // Smooth lerp playhead
  const delta = state.targetFilmTime - state.currentFilmTime;
  state.currentFilmTime += delta * CONFIG.FILM.lerpFactor;
  state.currentFilmTime = Math.max(0, Math.min(CONFIG.FILM.duration, state.currentFilmTime));

  // Only seek when difference exceeds threshold and video is not already seeking
  if (state.filmLoaded && !state.isSeeking) {
    const diff = Math.abs(state.currentFilmTime - el.video.currentTime);
    if (diff > CONFIG.FILM.seekThreshold) {
      el.video.currentTime = state.currentFilmTime;
    }
  }

  // Résumé sheet: only once the film itself shows the hands in place
  const holding = state.activeSectionId === 'contact'
    && window.innerWidth > 760
    && el.video.currentTime >= 20.7;
  el.filmWrap.classList.toggle('holding', holding);
  document.getElementById('held-resume').classList.toggle('active', holding);

  // Shift video horizontally on desktop to keep character positioned relative to text
  if (window.innerWidth > 760) {
    const shiftVw = getStageShift(state.currentFilmTime);
    el.filmWrap.style.transform = `translateX(${shiftVw}vw)`;
  }
}

el.video.addEventListener('seeking', () => { state.isSeeking = true; });
el.video.addEventListener('seeked', () => { state.isSeeking = false; });

/* ── 12. Resize Handler ───────────────────────────────────────────── */
window.addEventListener('resize', () => {
  buildScrollMap();
  updateStageDimensions();
  updateActiveSection(window.scrollY);
});

/* ── 13. Initialization ───────────────────────────────────────────── */
async function init() {
  renderContent();
  buildScrollMap();
  updateStageDimensions();
  setupNavigation();
  setupIosUnlock();

  // Start RAF loop immediately
  requestAnimationFrame(animationLoop);

  // Initial trigger
  updateActiveSection(0);

  // Preload video and reveal
  await preloadFilm();
}

init();
