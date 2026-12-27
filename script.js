// Set to false when Arikizui Lab resumes active development to hide the Current Status banner everywhere
const SHOW_CURRENT_STATUS = false;

function applyStatusBannerVisibility() {
  document.querySelectorAll('.current-status-banner').forEach(el => {
    el.style.display = SHOW_CURRENT_STATUS ? '' : 'none';
  });
}

let revealObserver = null;

function initScrollReveals(container) {
  if (!container) return;
  const targets = container.querySelectorAll(
    '.lc, .showcase-card, .demo-card, .contact-card, .author-card, .banner, .image-container, h2.sh, .note, .table-wrap'
  );

  if (revealObserver) {
    revealObserver.disconnect();
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  });

  targets.forEach((el, idx) => {
    el.classList.remove('is-visible');
    el.classList.add('reveal-item');
    const stagger = (idx % 4) * 65;
    el.style.setProperty('--reveal-delay', stagger + 'ms');
    revealObserver.observe(el);
  });
}

function go(p, sec) {
  document.querySelectorAll('.pg').forEach(x => x.classList.remove('on'));
  document.querySelectorAll('.sb-l').forEach(x => x.classList.remove('on'));
  const el = document.getElementById('pg-' + p);
  if (el) {
    // Re-trigger clean CSS page entrance animation
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
    el.querySelectorAll('pre code:not(.hljs)').forEach(b => hljs.highlightElement(b));
    initScrollReveals(el);
    // Resize hero particle canvases when switching to home or arikizu
    el.querySelectorAll('.hero-particles').forEach(c => {
      if (typeof c._resizeParticles === 'function') c._resizeParticles();
    });
  }

  if (p === 'home' || p === 'landing' || p === 'spatial' || p === 'about') {
    document.body.classList.add('home-active');
  } else {
    document.body.classList.remove('home-active');
  }

  const lnk = document.querySelector('.sb-l[data-p="' + p + '"]');
  if (lnk) lnk.classList.add('on');
  if (sec) setTimeout(() => { const s = document.getElementById(sec); if (s) s.scrollIntoView({behavior:'smooth',block:'start'}); }, 60);
  else window.scrollTo({top:0});
  document.getElementById('sb').classList.remove('open');
  if (p === 'landing') {
    history.replaceState(null, '', location.pathname + location.search);
  } else {
    history.replaceState(null, '', '#' + p + (sec ? '/' + sec : ''));
  }
}

function tsub(id) {
  document.querySelectorAll('.sb-sub').forEach(s => { if(s.id !== id) s.classList.remove('open'); });
  document.getElementById(id)?.classList.toggle('open');
}

function toggleSidebar() {
  if (window.innerWidth <= 860) {
    document.getElementById('sb')?.classList.toggle('open');
    return;
  }
  const collapsed = document.body.classList.toggle('sb-collapsed');
  localStorage.setItem('arikizui_sb_collapsed', collapsed ? '1' : '0');
}

(function() {
  if (localStorage.getItem('arikizui_sb_collapsed') === '1') {
    document.body.classList.add('sb-collapsed');
  }
})();

function toggleTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  localStorage.setItem('theme', next);
  document.getElementById('hljs-dark').disabled = next === 'light';
  document.getElementById('hljs-light').disabled = next === 'dark';
  document.getElementById('themeIcon').innerHTML = next === 'dark'
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
}

(function(){
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.dataset.theme = saved;
    document.getElementById('hljs-dark').disabled = saved==='light';
    document.getElementById('hljs-light').disabled = saved==='dark';
  }
})();

function cc(btn){
  const c = btn.parentElement.querySelector('code').textContent;
  navigator.clipboard.writeText(c);
  btn.textContent = 'Copied!';
  btn.classList.add('copied');
  setTimeout(() => {
    btn.textContent = 'Copy';
    btn.classList.remove('copied');
  }, 1600);
}

