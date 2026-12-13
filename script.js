document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // 2. Hero Equipment Switcher Mini-Card (01/04 .. 04/04)
  const fleetSlides = [
    {
      tag: 'HEAVY EXCAVATORS',
      counter: '01/04',
      heroSrc: 'assets/hero-excavator.png',
      thumb: 'assets/hero-excavator.png',
      alt: 'Yellow heavy hydraulic crawler excavator for earthmoving and infrastructure project support',
      contain: true,
      equipmentName: 'Heavy excavators'
    },
    {
      tag: 'BHARATBENZ TIPPERS',
      counter: '02/04',
      heroSrc: 'assets/hero-tipper.png',
      thumb: 'assets/hero-tipper.png',
      alt: 'Yellow 12-wheel construction tipper truck for bulk material movement',
      contain: true,
      equipmentName: 'BharatBenz 12-wheel / 10-wheel tippers'
    },
    {
      tag: 'BREAKER ATTACHMENTS',
      counter: '03/04',
      heroSrc: 'assets/hero-breaker.png',
      thumb: 'assets/hero-breaker.png',
      alt: 'Yellow hydraulic crawler excavator with rock breaker attachment',
      contain: true,
      equipmentName: 'Excavators with breaker attachments'
    },
    {
      tag: 'MANLIFTS & PLATFORMS',
      counter: '04/04',
      heroSrc: 'assets/hero-manlift.png',
      thumb: 'assets/hero-manlift.png',
      alt: 'Yellow telescopic boom lift manlift aerial work platform',
      contain: true,
      equipmentName: 'Manlifts & aerial work platforms'
    }
  ];

  let currentSlide = 0;
  const switcherTag = document.getElementById('switcherTag');
  const switcherCounter = document.getElementById('switcherCounter');
  const switcherThumb = document.getElementById('switcherThumb');
  const heroMainImage = document.getElementById('heroMainImage');
  const heroReflectionImage = document.getElementById('heroReflectionImage');
  const prevFleetBtn = document.getElementById('prevFleetBtn');
  const nextFleetBtn = document.getElementById('nextFleetBtn');
  const mobilePrevBtn = document.getElementById('mobilePrevBtn');
  const mobileNextBtn = document.getElementById('mobileNextBtn');
  const mobileSliderTag = document.getElementById('mobileSliderTag');
  const mobileSliderDots = document.querySelectorAll('#mobileSliderDots .slider-dot');

  function renderSlide(idx) {
    const item = fleetSlides[idx];
    if (!item || !switcherTag || !switcherCounter || !switcherThumb) return;
    switcherTag.textContent = item.tag;
    switcherCounter.textContent = item.counter;
    switcherThumb.src = item.thumb;
    switcherThumb.alt = item.alt;
    switcherThumb.classList.toggle('is-contain', item.contain);

    if (mobileSliderTag) {
      mobileSliderTag.textContent = item.tag;
    }
    mobileSliderDots.forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    if (heroMainImage) {
      heroMainImage.style.opacity = '0';
      setTimeout(() => {
        heroMainImage.src = item.heroSrc;
        heroMainImage.alt = item.alt;
        if (heroReflectionImage) {
          heroReflectionImage.src = item.heroSrc;
        }
        heroMainImage.style.opacity = '1';
      }, 140);
    }
  }

  if (prevFleetBtn && nextFleetBtn) {
    let autoSlideTimer = null;
    const switcherCard = document.querySelector('.hero-switcher-card');
    const mobileSlider = document.querySelector('.hero-mobile-slider');
    const heroStage = document.querySelector('.hero-stage');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % fleetSlides.length;
      renderSlide(currentSlide);
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + fleetSlides.length) % fleetSlides.length;
      renderSlide(currentSlide);
    };

    const startAutoSlide = () => {
      if (prefersReducedMotion || autoSlideTimer) return;
      autoSlideTimer = window.setInterval(nextSlide, 4000);
    };

    const stopAutoSlide = () => {
      if (!autoSlideTimer) return;
      window.clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    };

    const restartAutoSlide = () => {
      stopAutoSlide();
      startAutoSlide();
    };

    prevFleetBtn.addEventListener('click', () => {
      prevSlide();
      restartAutoSlide();
    });

    nextFleetBtn.addEventListener('click', () => {
      nextSlide();
      restartAutoSlide();
    });

    if (mobilePrevBtn) {
      mobilePrevBtn.addEventListener('click', () => {
        prevSlide();
        restartAutoSlide();
      });
    }

    if (mobileNextBtn) {
      mobileNextBtn.addEventListener('click', () => {
        nextSlide();
        restartAutoSlide();
      });
    }

    mobileSliderDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.slide, 10);
        if (!Number.isNaN(idx)) {
          currentSlide = idx;
          renderSlide(currentSlide);
          restartAutoSlide();
        }
      });
    });

    // Touch swipe support for mobile hero slider
    if (heroStage) {
      let touchStartX = 0;
      heroStage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      heroStage.addEventListener(
        'touchend',
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 40) {
            if (deltaX < 0) nextSlide();
            else prevSlide();
            restartAutoSlide();
          }
        },
        { passive: true }
      );
    }

    [switcherCard, mobileSlider].forEach((el) => {
      if (!el) return;
      el.addEventListener('mouseenter', stopAutoSlide);
      el.addEventListener('mouseleave', startAutoSlide);
      el.addEventListener('focusin', stopAutoSlide);
      el.addEventListener('focusout', startAutoSlide);
    });

    startAutoSlide();
  }

  // 3. Service Detail Modal Data (Verified from Content Guide Pages 10-14)
  const serviceDetails = {
    power: {
      title: 'Power & Electrical Infrastructure',
      intro:
        'Pearlwyn Infra supports power infrastructure projects and electrical utility requirements through civil works capabilities and coordinated equipment supply. We facilitate manlift and aerial work platform supply, rental and deployment for electricity boards and power project requirements, subject to availability and agreed scope.',
      bullets: [
        'Power project support and associated civil works.',
        'Electrical infrastructure and utility-related works.',
        'Supply, rental and deployment of manlifts and aerial work platforms.',
        'Equipment coordination for power and electrical utility site requirements.'
      ]
    },
    telecom: {
      title: 'Telecom & Cable Infrastructure',
      intro:
        'Pearlwyn Infra supports telecom and cable infrastructure development with equipment and civil works capabilities for underground and overhead cable-related activities. Our team coordinates resources for cable trenching, excavation and associated earthworks.',
      bullets: [
        'Telecom infrastructure development support.',
        'Underground and overhead cable-related works.',
        'Cable trenching and excavation.',
        'Associated earthworks and site preparation support.'
      ]
    },
    pipeline: {
      title: 'Pipeline Infrastructure',
      intro:
        'Pearlwyn Infra provides support for gas and water pipeline infrastructure through installation-related civil works and equipment deployment. We coordinate equipment and resources to suit project scope, terrain and material handling requirements.',
      bullets: [
        'Gas pipeline installation support and associated civil works.',
        'Water pipeline installation and infrastructure development support.',
        'Pipeline trenching and excavation.',
        'Backfilling, related material handling and earthworks.'
      ]
    },
    major: {
      title: 'Major Infrastructure Projects',
      intro:
        'Pearlwyn Infra provides equipment and infrastructure support for major civil development projects, including national highways and NHAI-related project requirements, roads, dams and irrigation works. Our capabilities help project teams coordinate earthmoving and equipment needs.',
      bullets: [
        'Dam construction and irrigation project support.',
        'NHAI and national highway project support requirements.',
        'Road construction and development.',
        'Canal construction and rehabilitation.',
        'Large-scale civil earthworks and equipment deployment.'
      ]
    },
    mining: {
      title: 'Mining & Quarry Operations',
      intro:
        'Pearlwyn Infra supports mining and quarry operations through heavy equipment deployment, excavation and bulk material movement. Our fleet capabilities include excavators, breaker attachments and tippers for suitable site requirements.',
      bullets: [
        'Mining and quarry excavation support.',
        'Heavy equipment deployment.',
        'Bulk material transportation.',
        'Earthmoving and material handling.',
        'Excavators and breaker attachments for suitable applications.'
      ]
    }
  };

  const serviceModal = document.getElementById('serviceModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalIntro = document.getElementById('modalIntro');
  const modalBullets = document.getElementById('modalBullets');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  const modalFleetBtn = document.getElementById('modalFleetBtn');
  const serviceSelect = document.getElementById('service');
  const equipmentInput = document.getElementById('equipment');

  function openServiceModal(key) {
    const data = serviceDetails[key];
    if (!data || !serviceModal) return;
    modalTitle.textContent = data.title;
    modalIntro.textContent = data.intro;
    modalBullets.innerHTML = '';
    data.bullets.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      modalBullets.appendChild(li);
    });
    modalQuoteBtn.dataset.prefillService = data.title;
    serviceModal.hidden = false;
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.hidden = true;
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-detail]').forEach((btn) => {
    btn.addEventListener('click', () => openServiceModal(btn.dataset.detail));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeServiceModal);
  if (modalFleetBtn) modalFleetBtn.addEventListener('click', closeServiceModal);
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) closeServiceModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && serviceModal && !serviceModal.hidden) {
      closeServiceModal();
    }
  });

  // 4. Prefill Quote Form from Service or Fleet links
  document.querySelectorAll('[data-prefill-service]').forEach((el) => {
    el.addEventListener('click', () => {
      if (serviceSelect) {
        serviceSelect.value = el.dataset.prefillService;
      }
      if (el.id === 'modalQuoteBtn') {
        closeServiceModal();
      }
    });
  });

  document.querySelectorAll('[data-prefill-equipment]').forEach((el) => {
    el.addEventListener('click', () => {
      if (equipmentInput) {
        equipmentInput.value = el.dataset.prefillEquipment;
      }
      if (serviceSelect && !serviceSelect.value) {
        serviceSelect.value = 'Fleet & Equipment';
      }
    });
  });

  // Prefill from ?service=&equipment= (quote links on other pages)
  const params = new URLSearchParams(window.location.search);
  if (serviceSelect && params.get('service')) serviceSelect.value = params.get('service');
  if (equipmentInput && params.get('equipment')) equipmentInput.value = params.get('equipment');

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Quotation Form Validation & Verified Confirmation State
  const enquiryForm = document.getElementById('enquiryForm');
  const formError = document.getElementById('formError');
  const formSuccess = document.getElementById('formSuccess');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const consent = document.getElementById('consent').checked;

      if (!fullName || !email || !phone) {
        formError.textContent = 'Please complete your full name, business email and phone number.';
        formError.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formError.textContent = 'Please enter a valid business email address.';
        formError.hidden = false;
        return;
      }

      if (!consent) {
        formError.textContent = 'Please confirm consent so our team can review your project enquiry.';
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      enquiryForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && enquiryForm && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      enquiryForm.reset();
      formSuccess.hidden = true;
      enquiryForm.hidden = false;
    });
  }

  // 7. Animated Count-Up for Demo Stats under About
  const statCounters = document.querySelectorAll('.about-stat-num[data-count]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (statCounters.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const animateCounter = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const pad = el.dataset.pad === 'true';
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = (pad && val < 10 ? `0${val}` : String(val)) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    statCounters.forEach((el) => observer.observe(el));
  }
});

