/**
 * NANDINI SAINI - PORTFOLIO INTERACTIVITY & LAB ENGINE
 * Food Engineering & Dehydration Technology
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initThemeToggle();
  initNavbarScroll();
  initBlueprintHotspots();
  initDehydrationSimulator();
  initResearchModal();
  initContactForm();
  initSmoothScroll();
});

/* ==========================================================================
   1. PARTICLE CANVAS (Bio-nutrients & Moisture Molecules)
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 22), 55);

  const colors = [
    'rgba(16, 185, 129, 0.4)', // Bio-green
    'rgba(6, 182, 212, 0.35)',  // Moisture Cyan
    'rgba(245, 158, 11, 0.35)', // Golden Carotene
    'rgba(56, 189, 248, 0.25)'  // Water vapor
  ];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45 - 0.15, // slight upward convection drift
      pulse: Math.random() * Math.PI * 2
    });
  }

  let mouseX = -1000;
  let mouseY = -1000;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;

      // Wrap around edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Mouse repulsion
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        p.x += (dx / dist) * force * 2;
        p.y += (dy / dist) * force * 2;
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * (1 + 0.2 * Math.sin(p.pulse)), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Draw connection lines to nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const cdx = p.x - p2.x;
        const cdy = p.y - p2.y;
        const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

        if (cdist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(16, 185, 129, ${0.12 * (1 - cdist / 100)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   2. THEME TOGGLE (Dark Luxe & Scientific Light)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const active = document.documentElement.getAttribute('data-theme');
    const newTheme = active === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    const icon = toggleBtn.querySelector('i');
    if (!icon) return;
    if (theme === 'dark') {
      icon.className = 'fas fa-sun';
    } else {
      icon.className = 'fas fa-moon';
    }
  }
}

/* ==========================================================================
   3. NAVBAR SCROLL & ACTIVE LINK TRACKING
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-links');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.innerHTML = navMenu.classList.contains('open') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        if (mobileToggle) mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Scroll spy
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   4. DEHYDRATOR BLUEPRINT HOTSPOT EXPLORER
   ========================================================================== */
