/**
 * Ahnaf Hasan — 3D Artist Portfolio Controller
 * Manages Selected Works gallery rendering, category filtering,
 * multi-render lightbox presentation, navigation, and contact validation.
 */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) link.classList.toggle('active', pos >= top && pos < top + height);
    });
  });

  // Ahnaf Hasan's Actual 3D Projects Dataset (supporting multi-render galleries per project)
  const projects = [
    {
      id: 'kitchen-interior',
      title: 'Minimalist Architectural Kitchen Interior',
      category: 'architecture',
      categoryLabel: 'Architecture',
      focus: '3D Modeling • Texturing • Interior Lighting',
      description:
        'Photorealistic modern kitchen scene featuring veined marble waterfall surfaces, built-in stainless cabinetry, timber flooring, and soft overcast daylight.',
      renders: [
        {
          src: './assets/images/modern-kitchen-interior.jpg',
          alt: 'Minimalist 3D kitchen interior with marble island, stools, and floor-to-ceiling forest view windows'
        }
      ]
    },
    {
      id: 'stylized-character',
      title: 'Stylized Elf Character Study',
      category: 'character',
      categoryLabel: 'Characters & Sculpting',
      focus: 'Character Modeling • Texturing • Studio Lookdev',
      description:
        'Stylized chibi character sculpt with layered twin-tail hair, expressive eye shading, tailored coat and scarf detailing, and soft three-point studio lighting.',
      renders: [
        {
          src: './assets/images/stylized-character.jpg',
          alt: 'Stylized 3D elf character in winter coat and blue scarf holding a floating red heart'
        }
      ]
    },
    {
      id: 'companion-bot',
      title: 'Weathered Hard-Surface Companion Bot',
      category: 'hardsurface',
      categoryLabel: 'Hard-Surface',
      focus: 'Hard-Surface Modeling • Procedural Weathering • Rendering',
      description:
        'Compact mechanical robot featuring painted metal edge wear, surface scratches, emissive cyan optics, articulated legs, and grounded outdoor shadow integration.',
      renders: [
        {
          src: './assets/images/companion-bot.jpg',
          alt: 'Weathered yellow-and-white hard-surface 3D companion robot on stone pavement'
        }
      ]
    },
    {
      id: 'grand-mosque',
      title: 'Grand Desert Mosque Exterior',
      category: 'architecture',
      categoryLabel: 'Architecture',
      focus: 'Architectural Modeling • Geometric Detailing • Environment',
      description:
        'Monumental Islamic architectural visualization with reflective golden domes, tiered minarets, patterned blue-and-white archways, and warm desert terrain.',
      renders: [
        {
          src: './assets/images/mosque-architecture.jpg',
          alt: '3D architectural render of a grand white-and-blue mosque with golden domes on desert dunes'
        }
      ]
    },
    {
      id: 'anatomy-hand',
      title: 'Anatomical Hand Sculpt & Skin Study',
      category: 'character',
      categoryLabel: 'Characters & Sculpting',
      focus: 'Organic Sculpting • Skin Texturing • Dramatic Lighting',
      description:
        'Detailed anatomical hand and forearm study emphasizing palm creases, tendon forms, subtle skin tone variation, and high-contrast studio lighting.',
      renders: [
        {
          src: './assets/images/hand-sculpt.jpg',
          alt: 'Detailed 3D sculpted human hand with realistic palm creases against a dark background'
        }
      ]
    }
  ];

  const galleryEl = document.getElementById('works-gallery');
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  let activeFilter = 'all';

  function renderGallery() {
    const visibleProjects = projects.filter(
      (p) => activeFilter === 'all' || p.category === activeFilter
    );

    galleryEl.innerHTML = visibleProjects
      .map(
        (p) => `
      <article class="work-card" tabindex="0" role="button" aria-label="Open ${p.title}" data-project-id="${p.id}">
        <div class="work-media">
          <img src="${p.renders[0].src}" alt="${p.renders[0].alt}" loading="lazy" />
        </div>
        <div class="work-info">
          <div class="work-meta">
            <span>${p.categoryLabel}</span>
            <span>${p.focus}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
        </div>
      </article>
    `
      )
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'all';
      renderGallery();
    });
  });

  // Large Project Presentation Lightbox
  const lightbox = document.getElementById('project-lightbox');
  const closeBtn = document.getElementById('close-lightbox');
  const lbImg = document.getElementById('lb-image');
  const lbTitle = document.getElementById('lb-title');
  const lbCat = document.getElementById('lb-category');
  const lbDesc = document.getElementById('lb-description');
  const lbFocus = document.getElementById('lb-focus');
  const lbCounter = document.getElementById('lb-counter');
  const lbThumbs = document.getElementById('lb-thumbs');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let currentProjectIndex = 0;
  let currentRenderIndex = 0;

  function renderLightbox() {
    const proj = projects[currentProjectIndex];
    const render = proj.renders[currentRenderIndex];

    lbCat.textContent = proj.categoryLabel;
    lbTitle.textContent = proj.title;
    lbImg.src = render.src;
    lbImg.alt = render.alt;
    lbDesc.textContent = proj.description;
    lbFocus.textContent = proj.focus;

    // If a project has multiple renders, display its thumbnail strip; otherwise allow stepping across portfolio works cleanly
    if (proj.renders.length > 1) {
      lbCounter.textContent = `Render ${currentRenderIndex + 1} of ${proj.renders.length}`;
      lbThumbs.innerHTML = proj.renders
        .map(
          (r, idx) => `
        <button type="button" class="lb-thumb ${idx === currentRenderIndex ? 'active' : ''}" data-render-idx="${idx}" aria-label="View render ${idx + 1}">
          <img src="${r.src}" alt="${r.alt}" />
        </button>
      `
        )
        .join('');
    } else {
      lbCounter.textContent = `Project ${currentProjectIndex + 1} of ${projects.length}`;
      lbThumbs.innerHTML = projects
        .map(
          (p, idx) => `
        <button type="button" class="lb-thumb ${idx === currentProjectIndex ? 'active' : ''}" data-proj-idx="${idx}" aria-label="View ${p.title}">
          <img src="${p.renders[0].src}" alt="${p.renders[0].alt}" />
        </button>
      `
        )
        .join('');
    }
  }

  function openProject(projectId) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    currentProjectIndex = idx;
    currentRenderIndex = 0;
    renderLightbox();
    lightbox.hidden = false;
  }

  function stepNext() {
    const proj = projects[currentProjectIndex];
    if (currentRenderIndex < proj.renders.length - 1) {
      currentRenderIndex++;
    } else {
      currentProjectIndex = (currentProjectIndex + 1) % projects.length;
      currentRenderIndex = 0;
    }
    renderLightbox();
  }

  function stepPrev() {
    if (currentRenderIndex > 0) {
      currentRenderIndex--;
    } else {
      currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
      currentRenderIndex = projects[currentProjectIndex].renders.length - 1;
    }
    renderLightbox();
  }

  galleryEl.addEventListener('click', (e) => {
    const card = e.target.closest('[data-project-id]');
    if (card) openProject(card.dataset.projectId);
  });

  galleryEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-project-id]');
      if (card) {
        e.preventDefault();
        openProject(card.dataset.projectId);
      }
    }
  });

  lbThumbs.addEventListener('click', (e) => {
    const renderBtn = e.target.closest('[data-render-idx]');
    const projBtn = e.target.closest('[data-proj-idx]');
    if (renderBtn) {
      currentRenderIndex = Number(renderBtn.dataset.renderIdx);
      renderLightbox();
    } else if (projBtn) {
      currentProjectIndex = Number(projBtn.dataset.projIdx);
      currentRenderIndex = 0;
      renderLightbox();
    }
  });

  lbPrev.addEventListener('click', stepPrev);
  lbNext.addEventListener('click', stepNext);
  closeBtn.addEventListener('click', () => (lightbox.hidden = true));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') lightbox.hidden = true;
    if (e.key === 'ArrowRight') stepNext();
    if (e.key === 'ArrowLeft') stepPrev();
  });

  // Contact Form Validation
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');

  if (contactForm && feedbackEl) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const msg = document.getElementById('contact-message').value.trim();

      if (name.length < 2) {
        feedbackEl.textContent = 'Please enter your name (at least 2 characters).';
        feedbackEl.className = 'form-feedback err';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedbackEl.textContent = 'Please provide a valid email address.';
        feedbackEl.className = 'form-feedback err';
        return;
      }
      if (msg.length < 10) {
        feedbackEl.textContent = 'Please enter a short message (at least 10 characters).';
        feedbackEl.className = 'form-feedback err';
        return;
      }

      feedbackEl.textContent = `Thank you, ${name}. Your inquiry has been recorded.`;
      feedbackEl.className = 'form-feedback ok';
      contactForm.reset();
    });
  }

  renderGallery();
})();
