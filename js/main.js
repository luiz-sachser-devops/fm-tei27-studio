/* ==========================================================================
   Food Memories — Three.js Background + Interactions
   ========================================================================== */

(function () {
  'use strict';

  // ───────────────────────────────────────────────
  // 1. THREE.JS PARTICLE SCENE
  // ───────────────────────────────────────────────
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  // Colors from design system
  const palette = [
    new THREE.Color('#B76549'), // terracotta
    new THREE.Color('#A94E37'), // terracotta-dark
    new THREE.Color('#777C56'), // olive
    new THREE.Color('#D5A34D'), // gold
    new THREE.Color('#D9B8A2'), // clay
    new THREE.Color('#E5D7C1'), // paper
  ];

  // --- Floating Particles (ingredient-like organic shapes) ---
  const particleCount = 120;
  const particlesGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const velocities = [];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    sizes[i] = Math.random() * 0.4 + 0.1;

    velocities.push({
      x: (Math.random() - 0.5) * 0.008,
      y: (Math.random() - 0.5) * 0.008,
      z: (Math.random() - 0.5) * 0.004,
      rotSpeed: (Math.random() - 0.5) * 0.002,
    });
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // Create soft radial circle texture for organic particles
  function createSoftParticleTexture() {
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 64;
    texCanvas.height = 64;
    const ctx = texCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.75)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(texCanvas);
  }

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.55,
    map: createSoftParticleTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    sizeAttenuation: true,
    blending: THREE.NormalBlending,
  });

  const particles = new THREE.Points(particlesGeometry, particleMaterial);
  scene.add(particles);

  // --- Floating Organic Shapes (Torus knots, spheres, etc.) ---
  const shapes = [];
  const shapeCount = 8;

  for (let i = 0; i < shapeCount; i++) {
    let geometry;
    const type = Math.floor(Math.random() * 4);
    switch (type) {
      case 0:
        geometry = new THREE.TorusGeometry(0.6 + Math.random() * 0.4, 0.15 + Math.random() * 0.1, 12, 24);
        break;
      case 1:
        geometry = new THREE.SphereGeometry(0.3 + Math.random() * 0.5, 16, 16);
        break;
      case 2:
        geometry = new THREE.TorusKnotGeometry(0.4 + Math.random() * 0.3, 0.08, 48, 8);
        break;
      case 3:
        geometry = new THREE.OctahedronGeometry(0.4 + Math.random() * 0.4, 0);
        break;
    }

    const color = palette[Math.floor(Math.random() * palette.length)];
    const material = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.12 + Math.random() * 0.08,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 20 - 5
    );
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    shapes.push({
      mesh,
      rotSpeed: {
        x: (Math.random() - 0.5) * 0.003,
        y: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.002,
      },
      floatSpeed: 0.0005 + Math.random() * 0.001,
      floatOffset: Math.random() * Math.PI * 2,
    });

    scene.add(mesh);
  }

  // --- Connecting Lines (subtle web) ---
  const linesMaterial = new THREE.LineBasicMaterial({
    color: 0xD8C9B4,
    transparent: true,
    opacity: 0.06,
  });

  const linesGeometry = new THREE.BufferGeometry();
  const linePositions = new Float32Array(particleCount * 2 * 3);
  linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lines = new THREE.LineSegments(linesGeometry, linesMaterial);
  scene.add(lines);

  // --- Mouse & Click interaction ---
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  document.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Gentle particle impulse on click/tap
  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, .sensory-card')) return;
    const clickX = ((e.clientX / window.innerWidth) - 0.5) * 40;
    const clickY = (-(e.clientY / window.innerHeight) + 0.5) * 30;
    const pos = particlesGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      const dx = pos[i * 3] - clickX;
      const dy = pos[i * 3 + 1] - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 12 && dist > 0.01) {
        velocities[i].x += (dx / dist) * 0.04;
        velocities[i].y += (dy / dist) * 0.04;
      }
    }
  });

  // --- Scroll tracking ---
  let scrollProgress = 0;
  window.addEventListener('scroll', () => {
    scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  });

  // --- Animation Loop ---
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Smooth mouse follow
    mouse.x += (mouse.targetX - mouse.x) * 0.03;
    mouse.y += (mouse.targetY - mouse.y) * 0.03;

    // Update particles
    const pos = particlesGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;
      pos[i * 3 + 2] += velocities[i].z;

      // Wrap particles
      if (pos[i * 3] > 30) pos[i * 3] = -30;
      if (pos[i * 3] < -30) pos[i * 3] = 30;
      if (pos[i * 3 + 1] > 30) pos[i * 3 + 1] = -30;
      if (pos[i * 3 + 1] < -30) pos[i * 3 + 1] = 30;
      if (pos[i * 3 + 2] > 15) pos[i * 3 + 2] = -15;
      if (pos[i * 3 + 2] < -15) pos[i * 3 + 2] = 15;
    }
    particlesGeometry.attributes.position.needsUpdate = true;

    // Update connecting lines (connect nearby particles)
    let lineIdx = 0;
    const lp = linesGeometry.attributes.position.array;
    const connectionDist = 8;
    for (let i = 0; i < Math.min(particleCount, 40); i++) {
      for (let j = i + 1; j < Math.min(particleCount, 40); j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < connectionDist && lineIdx < linePositions.length / 3 - 2) {
          lp[lineIdx * 3] = pos[i * 3];
          lp[lineIdx * 3 + 1] = pos[i * 3 + 1];
          lp[lineIdx * 3 + 2] = pos[i * 3 + 2];
          lineIdx++;
          lp[lineIdx * 3] = pos[j * 3];
          lp[lineIdx * 3 + 1] = pos[j * 3 + 1];
          lp[lineIdx * 3 + 2] = pos[j * 3 + 2];
          lineIdx++;
        }
      }
    }
    // Clear remaining line positions
    for (let i = lineIdx; i < linePositions.length / 3; i++) {
      lp[i * 3] = 0;
      lp[i * 3 + 1] = 0;
      lp[i * 3 + 2] = 0;
    }
    linesGeometry.attributes.position.needsUpdate = true;

    // Update shapes
    shapes.forEach((s) => {
      s.mesh.rotation.x += s.rotSpeed.x;
      s.mesh.rotation.y += s.rotSpeed.y;
      s.mesh.rotation.z += s.rotSpeed.z;
      s.mesh.position.y += Math.sin(elapsed * s.floatSpeed * 100 + s.floatOffset) * 0.005;
    });

    // Camera responds to mouse + scroll
    camera.position.x = mouse.x * 2;
    camera.position.y = mouse.y * 2 - scrollProgress * 10;
    camera.lookAt(0, -scrollProgress * 10, 0);

    // Fade particles based on scroll
    particleMaterial.opacity = Math.max(0.1, 0.5 - scrollProgress * 0.4);

    renderer.render(scene, camera);
  }

  animate();

  // --- Resize handler ---
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ───────────────────────────────────────────────
  // 2. SCROLL REVEAL
  // ───────────────────────────────────────────────
  const revealElements = document.querySelectorAll(
    '.section-header, .about-text, .about-visual, .theme-card, .activity-card, ' +
    '.schedule-row:not(.schedule-header-row), .goal-card, .organiser-card, ' +
    '.materials-section, .cta-content, .module-block'
  );

  revealElements.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger children slightly
          const siblings = entry.target.parentElement
            ? Array.from(entry.target.parentElement.children).filter((c) => c.classList.contains('reveal'))
            : [];
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ───────────────────────────────────────────────
  // 3. NAV SCROLL EFFECTS
  // ───────────────────────────────────────────────
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('.section[id]');

  window.addEventListener('scroll', () => {
    // Compact nav on scroll
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Active section tracking
    let current = '';
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 200) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.dataset.section === current) {
        link.classList.add('active');
      }
    });
  });

  // ───────────────────────────────────────────────
  // 4. MOBILE NAV TOGGLE
  // ───────────────────────────────────────────────
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Close menu on link click
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });

  // ───────────────────────────────────────────────
  // 5. SMOOTH SCROLL
  // ───────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = nav.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ───────────────────────────────────────────────
  // 6. PARALLAX ON FLOATING CARDS (desktop)
  // ───────────────────────────────────────────────
  if (window.innerWidth > 1024) {
    const floatingCards = document.querySelectorAll('.floating-card');
    document.addEventListener('mousemove', (e) => {
      const mx = (e.clientX / window.innerWidth - 0.5) * 2;
      const my = (e.clientY / window.innerHeight - 0.5) * 2;

      floatingCards.forEach((card, i) => {
        const depth = (i + 1) * 8;
        const rotateX = my * 3;
        const rotateY = mx * 3;
        const baseRotation = card.classList.contains('card-1') ? -6
          : card.classList.contains('card-2') ? 4
          : 8;
        card.style.transform = `
          rotate(${baseRotation + rotateY * 0.5}deg)
          translate(${mx * depth}px, ${my * depth}px)
          perspective(600px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
        `;
      });
    });
  }

  // ───────────────────────────────────────────────
  // 7. SENSORY VOCABULARY PROMPT CARD DECK
  // ───────────────────────────────────────────────
  const sensoryPrompts = {
    taste: [
      { word: 'Bittersweet & Earthy', prompt: '"Think of a dish whose flavour changed as you grew older. What lingered on your tongue?"' },
      { word: 'Sharp, Briny & Bright', prompt: '"Recall a flavour that immediately transports you to a specific kitchen or table."' },
      { word: 'Warm, Spiced & Comforting', prompt: '"Which taste reminds you of being cared for by someone in your family?"' }
    ],
    aroma: [
      { word: 'Toasted, Smoky & Wood-fired', prompt: '"What smell in a hallway or street makes you pause and remember home?"' },
      { word: 'Citrus Peel & Fresh Herbs', prompt: '"Describe the aroma that signals a celebration or gathering is about to begin."' },
      { word: 'Simmering Broth & Garlic', prompt: '"Which scent is tied to a specific time of day or season in your memory?"' }
    ],
    texture: [
      { word: 'Crisp Crust, Soft Crumb', prompt: '"How does your hand or mouth remember the texture of a dish you helped prepare?"' },
      { word: 'Velvety, Sticky & Grainy', prompt: '"Think of a food where the physical gesture of kneading, stirring, or breaking matters most."' },
      { word: 'Flaky, Tender & Charred', prompt: '"What tactile sensation brings back a specific tool, pot, or table surface?"' }
    ],
    colour: [
      { word: 'Saffron Gold & Terracotta', prompt: '"Which colour on a plate feels like an unmistakable signature of your heritage?"' },
      { word: 'Deep Olive & Sun-ripened Red', prompt: '"Remember the changing colours of an ingredient as it transforms during cooking."' },
      { word: 'Charred Amber & Cream', prompt: '"What visual contrast makes a dish look immediately welcoming or festive?"' }
    ],
    shape: [
      { word: 'Hand-folded & Imperfect', prompt: '"Think of a food whose shape carries the imprint of the person who made it."' },
      { word: 'Layered, Braided & Spiral', prompt: '"What vessel, mould, or cutting ritual gives a remembered dish its form?"' },
      { word: 'Broken & Shared at the Table', prompt: '"Recall a dish meant to be torn, scooped, or portioned together by hand."' }
    ]
  };

  const senseTabs = document.querySelectorAll('.sense-tab');
  const sensoryCard = document.getElementById('sensory-card');
  const cardCategory = document.getElementById('card-category');
  const cardWord = document.getElementById('card-word');
  const cardPrompt = document.getElementById('card-prompt');

  if (sensoryCard && senseTabs.length) {
    let currentSense = 'taste';
    let currentIdx = 0;

    function renderSensoryCard(animate = true) {
      const items = sensoryPrompts[currentSense];
      const item = items[currentIdx % items.length];
      const updateContent = () => {
        cardCategory.textContent = currentSense;
        cardWord.textContent = item.word;
        cardPrompt.textContent = item.prompt;
      };

      if (animate) {
        sensoryCard.classList.add('flipping');
        setTimeout(() => {
          updateContent();
          sensoryCard.classList.remove('flipping');
        }, 180);
      } else {
        updateContent();
      }
    }

    senseTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        senseTabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        currentSense = tab.dataset.sense;
        currentIdx = 0;
        renderSensoryCard(true);
      });
    });

    const nextPrompt = () => {
      currentIdx = (currentIdx + 1) % sensoryPrompts[currentSense].length;
      renderSensoryCard(true);
    };

    sensoryCard.addEventListener('click', nextPrompt);
    sensoryCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextPrompt();
      }
    });
  }

  // ───────────────────────────────────────────────
  // 8. COPY BIBTEX CITATION
  // ───────────────────────────────────────────────
  const copyBtn = document.getElementById('copy-citation-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyBtn && copyFeedback) {
    const bibtex = `@inproceedings{sachser2027foodmemories,
  author    = {Sachser, Luiz and Pimentel, Diana and Van Dyk, Janita and Song, Rosi and Esteves, Augusto and Rosell{\\'o}-Martinez, Sacramento},
  title     = {Food Memories: Exploring Intangible Cultural Heritage Through Embodied Storytelling},
  booktitle = {Proceedings of the 21st International Conference on Tangible, Embedded, and Embodied Interaction (TEI '27)},
  year      = {2027},
  location  = {Lisbon, Portugal},
  publisher = {ACM},
  address   = {New York, NY, USA}
}`;

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibtex);
        copyFeedback.textContent = 'BibTeX citation copied to clipboard.';
      } catch {
        copyFeedback.textContent = 'Copy failed — please copy manually from the proposal PDF.';
      }
      setTimeout(() => {
        copyFeedback.textContent = '';
      }, 4000);
    });
  }

})();
