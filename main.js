/**
 * MAIN APPLICATION LOGIC - MATHEUS PORTFOLIO
 */

document.addEventListener('DOMContentLoaded', () => {
  // Configuração Inicial de Estado
  let currentLang = localStorage.getItem('portfolio_lang') || 'pt';

  // Elementos do DOM
  const htmlElem = document.documentElement;
  const btnLang = document.getElementById('btnLang');
  const langLabel = document.getElementById('langLabel');
  const btnMenu = document.getElementById('btnMenu');
  const mobileMenu = document.getElementById('mobileMenu');
  const toTopBtn = document.getElementById('toTop');

  // Elementos de Conteúdo
  const avatarImg = document.getElementById('avatarImg');
  const heroWhatsappBtn = document.getElementById('heroWhatsappBtn');
  const skillsContainer = document.getElementById('skillsContainer');
  const feedbackMarqueeTrack = document.getElementById('feedbackMarqueeTrack');
  const infoEmail = document.getElementById('infoEmail');
  const infoPhone = document.getElementById('infoPhone');
  const contactForm = document.getElementById('contactForm');
  const footerBrand = document.getElementById('footerBrand');

  // Elementos do Modal
  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalCarouselDots = document.getElementById('modalCarouselDots');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalDemoLink = document.getElementById('modalDemoLink');

  let carouselTimer = null;

  // =========================================================================
  // 1. GERENCIADOR DE TEMA (PRETO TOTAL #000000 / BRANCO TOTAL #FFFFFF)
  // =========================================================================

  function setTheme(theme) {
    currentTheme = theme;
    htmlElem.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);

    if (theme === 'light') {
      themeIcon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zM7.05 18.36l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.02-.39-1.41 0z"/>`;
    } else {
      themeIcon.innerHTML = `<path d="M21 14.5A7.5 7.5 0 0110.5 3a6.5 6.5 0 1010.5 11.5Z"/>`;
    }
  }

  // =========================================================================
  // 2. GERENCIADOR DE IDIOMA (MUDANÇA TOTAL AO CLICAR)
  // =========================================================================

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    htmlElem.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    langLabel.textContent = lang === 'pt' ? 'EN' : 'PT';

    const t = PORTFOLIO_DATA.translations[lang];

    // Atualiza 100% dos elementos vinculados com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(elem => {
      const key = elem.getAttribute('data-i18n');
      if (t[key]) {
        elem.textContent = t[key];
      }
    });

    // Placeholders dos campos
    const nameInp = document.getElementById('inputName');
    const emailInp = document.getElementById('inputEmail');
    const phoneInp = document.getElementById('inputPhone');
    const subjInp = document.getElementById('inputSubject');
    const msgInp = document.getElementById('inputMessage');

    if (nameInp) nameInp.placeholder = t.formNamePlaceholder;
    if (emailInp) emailInp.placeholder = t.formEmailPlaceholder;
    if (phoneInp) phoneInp.placeholder = t.formPhonePlaceholder;
    if (subjInp) subjInp.placeholder = t.formSubjectPlaceholder;
    if (msgInp) msgInp.placeholder = t.formMessagePlaceholder;

    // Atualiza projeto principal
    const mainProject = PORTFOLIO_DATA.projects[0];
    if (mainProject) {
      const featuredTitle = document.getElementById('featuredTitle');
      const featuredSubtitle = document.getElementById('featuredSubtitle');
      const featuredDesc = document.getElementById('featuredDesc');
      if (featuredTitle) featuredTitle.textContent = lang === 'pt' ? mainProject.titlePt : mainProject.titleEn;
      if (featuredSubtitle) featuredSubtitle.textContent = lang === 'pt' ? mainProject.subtitlePt : mainProject.subtitleEn;
      if (featuredDesc) featuredDesc.textContent = lang === 'pt' ? mainProject.summaryPt : mainProject.summaryEn;
    }

    // Re-renderiza componentes dinâmicos
    renderSkills();
    renderGoogleReviewsMarquee();
  }

  btnLang.addEventListener('click', () => {
    applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
  });

  // =========================================================================
  // 3. INICIALIZAÇÃO DE DADOS DE MATHEUS
  // =========================================================================

  function initPersonalData() {
    const p = PORTFOLIO_DATA.personal;

    if (avatarImg) avatarImg.src = p.avatarImage;
    if (heroWhatsappBtn) heroWhatsappBtn.href = p.whatsapp;

    if (infoEmail) infoEmail.textContent = p.email;
    if (infoPhone) infoPhone.textContent = p.phone;

    if (footerBrand) footerBrand.textContent = p.name.toUpperCase();

  }

  function renderSkills() {
    skillsContainer.innerHTML = '';
    PORTFOLIO_DATA.skills.forEach(group => {
      const categoryName = currentLang === 'pt' ? group.categoryPt : group.categoryEn;
      const groupElem = document.createElement('div');
      groupElem.className = 'skills-group';

      const tagsHtml = group.items.map(item => `<span class="skill-tag">${item}</span>`).join('');
      groupElem.innerHTML = `
        <div class="skills-group__cat">${categoryName}</div>
        <div class="skills-tags">${tagsHtml}</div>
      `;
      skillsContainer.appendChild(groupElem);
    });
  }

  // =========================================================================
  // 4. MODAL DE DETALHES DO FINANCEFLOW (CARROSSEL AUTOMÁTICO DE TELAS)
  // =========================================================================

  function openProjectModal(project) {
    const title = currentLang === 'pt' ? project.titlePt : project.titleEn;
    const subtitle = currentLang === 'pt' ? project.subtitlePt : project.subtitleEn;
    const desc = currentLang === 'pt' ? project.descPt : project.descEn;

    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalDesc.textContent = desc;
    modalTags.innerHTML = project.tags.map(tag => `<span class="badge">${tag}</span>`).join('');
    modalDemoLink.href = project.demoUrl;

    const gallery = project.gallery || [project.image];
    let currentIndex = 0;

    // Renderiza pontos de navegação (carousel dots)
    if (modalCarouselDots) {
      modalCarouselDots.innerHTML = '';
      gallery.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = `carousel-dot ${idx === 0 ? 'is-active' : ''}`;
        dot.addEventListener('click', () => {
          showSlide(idx);
        });
        modalCarouselDots.appendChild(dot);
      });
    }

    function showSlide(index) {
      currentIndex = index;
      modalImage.style.opacity = '0.3';
      setTimeout(() => {
        modalImage.src = gallery[currentIndex];
        modalImage.style.opacity = '1';
      }, 150);

      if (modalCarouselDots) {
        const dots = modalCarouselDots.querySelectorAll('.carousel-dot');
        dots.forEach((d, i) => {
          d.classList.toggle('is-active', i === currentIndex);
        });
      }
    }

    // Define a primeira imagem
    showSlide(0);

    // Inicia a rotação automática contínua das imagens
    if (carouselTimer) clearInterval(carouselTimer);
    carouselTimer = setInterval(() => {
      let nextIndex = (currentIndex + 1) % gallery.length;
      showSlide(nextIndex);
    }, 2800);

    projectModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectModal(PORTFOLIO_DATA.projects[0]);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('is-open')) {
      closeProjectModal();
    }
  });

  // =========================================================================
  // 5. CARROSSEL DE AVALIAÇÕES ESTILO GOOGLE
  // =========================================================================

  function renderGoogleReviewsMarquee() {
    if (!feedbackMarqueeTrack) return;
    feedbackMarqueeTrack.innerHTML = '';
    const testimonials = PORTFOLIO_DATA.testimonials;

    const googleSvgIcon = `<svg class="google-icon" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29c-.8 1.6-1.29 3.39-1.29 5.39s.49 3.79 1.29 5.39l3.99-3.15z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.19 15.23 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`;

    const marqueeList = [...testimonials, ...testimonials];

    marqueeList.forEach((item) => {
      const quote = currentLang === 'pt' ? item.quotePt : item.quoteEn;
      const stars = '★'.repeat(item.rating) + (item.rating === 4 ? '☆' : '');

      const card = document.createElement('div');
      card.className = 'google-review-card';
      card.innerHTML = `
        <div>
          <div class="google-review__header">
            <span class="google-review__author">${item.author}</span>
            ${googleSvgIcon}
          </div>
          <div class="google-review__stars">${stars}</div>
          <p class="google-review__text">"${quote}"</p>
        </div>
      `;

      feedbackMarqueeTrack.appendChild(card);
    });
  }

  // =========================================================================
  // 6. MENU MOBILE & NAVEGAÇÃO
  // =========================================================================

  if (btnMenu && mobileMenu) {
    btnMenu.addEventListener('click', () => {
      mobileMenu.classList.toggle('is-open');
    });

    mobileMenu.querySelectorAll('.mobile__link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
      });
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      toTopBtn.classList.add('is-visible');
    } else {
      toTopBtn.classList.remove('is-visible');
    }

    const sections = document.querySelectorAll('section[id], main[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('is-active'));
          navLink.classList.add('is-active');
        }
      }
    });
  });

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 7. FORMULÁRIO DE CONTATO
  // =========================================================================

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = PORTFOLIO_DATA.personal;
      const name = document.getElementById('inputName').value.trim();
      const email = document.getElementById('inputEmail').value.trim();
      const phone = document.getElementById('inputPhone').value.trim();
      const subject = document.getElementById('inputSubject').value.trim();
      const message = document.getElementById('inputMessage').value.trim();
      const whatsappMessage = currentLang === 'pt'
        ? `Olá, Matheus!\n\nO meu nome é ${name}.\nE-mail: ${email}\nTelemóvel/WhatsApp: ${phone}\n\nAssunto: ${subject}\n\nMensagem:\n${message}`
        : `Hello, Matheus!\n\nMy name is ${name}.\nEmail: ${email}\nPhone/WhatsApp: ${phone}\n\nSubject: ${subject}\n\nMessage:\n${message}`;

      window.open(`${p.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener');
    });
  }

  // =========================================================================
  // 8. INICIALIZAÇÃO
  // =========================================================================

  initPersonalData();
  applyLanguage(currentLang);
});