const SI = [
  {l:'SightRAG',p:'sightrag',t:'sightrag visual rag image video camera query detection ocr grounding dino reid cli qdrant onnx tensorrt'},
  {l:'Sonarwise',p:'sonarwise',t:'sonarwise audio speech transcription whisper diarization speaker events clap embeddings live streaming microphone'},
  {l:'DocQWise',p:'docqwise',t:'docqwise document pdf ocr extraction table invoice contract graphrag rag read extract retrieve ollama openai'},
  {l:'WavqWise',p:'wavqwise',t:'wavqwise time series forecast anomaly eeg trading arima xgboost chronos sensor signal pipeline sense streaming auto feature engineering dam monitoring weather graphcast aurora colab notebook output png csv json plugin gpu onnx tensorrt'},
  {l:'Adaptive Intelligence',p:'adaptive',t:'adaptive intelligence rl reinforcement learning rag orchestration mcp tools agentic memory context engineering'},
  {l:'LLMEvalKit',p:'llmevalkit',t:'llmevalkit evaluation metrics hallucination compliance hipaa gdpr dpdp security bias prompt injection pii detection'},
  {l:'AntGuard',p:'antguard',t:'antguard guard detect protect privacy security data movement file network process correlation policy profiler'},
  {l:'Quick Start',p:'quickstart',t:'install pip quick start setup getting started'},
  {l:'Ant Studio',p:'antstudio',t:'ant studio cli sdk pipeline tracking docker forecast extract document ask anomaly ollama openai build run control'},
  {l:'Publications',p:'publications',t:'research publications papers arxiv researchgate journal adaptive retrieval pbr shader 3d reconstruction cnc pcb'},
  {l:'Idea to PoC',p:'ideatopoc',t:'idea poc proof of concept vision intelligence multi-agent local-first vision-language vlm object detection segmentation tracking action recognition nemo lifecycle webcam voice agent vk voice conversational ai browser llm litert gemma whisper kokoro tts ollama local computer vision exploration detection segmentation classification generative medium shelf intelligence retail vlm qwen gemma planogram stock responsible ai safety governance compliance llm security pii bias hipaa nist gdpr cosai guardrails chatbot multimodal pdf csv vision audio translator streamlit gemini 107 languages attendance face recognition jetson agx xavier edge diabetic retinopathy detection healthcare medical imaging gradio webapp gendetect vk-gendetectai ai generated content detection deepfake forensic signals explainable image video audio synthetic media provenance'},
  {l:'Spatial Intelligence',p:'spatial',t:'spatial intelligence geoai atlas wildfire flood digital twin 3d reconstruction material pbr ahifa3d'},
  {l:'Wildfire and Flood Prediction',p:'wildfire',t:'wildfire flood prediction digital twin research'},
  {l:'Project Status',p:'projects',t:'projects status active hold stopped completed'},
  {l:'Demos',p:'demos',t:'demo video showcase example workflow multi-library integration pipeline end-to-end llm inference benchmark ollama vllm sglang docgraph docker kubernetes 3d avatar gnm openxr lidar point cloud vision intelligence visual odometry vps opencv text-to-3d omnisight gemini medical medgemma vogue kinetic virtual try-on gaussian splatting 3dgs yolo sam2'},
  {l:'Arikizu OS',p:'arikizu',t:'arikizu os edge runtime rust supervisor worker jetson raspberry pi offline device binary capability api dashboard audit multimodal vision action search agents mcp custom capability troubleshooting promote mediapipe segformer vlm install'},
  {l:'Atlas - Geo Intelligence',p:'atlas',t:'atlas geo intelligence globe cesium 3d voice assistant destinations places reach isochrone transport transit satellite change ndvi ndwi land cover detect route osrm overpass wikipedia wikidata esa worldcover sentinel city2graph farming hazards dams crops flood watch flood risk climate lens surface temperature landsat planetary computer open-meteo rainfall forecast wavqwise google photorealistic 3d tiles cesium ion'},
  {l:'AHIFA3D',p:'ahifa3d',t:'ahifa3d text to 3d reconstruction generative ai controlnet stable diffusion triposr srgan u2net reinforcement learning mesh texture spatial intelligence'},
  {l:'Material PBR',p:'materialpbr',t:'material pbr shader calibration interpretable classification metal non-metal albedo specular smoothness unity computer vision image processing spatial intelligence'},
  {l:'LiDAR Intelligence',p:'lidar',t:'lidar point cloud las laz ply segmentation detection measurement prompt aspect pole road building floor plan area perimeter rooms wall thickness virtual walkthrough spatial navigation python 3d splat'},
];

function search(q){
  const b = document.getElementById('srb');
  if(!q || q.length < 2){ b.classList.remove('show'); return; }
  const lw = q.toLowerCase();
  const h = SI.filter(s => s.t.includes(lw) || s.l.toLowerCase().includes(lw));
  if(!h.length){ b.classList.remove('show'); return; }
  b.innerHTML = h.map(r => '<div class="sr-i" onmousedown="go(\''+r.p+'\');document.getElementById(\'si\').value=\'\'"><b>'+r.l+'</b><br>View documentation</div>').join('');
  b.classList.add('show');
}

