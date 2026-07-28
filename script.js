/* ============================================================================
   PORTFOLIO ENGINE: JOÃO VICTOR SOARES // NULLVOIDDEV
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons safely
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
  
  // Real-time Clock
  updateClock();
  setInterval(updateClock, 1000);

  // Core system boot sequence
  runBootSequence();
});

/* ----------------------------------------------------------------------------
   ANIMATION SAFETY LAYER
   ---------------------------------------------------------------------------- */

/**
 * Bulletproof animation helper.
 * If Motion CDN fails/blocks, falls back to GSAP.
 * If GSAP also fails, applies the final keyframes immediately.
 */
function animateSafe(selector, keyframes, options) {
  const duration = (options && options.duration) || 1;
  const delay = (options && options.delay) || 0;
  
  if (typeof motion !== 'undefined' && motion.animate) {
    return motion.animate(selector, keyframes, { duration, delay, easing: options && options.easing });
  } else if (typeof gsap !== 'undefined') {
    const gsapVars = { duration, delay, ease: "power3.out" };
    for (const key in keyframes) {
      const val = keyframes[key];
      if (Array.isArray(val)) {
        // [from, to] keyframes format -> translate to GSAP
        gsapVars[key] = val[1];
        gsap.fromTo(selector, { [key]: val[0] }, gsapVars);
      } else {
        gsapVars[key] = val;
        gsap.to(selector, gsapVars);
      }
    }
    return Promise.resolve();
  } else {
    // Hard fallback: set final state immediately
    const els = document.querySelectorAll(selector);
    els.forEach(el => {
      for (const key in keyframes) {
        const val = keyframes[key];
        el.style[key] = Array.isArray(val) ? val[1] : val;
      }
    });
    return Promise.resolve();
  }
}

/* ----------------------------------------------------------------------------
   BOOT / TERMINAL LOADER SEQUENCE
   ---------------------------------------------------------------------------- */

function runBootSequence() {
  const consoleContainer = document.getElementById('loader-console');
  const loader = document.getElementById('loader');
  
  if (!consoleContainer || !loader) {
    document.body.classList.add('loaded');
    return;
  }
  
  const bootLogs = [
    { text: '> ASSEMBLING DATA CHANNELS...', delay: 300 },
    { text: '> DETECTING SYSTEMS: [GO] [PYTHON] [JS] [SWIFT] [RUBY] [LINUX]', delay: 600 },
    { text: '> BINDING CORE ENGINE: SCROLL-WORLD V2.0...', delay: 900 },
    { text: '> STACK READY. RESOLVING GRAPHIC BUFFER...', delay: 1200 },
    { text: '> SYSTEM READY. INITIALIZING SESSION...', delay: 1500 }
  ];

  bootLogs.forEach(log => {
    setTimeout(() => {
      const p = document.createElement('p');
      p.className = 'console-line';
      p.textContent = log.text;
      consoleContainer.appendChild(p);
      consoleContainer.scrollTop = consoleContainer.scrollHeight;
    }, log.delay);
  });

  // End preloader sequence: add class to body, transition is managed by CSS
  setTimeout(() => {
    document.body.classList.add('loaded');
    
    // Initialize subsequent scripts
    initializeAnimations();
    initScrollWorldBackground();
    initNavTracker();
  }, 2000);
}

/* ----------------------------------------------------------------------------
   HERO TEXT & CONTACT MAGNETIC REVEAL
   ---------------------------------------------------------------------------- */

