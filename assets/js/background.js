/**
 * High-Performance Animated Cyber-Particle Background
 * QA Automation & Circuit Network Theme
 */

(function () {
  'use strict';

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrameId = null;
  let isTabActive = true;

  // Configuration
  const MAX_CONNECT_DISTANCE = 140;
  const MOUSE_RADIUS = 160;
  const isMobile = window.innerWidth < 768;
  const PARTICLE_COUNT = isMobile ? 28 : 55;

  const mouse = {
    x: null,
    y: null,
    radius: MOUSE_RADIUS
  };

  // Get colors based on current theme
  function getThemeColors() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      return {
        particle: 'rgba(2, 132, 199, 0.45)',
        accentParticle: 'rgba(5, 150, 105, 0.6)',
        line: '2, 132, 199',
        mouseLine: '5, 150, 105'
      };
    }
    return {
      particle: 'rgba(56, 189, 248, 0.55)',
      accentParticle: 'rgba(16, 185, 129, 0.75)',
      line: '56, 189, 248',
      mouseLine: '0, 242, 254'
    };
  }

  let themeColors = getThemeColors();

  // Particle Class
  class Particle {
    constructor() {
      this.init();
    }

    init() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      // Gentle floating speed
      const speed = isMobile ? 0.35 : 0.55;
      this.vx = (Math.random() - 0.5) * speed;
      this.vy = (Math.random() - 0.5) * speed;
      this.radius = Math.random() * 2 + 1.2;
      this.isAccent = Math.random() > 0.65; // ~35% are emerald / glowing accent nodes
      this.baseRadius = this.radius;
      this.pulseSpeed = 0.02 + Math.random() * 0.02;
      this.pulseAngle = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around edges smoothly
      if (this.x < -10) this.x = width + 10;
      else if (this.x > width + 10) this.x = -10;

      if (this.y < -10) this.y = height + 10;
      else if (this.y > height + 10) this.y = -10;

      // Gentle pulsing size
      this.pulseAngle += this.pulseSpeed;
      this.radius = this.baseRadius + Math.sin(this.pulseAngle) * 0.6;

      // Mouse interactivity (gentle nudge)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Push gently away
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.isAccent ? themeColors.accentParticle : themeColors.particle;
      ctx.shadowBlur = this.isAccent ? 8 : 4;
      ctx.shadowColor = this.isAccent ? 'rgba(16, 185, 129, 0.7)' : 'rgba(56, 189, 248, 0.5)';
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    }
  }

  // Resize canvas to match window
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.scale(dpr, dpr);

    // Reinitialize particles if empty
    if (particles.length === 0) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    }
  }

  // Draw connecting network lines
  function drawConnections() {
    const len = particles.length;
    for (let i = 0; i < len; i++) {
      const p1 = particles[i];

      // Connect to mouse if close
      if (mouse.x !== null && mouse.y !== null) {
        const dxMouse = mouse.x - p1.x;
        const dyMouse = mouse.y - p1.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < mouse.radius) {
          const alpha = (1 - distMouse / mouse.radius) * 0.45;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${themeColors.mouseLine}, ${alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Connect to neighboring particles
      for (let j = i + 1; j < len; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_CONNECT_DISTANCE) {
          const alpha = (1 - dist / MAX_CONNECT_DISTANCE) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${themeColors.line}, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
  }

  // Main Animation Loop
  function animate() {
    if (!isTabActive) return;

    ctx.clearRect(0, 0, width, height);

    // Draw connections first (behind particles)
    drawConnections();

    // Update and draw each particle
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Listeners
  window.addEventListener('resize', () => {
    resize();
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Touch support for mobile devices
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Pause when tab is inactive to save battery/CPU
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      isTabActive = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    } else {
      isTabActive = true;
      animationFrameId = requestAnimationFrame(animate);
    }
  });

  // Watch for theme changes to dynamically update particle palette
  const observer = new MutationObserver(() => {
    themeColors = getThemeColors();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  // Initialize
  resize();
  animate();
})();