function loadHash(){
  const h = location.hash.slice(1);
  if(!h) {
    go('landing');
    return;
  }
  const [p,s] = h.split('/');
  go(p, s || null);
}

/* Scroll Progress, Header Elevation & Back-to-Top */
function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  const bar = document.getElementById('scroll-progress');
  if (bar) bar.style.width = pct + '%';

  const hdr = document.querySelector('.hdr');
  if (hdr) hdr.classList.toggle('scrolled', scrollTop > 16);

  const btt = document.getElementById('back-to-top');
  if (btt) btt.classList.toggle('show', scrollTop > 320);
}

/* Mouse-tracking Spotlight Glow for Cards */
function initSpotlightCards() {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
  }, { passive: true });
}

/* Subtle Interactive Constellation Particles in Hero Banners */
function initHeroParticles() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.hero-particles').forEach(canvas => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    const count = 38;
    const pts = [];

    function seedParticles(targetW, targetH) {
      pts.length = 0;
      for (let i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * targetW,
          y: Math.random() * targetH,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 1.8 + 1.1
        });
      }
    }

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const newW = parent.offsetWidth;
      const newH = parent.offsetHeight;
      if (newW > 0 && newH > 0) {
        const wasZero = (w === 0 || h === 0);
        w = canvas.width = newW;
        h = canvas.height = newH;
        if (wasZero || pts.length === 0) {
          seedParticles(w, h);
        }
      }
    }

    canvas._resizeParticles = resize;
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function step() {
      if (canvas.offsetParent !== null && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
          ctx.fill();

          for (let j = i + 1; j < pts.length; j++) {
            const b = pts[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 135) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.18 * (1 - dist / 135)).toFixed(3) + ')';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

window.addEventListener('hashchange', loadHash);
window.addEventListener('scroll', updateScrollUI, { passive: true });

document.addEventListener('DOMContentLoaded', () => {
  applyStatusBannerVisibility();
  hljs.highlightAll();
  initHeroParticles();
  loadHash();
  updateScrollUI();
  initSpotlightCards();
  initAntColony();
  const yr = document.getElementById('footer-year');
  const now = new Date().getFullYear();
  if (yr) yr.textContent = now;
});

document.addEventListener('click', e => {
  const sb = document.getElementById('sb');
  if(sb.classList.contains('open') && !sb.contains(e.target) && !e.target.closest('.ham')) sb.classList.remove('open');
});

/* ===== NATURAL ANT COLONY FORAGING & PHEROMONE TRAIL SIMULATION ===== */
let antColonyEnabled = localStorage.getItem('arikizui_ants') !== 'off';

function toggleAnts() {
  antColonyEnabled = !antColonyEnabled;
  localStorage.setItem('arikizui_ants', antColonyEnabled ? 'on' : 'off');
  const canvas = document.getElementById('ant-colony-canvas');
  const btn = document.getElementById('antToggleBtn');
  if (canvas) {
    canvas.classList.toggle('hidden', !antColonyEnabled);
    if (!antColonyEnabled) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
    }
  }
  if (btn) btn.classList.toggle('active', antColonyEnabled);
}

function initAntColony() {
  const canvas = document.getElementById('ant-colony-canvas');
  const btn = document.getElementById('antToggleBtn');
  if (!canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    antColonyEnabled = false;
  }
  canvas.classList.toggle('hidden', !antColonyEnabled);
  if (btn) btn.classList.toggle('active', antColonyEnabled);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Colony Hub (Nest) + Resource Nodes placed cleanly in outer margins
  const nest = { x: 72, y: 520, pulse: 0 };
  let nodes = [];
  let customNode = null;

  function layoutColonyNodes() {
    const isMobile = width < 860;
    if (isMobile) {
      nest.x = 28;
      nest.y = Math.min(height - 90, 460);
      nodes = [
        { x: width - 28, y: Math.min(height - 130, 540), phase: 0.4, side: 'cross' }
      ];
    } else {
      const leftMarginX = Math.max(44, Math.min(96, (width - 1040) * 0.35));
      const rightMarginX = width - leftMarginX;
      nest.x = leftMarginX;
      nest.y = Math.min(height - 110, 540);
      nodes = [
        // Node 0: Cross-screen foraging node on the right margin (routes cleanly below hero / content)
        { x: rightMarginX, y: Math.min(height - 120, 510), phase: 0.0, side: 'cross' },
        // Node 1: Left-margin vertical scout node (stays purely in left gutter, never touches cards)
        { x: leftMarginX + 14, y: Math.max(140, 210), phase: 2.1, side: 'left' }
      ];
    }
  }

  function resize() {
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layoutColonyNodes();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const pointer = { x: -9999, y: -9999, active: false };
  const pheromones = [];

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    pointer.active = false;
  }, { passive: true });

  document.addEventListener('click', (e) => {
    if (!antColonyEnabled) return;
    if (e.target.closest('button, a, input, pre, .lc, .showcase-card, .hdr, .sb')) return;
    customNode = {
      x: e.clientX,
      y: e.clientY,
      life: 1.0,
      cargoLeft: 12,
      phase: 0,
      side: 'custom'
    };
  }, { passive: true });

  function normalizeAngle(a) {
    if (!Number.isFinite(a)) return 0;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  // Smooth C1-continuous Bezier / spline trail between nest (A) and target node (B)
  // Never jumps discontinuously across midpoints, eliminating in-place spinning!
  function getTrailWaypoint(ax, ay, bx, by, t, laneSign, timeSec, nodeSide) {
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;

    // Gentle, smooth S-curve meander + dual-lane offset
    const meander = Math.sin(t * Math.PI * 2 + timeSec * 0.45) * 10 + laneSign * 10;

    if (nodeSide === 'cross' && Math.abs(dx) > width * 0.4) {
      // Quadratic-style smooth dip along the bottom corridor (below cards/hero, above footer)
      const corridorY = Math.min(height - 62, Math.max(ay + 35, by + 35));
      const linearY = ay + dy * t;
      const arch = Math.sin(t * Math.PI);
      const baseY = linearY + (corridorY - linearY) * arch * 0.92;
      return {
        x: ax + dx * t + nx * meander,
        y: baseY + ny * meander
      };
    }

    // Left-gutter vertical trail: bow gently outward toward the left screen edge
    const gutterBow = -Math.sin(t * Math.PI) * Math.min(26, dist * 0.12);
    return {
      x: ax + dx * t + gutterBow + nx * meander,
      y: ay + dy * t + ny * meander
    };
  }

  class ColonyAnt {
    constructor(idx, total) {
      this.id = idx;
      this.scale = 0.78 + (idx % 3) * 0.1;
      this.gaitPhase = (idx * 1.7) % (Math.PI * 2);
      this.antennaPhase = Math.random() * Math.PI * 2;
      this.baseSpeed = 40 + (idx % 4) * 5.0;
      this.nodeIdx = idx % Math.max(1, nodes.length);
      this.state = 'outbound';
      this.progress = (idx / total) * 0.88;
      this.carryingCargo = false;
      this.greetTimer = 0;
      this.trailDropTimer = 0;

      const startPt = this.getDesiredPoint(0);
      const aheadPt = this.getDesiredPointAt(0, Math.min(1, this.progress + 0.03));
      this.x = startPt.x;
      this.y = startPt.y;
      this.angle = Math.atan2(aheadPt.y - startPt.y, aheadPt.x - startPt.x);
    }

    getActiveTargetNode() {
      if (customNode && customNode.life > 0.15 && customNode.cargoLeft > 0) {
        return customNode;
      }
      return nodes[this.nodeIdx % nodes.length] || { x: width - 60, y: 480, side: 'cross' };
    }

    getDesiredPointAt(timeSec, prog) {
      const target = this.getActiveTargetNode();
      const clamped = Math.max(0, Math.min(1, prog));
      const t = this.state === 'outbound' ? clamped : (1 - clamped);
      const laneSign = this.state === 'outbound' ? 1 : -1;
      return getTrailWaypoint(nest.x, nest.y, target.x, target.y, t, laneSign, timeSec, target.side);
    }

    getDesiredPoint(timeSec) {
      return this.getDesiredPointAt(timeSec, this.progress);
    }

    update(dt, timeSec, allAnts) {
      this.antennaPhase += dt * 10;

      // Stationary antennae greeting: ant stands still and twitches antennae without spinning body!
      if (this.greetTimer > 0) {
        this.greetTimer -= dt;
        return;
      }

      const targetNode = this.getActiveTargetNode();
      const totalDist = Math.max(140, Math.hypot(targetNode.x - nest.x, targetNode.y - nest.y));

      let speedMult = this.carryingCargo ? 0.94 : 1.06;
      if (pointer.active) {
        const pd = Math.hypot(this.x - pointer.x, this.y - pointer.y);
        if (pd < 75) speedMult *= 1.28;
      }

      // Advance parametric progress steadily
      const advance = ((this.baseSpeed * speedMult) / totalDist) * dt;
      this.progress += advance;

      if (this.progress >= 1) {
        this.progress = 0;
        if (this.state === 'outbound') {
          this.state = 'inbound';
          this.carryingCargo = true;
          this.greetTimer = 0.25;
          if (targetNode === customNode && customNode.cargoLeft > 0) {
            customNode.cargoLeft--;
          }
        } else {
          this.state = 'outbound';
          this.carryingCargo = false;
          nest.pulse = 1.0;
          this.nodeIdx = (this.nodeIdx + 1) % Math.max(1, nodes.length);
          this.greetTimer = 0.20;
        }
        // Smoothly point toward the new return path instead of whipping around
        const nextLook = this.getDesiredPointAt(timeSec, 0.05);
        this.angle = Math.atan2(nextLook.y - this.y, nextLook.x - this.x);
        return;
      }

      // Look slightly ahead along the curve (carrot-pursuit steering prevents overshoot & spinning!)
      const lookAheadProg = Math.min(1, this.progress + 0.035);
      const carrot = this.getDesiredPointAt(timeSec, lookAheadProg);

      let avoidX = 0, avoidY = 0;
      if (pointer.active) {
        const dx = this.x - pointer.x;
        const dy = this.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 78 && d > 1) {
          const push = ((78 - d) / 78) * 32;
          avoidX = (dx / d) * push;
          avoidY = (dy / d) * push;
        }
      }

      const tx = carrot.x + avoidX;
      const ty = carrot.y + avoidY;
      const toX = tx - this.x;
      const toY = ty - this.y;
      const distToCarrot = Math.hypot(toX, toY);

      if (distToCarrot > 0.25 && Number.isFinite(distToCarrot)) {
        const desiredAngle = Math.atan2(toY, toX);
        const diff = normalizeAngle(desiredAngle - this.angle);
        // Cap maximum angular turn rate so an ant can NEVER spin rapidly in place
        const maxTurn = 4.2 * dt;
        const clampedTurn = Math.max(-maxTurn, Math.min(maxTurn, diff * Math.min(1, dt * 7.5)));
        this.angle = normalizeAngle(this.angle + clampedTurn);

        // Always move forward along heading; slow down gently on sharp curves
        const turnSlowdown = Math.max(0.55, Math.cos(diff * 0.7));
        const moveStep = this.baseSpeed * speedMult * turnSlowdown * dt;
        this.x += Math.cos(this.angle) * moveStep;
        this.y += Math.sin(this.angle) * moveStep;
        this.gaitPhase += moveStep * 0.74;
      }

      // Occasional brief antennae greeting with passing opposite-lane colony mate
      if (Math.random() < 0.002) {
        for (let j = 0; j < allAnts.length; j++) {
          const other = allAnts[j];
          if (other !== this && other.state !== this.state && other.greetTimer <= 0) {
            if (Math.hypot(this.x - other.x, this.y - other.y) < 15) {
              this.greetTimer = 0.25;
              other.greetTimer = 0.25;
              break;
            }
          }
        }
      }

      // Drop subtle pheromone trail particles
      this.trailDropTimer += dt;
      if (this.trailDropTimer > (this.carryingCargo ? 0.14 : 0.24)) {
        this.trailDropTimer = 0;
        pheromones.push({
          x: this.x,
          y: this.y,
          alpha: this.carryingCargo ? 0.34 : 0.18,
          isCargoTrail: this.carryingCargo
        });
        if (pheromones.length > 220) pheromones.shift();
      }
    }

    draw(ctx, isDark) {
      if (!Number.isFinite(this.x) || !Number.isFinite(this.y)) return;

      // Softly fade ant opacity if crossing over a content card or reading column so text stays 100% readable
      let contentAlpha = 1.0;
      const activeContent = document.querySelector('.pg.on .lgrid-container, .pg.on .ct');
      if (activeContent) {
        const crect = activeContent.getBoundingClientRect();
        if (this.x > crect.left && this.x < crect.right && this.y > crect.top && this.y < crect.bottom) {
          contentAlpha = 0.14;
        }
      }
      const heroContent = document.querySelector('.pg.on .hero-content');
      if (heroContent) {
        const hrect = heroContent.getBoundingClientRect();
        if (this.x > hrect.left && this.x < hrect.right && this.y > hrect.top && this.y < hrect.bottom) {
          contentAlpha = 0.14;
        }
      }

      const heroEl = document.querySelector('.pg.on .hero-wn3');
      let overHero = false;
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        overHero = this.y >= rect.top && this.y <= rect.bottom;
      }

      let bodyColor, abdomenHi, legColor, outlineCol, shadowCol, cargoColor;
      if (overHero) {
        bodyColor  = '#1e1612';
        abdomenHi  = '#f97316';
        legColor   = '#1e1612';
        outlineCol = 'rgba(255, 237, 213, 0.65)';
        shadowCol  = 'rgba(10, 18, 45, 0.34)';
        cargoColor = '#fde047';
      } else if (isDark) {
        bodyColor  = '#ea8c3a';
        abdomenHi  = '#fed7aa';
        legColor   = '#f59e0b';
        outlineCol = 'rgba(17, 18, 21, 0.75)';
        shadowCol  = 'rgba(0, 0, 0, 0.50)';
        cargoColor = '#38bdf8';
      } else {
        bodyColor  = '#1f1713';
        abdomenHi  = '#c75c2a';
        legColor   = '#2b201a';
        outlineCol = 'rgba(255, 255, 255, 0.55)';
        shadowCol  = 'rgba(15, 23, 42, 0.16)';
        cargoColor = '#1a73e8';
      }

      const s = this.scale * 1.15;
      ctx.save();
      ctx.globalAlpha = contentAlpha;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.scale(s, s);

      // 1. Soft ground shadow
      ctx.fillStyle = shadowCol;
      ctx.beginPath();
      ctx.ellipse(-1, 2.0, 8.0, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. 6 Articulated Legs (Alternating Tripod Gait)
      const legConfigs = [
        [-1,  1.8, -0.58, 4.5, 5.0, 0],
        [ 1,  1.8,  0.58, 4.5, 5.0, Math.PI],
        [-1, -0.2, -1.48, 4.7, 5.4, Math.PI],
        [ 1, -0.2,  1.48, 4.7, 5.4, 0],
        [-1, -2.0, -2.28, 5.2, 6.2, 0],
        [ 1, -2.0,  2.28, 5.2, 6.2, Math.PI]
      ];

      ctx.strokeStyle = legColor;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 1.0;

      for (let i = 0; i < legConfigs.length; i++) {
        const [side, ax, baseAng, femur, tibia, pOff] = legConfigs[i];
        const ph = this.gaitPhase + pOff;
        const swing = Math.sin(ph);
        const lift = Math.max(0, Math.cos(ph));

        const femurAng = baseAng + side * swing * 0.35;
        const kx = ax + Math.cos(femurAng) * femur;
        const ky = Math.sin(femurAng) * femur;

        const tibiaAng = femurAng + side * (0.42 - swing * 0.24);
        const fx = kx + Math.cos(tibiaAng) * (tibia - lift * 0.65);
        const fy = ky + Math.sin(tibiaAng) * (tibia - lift * 0.65);

        ctx.beginPath();
        ctx.moveTo(ax, 0);
        ctx.lineTo(kx, ky);
        ctx.lineTo(fx, fy);
        ctx.stroke();
      }

      // 3. Gaster (Abdomen)
      const gasterBob = Math.sin(this.gaitPhase * 2) * 0.13;
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.ellipse(-6.0, gasterBob, 4.1, 2.7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = abdomenHi;
      ctx.beginPath();
      ctx.ellipse(-6.4, gasterBob - 0.6, 2.1, 0.95, -0.15, 0, Math.PI * 2);
      ctx.fill();

      // 4. Petiole
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.ellipse(-1.8, 0, 1.05, 0.72, 0, 0, Math.PI * 2);
      ctx.fill();

      // 5. Thorax
      ctx.beginPath();
      ctx.ellipse(0.3, 0, 2.4, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // 6. Head
      ctx.beginPath();
      ctx.ellipse(4.3, 0, 2.0, 1.7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = outlineCol;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.ellipse(-6.0, gasterBob, 4.2, 2.8, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 7. Mandibles
      ctx.strokeStyle = legColor;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(6.0, -0.6);
      ctx.lineTo(7.1, -0.22);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(6.0, 0.6);
      ctx.lineTo(7.1, 0.22);
      ctx.stroke();

      // 8. Glowing Data/Nectar Cargo carried in mandibles on inbound trip
      if (this.carryingCargo) {
        ctx.save();
        ctx.fillStyle = cargoColor;
        ctx.shadowColor = cargoColor;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(8.2, 0, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 9. Elbowed Antennae
      const antTwitchL = Math.sin(this.antennaPhase) * 0.16;
      const antTwitchR = Math.cos(this.antennaPhase * 1.15) * 0.16;
      ctx.lineWidth = 0.85;

      ctx.beginPath();
      ctx.moveTo(5.5, -0.8);
      ctx.lineTo(7.9, -2.4 + antTwitchL * 2);
      ctx.lineTo(10.5, -1.6 + antTwitchL * 3.2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(5.5, 0.8);
      ctx.lineTo(7.9, 2.4 + antTwitchR * 2);
      ctx.lineTo(10.5, 1.6 + antTwitchR * 3.2);
      ctx.stroke();

      ctx.restore();
    }
  }

  const antCount = window.innerWidth < 768 ? 5 : 9;
  const ants = [];
  for (let i = 0; i < antCount; i++) {
    ants.push(new ColonyAnt(i, antCount));
  }

  function drawColonyInfrastructure(ctx, isDark, timeSec) {
    if (nest.pulse > 0) nest.pulse = Math.max(0, nest.pulse - 0.025);
    const hubRingR = 11 + nest.pulse * 8 + Math.sin(timeSec * 2.2) * 1.5;

    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(224, 145, 82, 0.32)' : 'rgba(26, 115, 232, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(nest.x, nest.y, hubRingR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(224, 145, 82, 0.45)' : 'rgba(26, 115, 232, 0.35)';
    ctx.beginPath();
    ctx.arc(nest.x, nest.y, 3.2, 0, Math.PI * 2);
    ctx.fill();

    nodes.forEach((nd) => {
      const r = 6 + Math.sin(timeSec * 2.6 + nd.phase) * 1.5;
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(0, 200, 150, 0.32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.5)' : 'rgba(0, 200, 150, 0.48)';
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    if (customNode && customNode.life > 0) {
      customNode.phase += 0.06;
      if (customNode.cargoLeft <= 0) {
        customNode.life -= 0.015;
      }
      const ripple = 8 + (Math.sin(customNode.phase) + 1) * 6;
      ctx.strokeStyle = isDark
        ? 'rgba(251, 211, 141, ' + (customNode.life * 0.45).toFixed(2) + ')'
        : 'rgba(26, 115, 232, ' + (customNode.life * 0.42).toFixed(2) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(customNode.x, customNode.y, ripple, 0, Math.PI * 2);
      ctx.stroke();

      if (customNode.cargoLeft > 0) {
        ctx.fillStyle = isDark ? '#fbd38d' : '#1a73e8';
        ctx.beginPath();
        ctx.arc(customNode.x, customNode.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  let lastTime = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    const timeSec = now / 1000;
    lastTime = now;

    if (antColonyEnabled && !document.hidden) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      const isDark = document.documentElement.dataset.theme === 'dark';

      drawColonyInfrastructure(ctx, isDark, timeSec);

      for (let i = pheromones.length - 1; i >= 0; i--) {
        const p = pheromones[i];
        p.alpha -= dt * 0.055;
        if (p.alpha <= 0) {
          pheromones.splice(i, 1);
          continue;
        }
        if (p.isCargoTrail) {
          ctx.fillStyle = isDark
            ? 'rgba(56, 189, 248, ' + p.alpha.toFixed(3) + ')'
            : 'rgba(253, 224, 71, ' + (p.alpha * 0.9).toFixed(3) + ')';
        } else {
          ctx.fillStyle = isDark
            ? 'rgba(224, 145, 82, ' + (p.alpha * 0.75).toFixed(3) + ')'
            : 'rgba(30, 22, 18, ' + (p.alpha * 0.65).toFixed(3) + ')';
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isCargoTrail ? 1.1 : 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < ants.length; i++) {
        ants[i].update(dt, timeSec, ants);
        ants[i].draw(ctx, isDark);
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