function initializeAnimations() {
  // Reveal Hero elements safely using try-catch wrapper
  animateSafe("#hero-title-reveal", { opacity: [0, 1], y: [60, 0] }, { duration: 1.2 });
  animateSafe("#hero-sub-reveal", { opacity: [0, 0.75], y: [30, 0] }, { duration: 1.2, delay: 0.2 });
  animateSafe("#hero-cta-reveal", { opacity: [0, 1], y: [30, 0] }, { duration: 1.2, delay: 0.4 });

  // GSAP ScrollTrigger Animations
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Stagger technical stack tags [ GO ], [ PYTHON ] etc.
    gsap.from(".stack-tag", {
      scrollTrigger: {
        trigger: ".stack-grid",
        start: "top 85%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 40,
      scale: 0.95,
      stagger: 0.12,
      duration: 0.8,
      ease: "power3.out"
    });

    // Animate asymmetric project cards
    gsap.utils.toArray(".project-card").forEach(card => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: "power4.out"
      });
    });

    // Floating Levitation Animations for Hero 3D shapes
    gsap.to(".shape-torus", {
      y: "-20px",
      rotation: 6,
      duration: 5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });

    gsap.to(".shape-cube", {
      y: "15px",
      rotation: -10,
      duration: 6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 0.5
    });
  }

  // Setup Magnetic buttons on contact links
  setupMagneticButtons();
}

function setupMagneticButtons() {
  const magneticElements = document.querySelectorAll('.magnetic-btn');
  if (typeof gsap === 'undefined') return; // Requires GSAP for physical mouse interactions

  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const bound = el.getBoundingClientRect();
      const x = e.clientX - bound.left - (bound.width / 2);
      const y = e.clientY - bound.top - (bound.height / 2);
      
      // Magnetic pull scaling factor
      const pullX = x * 0.35;
      const pullY = y * 0.35;
      
      // Use GSAP directly for mousemove to allow instant overwriting and prevent lag
      gsap.to(el, {
        x: pullX,
        y: pullY,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto"
      });
      
      const text = el.querySelector('.btn-inner');
      if (text) {
        gsap.to(text, {
          x: pullX * 0.25,
          y: pullY * 0.25,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    });

    el.addEventListener('mouseleave', () => {
      // Elastic spring snap-back animation
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)",
        overwrite: "auto"
      });
      
      const text = el.querySelector('.btn-inner');
      if (text) {
        gsap.to(text, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)",
          overwrite: "auto"
        });
      }
    });
  });
}

/* ----------------------------------------------------------------------------
   SCROLL-WORLD BACKGROUND GRID & NOISE TEXTURE ENGINE
   ---------------------------------------------------------------------------- */