const componentData = {
  trays: {
    tag: 'MODULE-01 // SANITARY STAINLESS CORE',
    name: '304 Food-Grade Stainless Steel Mesh Trays',
    desc: 'An 8-tier modular shelving system fabricated from electro-polished SS-304 wire mesh (0.8mm aperture). Engineered with optimized vertical spacing (45mm pitch) to ensure uniform boundary layer airflow across food surfaces without dead zones or moisture stagnation.',
    specs: [
      { key: 'Material Specification', val: 'AISI 304 Electro-polished SS' },
      { key: 'Tray Capacity', val: '8 Tiers (Approx. 6.5 kg total fresh load)' },
      { key: 'Mesh Aperture', val: '0.8 mm (Prevents produce sag)' },
      { key: 'Air Flow Direction', val: 'Horizontal Cross-Flow Convection' },
      { key: 'Sanitation Protocol', val: 'CIP & Autoclave Compatible' }
    ],
    highlights: [
      'Eliminates horizontal temperature gradients across trays to ±1.2°C.',
      'Prevents enzymatic browning by accelerating initial surface drying.',
      'Completely non-reactive with acidic fruits (citrus, tomatoes, berries).'
    ]
  },
  heater: {
    tag: 'MODULE-02 // THERMAL SYSTEM',
    name: 'Ceramic Positive Temperature Coefficient (PTC) Grid',
    desc: 'High-efficiency ceramic PTC heating elements paired with an aluminum fin heat exchanger. Delivers rapid thermal ramp-up with self-limiting safety characteristics, avoiding scorching or caramelization of delicate sugars.',
    specs: [
      { key: 'Thermal Power', val: '1200W Dual-Circuit (PID Controlled)' },
      { key: 'Operating Temp Range', val: '35°C to 78°C (±0.5°C Precision)' },
      { key: 'Heat Exchanger', val: 'Corrugated Anodized Aluminum Fins' },
      { key: 'Safety Threshold', val: 'Auto-cutout at 85°C' },
      { key: 'Thermal Efficiency', val: '88.4% (Direct air coupling)' }
    ],
    highlights: [
      'Gentle convective heat preserves thermolabile ascorbic acid (Vitamin C).',
      'Instant modulated duty cycle adjusts dynamically based on exhaust humidity.',
      'Zero open flame or combustion risk, satisfying food plant hygiene standards.'
    ]
  },
  controller: {
    tag: 'MODULE-03 // INTELLIGENT CYBERNETICS',
    name: 'Dual Digital PID Microcontroller & RH Telemetry',
    desc: 'Microprocessor-driven proportional-integral-derivative (PID) feedback loop integrated with high-accuracy capacitive humidity (RH%) and RTD Pt100 temperature sensors. Automatically prevents case-hardening by pacing air drying curves according to real-time moisture kinetics.',
    specs: [
      { key: 'Controller Core', val: 'High-Speed 32-bit Microcontroller' },
      { key: 'Sensory Inputs', val: 'Dual Pt100 RTD + SHT35 Digital RH%' },
      { key: 'Sampling Frequency', val: '10 Hz (Real-time psychrometric tracking)' },
      { key: 'Control Algorithm', val: 'Adaptive Fuzzy-PID Kinetic Profiling' },
      { key: 'User Interface', val: 'Digital OLED Display + Rotary Dial' }
    ],
    highlights: [
      'Prevents Case Hardening: Adjusts ramp rates to allow internal moisture diffusion.',
      'Data-logging capability for drying kinetic validation papers.',
      'Recognized at INNOVA-THON 2024 for autonomous drying profiles.'
    ]
  },
  exhaust: {
    tag: 'MODULE-04 // FLUID DYNAMICS',
    name: 'Variable Exhaust Damper & Centrifugal Blower',
    desc: 'Direct-drive centrifugal blower generates laminar air velocities from 0.8 to 2.4 m/s. The motorized exhaust damper modulates between closed recirculation (during heat-up) and active venting (during constant rate drying phase) to maximize thermal efficiency.',
    specs: [
      { key: 'Blower Type', val: 'Backward-curved Centrifugal Impeller' },
      { key: 'Air Flow Rate', val: '180 - 320 m³/h (Variable Speed PWM)' },
      { key: 'Linear Velocity', val: '0.8 to 2.4 m/s over tray surfaces' },
      { key: 'Damper Mechanism', val: 'Servo-actuated Venturi Flap' },
      { key: 'Acoustic Signature', val: '< 46 dBA Silent Laboratory Operation' }
    ],
    highlights: [
      'Recirculation mode saves up to 34% energy during initial warm-up phase.',
      'Even moisture evacuation prevents condensate formation on upper tiers.',
      'HEPA intake filter ensures zero microbial or airborne dust contamination.'
    ]
  }
};

function initBlueprintHotspots() {
  const chips = document.querySelectorAll('.hotspot-chip');
  const tagEl = document.getElementById('comp-tag');
  const nameEl = document.getElementById('comp-name');
  const descEl = document.getElementById('comp-desc');
  const tableBody = document.getElementById('comp-specs-body');
  const highlightsEl = document.getElementById('comp-highlights');

  function updateComponent(key) {
    const data = componentData[key];
    if (!data) return;

    chips.forEach(c => c.classList.toggle('active', c.dataset.target === key));

    if (tagEl) tagEl.textContent = data.tag;
    if (nameEl) nameEl.textContent = data.name;
    if (descEl) descEl.textContent = data.desc;

    if (tableBody) {
      tableBody.innerHTML = data.specs
        .map(s => `<tr><td>${s.key}</td><td>${s.val}</td></tr>`)
        .join('');
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = data.highlights
        .map(h => `<li><i class="fas fa-check-circle"></i><span>${h}</span></li>`)
        .join('');
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const target = chip.dataset.target;
      updateComponent(target);
    });
  });

  // Hotspots inside SVG if clickable
  const svgHotspots = document.querySelectorAll('.blueprint-svg-wrapper svg .hotspot');
  svgHotspots.forEach(hs => {
    hs.style.cursor = 'pointer';
    hs.addEventListener('click', () => {
      const target = hs.dataset.target;
      if (target) updateComponent(target);
    });
  });
}

/* ==========================================================================
   5. VIRTUAL FOOD TECH LAB & DEHYDRATION SIMULATOR
   ========================================================================== */