function initScrollWorldBackground() {
  const canvas = document.getElementById('texture-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let scrollY = window.scrollY;
  let targetScrollY = scrollY;
  let scrollVelocity = 0;
  let lastTime = performance.now();

  // Handle Resize
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Scroll tracking with interpolation
  window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    
    // Update coordinates in the HUD UI
    const coordY = document.getElementById('hud-coord-y');
    if (coordY) {
      coordY.textContent = '0x' + Math.round(window.scrollY).toString(16).toUpperCase().padStart(4, '0');
    }
    
    const coordDepth = document.getElementById('hud-coord-depth');
    if (coordDepth) {
      const depth = (window.scrollY / 120).toFixed(1);
      coordDepth.textContent = `-${depth}m`;
    }
    
    // Fill Scroll bar progress
    const scrollFill = document.getElementById('hud-scroll-fill');
    if (scrollFill) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollFill.style.height = `${progress}%`;
    }
  });

  // Track mouse for X coordinates in HUD
  window.addEventListener('mousemove', (e) => {
    const coordX = document.getElementById('hud-coord-x');
    if (coordX) {
      coordX.textContent = '0x' + Math.round(e.clientX).toString(16).toUpperCase().padStart(4, '0');
    }
  });

  // Core render loop
  function render(time) {
    // Calculate velocity
    const deltaTime = time - lastTime;
    lastTime = time;
    
    const ease = 0.08;
    const prevScrollY = scrollY;
    scrollY += (targetScrollY - scrollY) * ease;
    
    scrollVelocity = (scrollY - prevScrollY) / (deltaTime || 1);
    
    // Clear background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    // Draw tech 3D perspective grid
    drawPerspectiveGrid(ctx, width, height, scrollY, scrollVelocity);

    // Draw background grain noise texture
    drawNoise(ctx, width, height, time);

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

function drawPerspectiveGrid(ctx, w, h, scroll, velocity) {
  ctx.strokeStyle = '#1A1A1A';
  ctx.lineWidth = 1;
  
  // Highlight grid lines red based on scroll speed (velocity warp)
  const maxVel = 5;
  const normalizedVel = Math.min(Math.abs(velocity) / maxVel, 1);
  
  if (normalizedVel > 0.05) {
    ctx.strokeStyle = `rgba(${Math.floor(26 + (255-26)*normalizedVel)}, ${Math.floor(26 - 26*normalizedVel)}, ${Math.floor(26 - 26*normalizedVel)}, 0.45)`;
  }

  const horizon = h * 0.45;
  const numGridLines = 36;
  const spacing = w / numGridLines;
  
  // Warp perspective under velocity skew
  const skew = velocity * 40;

  // 1. Perspective rays from horizon center to screen bottom
  ctx.beginPath();
  for (let i = -10; i <= numGridLines + 10; i++) {
    const startX = w / 2 + skew;
    const startY = horizon;
    const endX = i * spacing;
    const endY = h;
    
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
  }
  ctx.stroke();

  // 2. Horizontal depth lines (hyperbolic spacing)
  ctx.beginPath();
  const speedScale = 0.0006;
  const scrollOffset = (scroll * speedScale) % 1;
  
  const numDepthLines = 22;
  for (let i = 0; i < numDepthLines; i++) {
    const t = (i + scrollOffset) / numDepthLines;
    const ratio = Math.pow(t, 2.5);
    const y = horizon + (h - horizon) * ratio;
    
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  // Grid border boundaries
  ctx.strokeStyle = 'rgba(26, 26, 26, 0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 80, w - 80, h - 120);
}

function drawNoise(ctx, w, h, time) {
  // Draw random high-speed analog pixel noise texture
  const noiseIntensity = 0.045;
  const bufferSize = 128;
  const bufferCanvas = document.createElement('canvas');
  bufferCanvas.width = bufferSize;
  bufferCanvas.height = bufferSize;
  const bCtx = bufferCanvas.getContext('2d');
  const imgData = bCtx.createImageData(bufferSize, bufferSize);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const val = Math.floor(Math.random() * 255);
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
    data[i + 3] = Math.floor(Math.random() * 255 * noiseIntensity);
  }
  bCtx.putImageData(imgData, 0, 0);

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  const pattern = ctx.createPattern(bufferCanvas, 'repeat');
  ctx.fillStyle = pattern;
  
  const speed = 0.2;
  ctx.translate((time * speed) % bufferSize, (time * speed * 1.5) % bufferSize);
  ctx.fillRect(-bufferSize, -bufferSize, w + bufferSize * 2, h + bufferSize * 2);
  ctx.restore();
}

/* ----------------------------------------------------------------------------
   UI INTERACTIONS & NAVIGATION HUD TRACKING
   ---------------------------------------------------------------------------- */

function initNavTracker() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const activeSectionHUD = document.getElementById('hud-section-name');
  if (!sections.length || !activeSectionHUD) return;

  const options = {
    threshold: 0.35,
    rootMargin: "-10% 0px -40% 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update header active links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Update HUD label
        activeSectionHUD.textContent = id.toUpperCase() + '_SECTION';
      }
    });
  }, options);

  sections.forEach(section => {
    observer.observe(section);
  });
}

function updateClock() {
  const now = new Date();
  const utcString = now.toISOString().replace('T', ' ').substring(11, 19) + ' UTC';
  const clockEl = document.getElementById('terminal-clock');
  if (clockEl) {
    clockEl.textContent = utcString;
  }
}