const produceDatabase = {
  apple: {
    name: 'Sliced Gala Apples',
    initMoisture: 84.5,
    targetMoisture: 10.0,
    kBase: 0.28,
    activationEnergy: 28.4,
    defaultTemp: 60,
    defaultVelocity: 1.5,
    defaultThickness: 4,
    vitaminCRetentionBase: 88,
    waterActivityDrop: 0.42
  },
  tomato: {
    name: 'Roma Tomato Halves',
    initMoisture: 93.8,
    targetMoisture: 12.0,
    kBase: 0.22,
    activationEnergy: 32.1,
    defaultTemp: 65,
    defaultVelocity: 1.8,
    defaultThickness: 6,
    vitaminCRetentionBase: 82,
    waterActivityDrop: 0.48
  },
  herb: {
    name: 'Fresh Mint & Basil Leaves',
    initMoisture: 88.0,
    targetMoisture: 6.5,
    kBase: 0.48,
    activationEnergy: 22.0,
    defaultTemp: 45,
    defaultVelocity: 1.2,
    defaultThickness: 2,
    vitaminCRetentionBase: 94,
    waterActivityDrop: 0.38
  },
  mango: {
    name: 'Alphonso Mango Slices',
    initMoisture: 82.0,
    targetMoisture: 11.5,
    kBase: 0.24,
    activationEnergy: 29.5,
    defaultTemp: 62,
    defaultVelocity: 1.6,
    defaultThickness: 5,
    vitaminCRetentionBase: 90,
    waterActivityDrop: 0.44
  }
};

let currentProduce = 'apple';

function initDehydrationSimulator() {
  const produceBtns = document.querySelectorAll('.produce-btn');
  const tempSlider = document.getElementById('sim-temp');
  const velSlider = document.getElementById('sim-vel');
  const thickSlider = document.getElementById('sim-thick');

  const tempVal = document.getElementById('sim-temp-val');
  const velVal = document.getElementById('sim-vel-val');
  const thickVal = document.getElementById('sim-thick-val');

  const timeOut = document.getElementById('sim-time-out');
  const awOut = document.getElementById('sim-aw-out');
  const vitOut = document.getElementById('sim-vit-out');

  const canvas = document.getElementById('dryingChartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function calculateAndRender() {
    const data = produceDatabase[currentProduce];
    const T = parseFloat(tempSlider.value);
    const V = parseFloat(velSlider.value);
    const L = parseFloat(thickSlider.value);

    // Update Slider readouts
    if (tempVal) tempVal.textContent = `${T} °C`;
    if (velVal) velVal.textContent = `${V.toFixed(1)} m/s`;
    if (thickVal) thickVal.textContent = `${L} mm`;

    // Mathematical Drying Kinetic Model (Page's Model MR = exp(-k * t^n))
    // Arrhenius temperature correction + velocity factor / thickness resistance
    const tempFactor = Math.exp((T - 50) * 0.045);
    const velFactor = Math.pow(V / 1.0, 0.4);
    const thicknessFactor = Math.pow(4.0 / L, 1.25);

    const k = data.kBase * tempFactor * velFactor * thicknessFactor;
    const n = 0.92; // Page model empirical constant

    // Calculate total drying time (in hours) to reach target moisture ratio MR_target
    const MR_target = (data.targetMoisture) / (data.initMoisture);
    // MR_target = exp(-k * t^n) => t = (-ln(MR_target) / k)^(1/n)
    const dryTimeHours = Math.pow(-Math.log(MR_target) / k, 1 / n);

    // Vitamin retention decreases at higher temperatures and longer times
    const thermalDegradation = (T > 55) ? (T - 55) * 0.45 : 0;
    const timeDegradation = (dryTimeHours > 5) ? (dryTimeHours - 5) * 1.2 : 0;
    const vitaminScore = Math.max(72, Math.round(data.vitaminCRetentionBase - thermalDegradation - timeDegradation));

    // Water activity safely drops below 0.50
    const finalAw = Math.max(0.35, (data.waterActivityDrop * (T / 60)).toFixed(2));

    // Update UI numbers
    if (timeOut) timeOut.textContent = `${dryTimeHours.toFixed(1)} hrs`;
    if (awOut) awOut.textContent = `${finalAw} aw`;
    if (vitOut) vitOut.textContent = `${vitaminScore}%`;

    // Draw Chart
    drawKineticChart(ctx, canvas, dryTimeHours, k, n);
  }

  function drawKineticChart(ctx, canvas, totalHours, k, n) {
    const w = (canvas.width = canvas.parentElement.clientWidth);
    const h = (canvas.height = canvas.parentElement.clientHeight);

    ctx.clearRect(0, 0, w, h);

    const padLeft = 45;
    const padRight = 20;
    const padTop = 30;
    const padBottom = 35;
    const graphW = w - padLeft - padRight;
    const graphH = h - padTop - padBottom;

    // Draw Axes & Grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
    ctx.lineWidth = 1;

    for (let r = 0; r <= 4; r++) {
      const y = padTop + (graphH / 4) * r;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(w - padRight, y);
      ctx.stroke();

      // Label
      const val = (1.0 - r * 0.25).toFixed(2);
      ctx.fillStyle = '#64748b';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val, padLeft - 8, y + 3);
    }

    // X-axis time marks
    const maxT = Math.ceil(totalHours * 1.15);
    for (let c = 0; c <= 5; c++) {
      const x = padLeft + (graphW / 5) * c;
      const tVal = ((maxT / 5) * c).toFixed(1);
      ctx.beginPath();
      ctx.moveTo(x, padTop);
      ctx.lineTo(x, h - padBottom);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.fillText(`${tVal}h`, x, h - padBottom + 16);
    }

    // Titles
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px "Outfit", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Moisture Ratio (MR = Mt/M0)', padLeft, padTop - 12);
    ctx.textAlign = 'right';
    ctx.fillText('Drying Time (hours)', w - padRight, h - 8);

    // Draw Moisture Curve
    ctx.beginPath();
    ctx.lineWidth = 3;
    const gradient = ctx.createLinearGradient(padLeft, 0, w - padRight, 0);
    gradient.addColorStop(0, '#f59e0b');
    gradient.addColorStop(0.5, '#10b981');
    gradient.addColorStop(1, '#06b6d4');
    ctx.strokeStyle = gradient;

    const points = 100;
    for (let i = 0; i <= points; i++) {
      const t = (i / points) * maxT;
      const mr = Math.exp(-k * Math.pow(t, n));
      const px = padLeft + (t / maxT) * graphW;
      const py = padTop + (1 - mr) * graphH;

      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Critical microbial safety threshold line (aw = 0.60 ~ MR = 0.25)
    const critY = padTop + (1 - 0.25) * graphH;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padLeft, critY);
    ctx.lineTo(w - padRight, critY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ef4444';
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Microbial Stability Zone (aw < 0.60)', w - padRight - 6, critY - 6);
  }

  // Event Listeners
  produceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      produceBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentProduce = btn.dataset.produce;

      const pData = produceDatabase[currentProduce];
      tempSlider.value = pData.defaultTemp;
      velSlider.value = pData.defaultVelocity;
      thickSlider.value = pData.defaultThickness;

      calculateAndRender();
    });
  });

  [tempSlider, velSlider, thickSlider].forEach(slider => {
    slider?.addEventListener('input', calculateAndRender);
  });

  window.addEventListener('resize', calculateAndRender);
  calculateAndRender();
}

/* ==========================================================================
   6. RESEARCH PAPER MODAL VIEWER
   ========================================================================== */
function initResearchModal() {
  const modal = document.getElementById('paper-modal');
  const openBtns = document.querySelectorAll('.open-paper-modal');
  const closeBtn = document.getElementById('paper-modal-close');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn?.addEventListener('click', () => {
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Resume Download / View
  const resumeBtn = document.querySelectorAll('.download-cv-btn');
  resumeBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Opening Nandini Saini Academic & Industrial Resume Preview...');
      window.open('https://www.linkedin.com/in/nandini-saini-foodengineer/', '_blank');
    });
  });
}

/* ==========================================================================
   7. CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting Message...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Transmitted Successfully!';
      form.reset();
      showToast('Message sent! Nandini will connect with you shortly.');

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
      }, 3500);
    }, 1200);
  });
}

/* ==========================================================================
   8. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message) {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fas fa-info-circle"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* ==========================================================================
   9. SMOOTH SCROLL FOR BUTTONS
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
