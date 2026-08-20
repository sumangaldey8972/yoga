/**
 * PRĀNA SANCTUARY & WELLNESS - JAVASCRIPT LOGIC
 * Ultra-premium, accessible, performant interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNavigation();
  initScrollAnimations();
  initPracticeListInteractive();
  initTestimonialSlider();
  initBookingModal();
  initClassFilters();
  initScheduleDayTabs();
  initEventFilters();
  initContactForm();
  initNewsletterForm();
  initSmoothScroll();
});

/* ==========================================================================
   1. STICKY FROSTED HEADER
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNavigation() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const navLinks = document.querySelectorAll('.mobile-nav-links a');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  backdrop.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   3. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-up');
  if (!animatedElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    animatedElements.forEach(el => el.classList.add('in-view'));
  }
}

/* ==========================================================================
   4. INTERACTIVE PRACTICE SHOWCASE (HOMEPAGE)
   ========================================================================== */
function initPracticeListInteractive() {
  const practiceItems = document.querySelectorAll('.practice-item');
  const previewImg = document.getElementById('practicePreviewImg');
  const previewTitle = document.getElementById('practicePreviewTitle');
  const previewDesc = document.getElementById('practicePreviewDesc');

  if (!practiceItems.length || !previewImg) return;

  practiceItems.forEach(item => {
    const activate = () => {
      practiceItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const imgSrc = item.getAttribute('data-img');
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');

      if (imgSrc && previewImg) {
        previewImg.style.opacity = '0.3';
        previewImg.style.transform = 'scale(1.05)';
        setTimeout(() => {
          previewImg.src = imgSrc;
          previewImg.style.opacity = '1';
          previewImg.style.transform = 'scale(1.0)';
        }, 150);
      }

      if (previewTitle && title) previewTitle.textContent = title;
      if (previewDesc && desc) previewDesc.textContent = desc;
    };

    item.addEventListener('mouseenter', activate);
    item.addEventListener('click', activate);
  });
}

/* ==========================================================================
   5. SINGLE-FOCUS TESTIMONIAL CAROUSEL
   ========================================================================== */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!slides.length) return;

  let currentIndex = 0;
  let timer = null;

  const showSlide = (index) => {
    slides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    currentIndex = index;
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % slides.length;
    showSlide(next);
  };

  const startAutoPlay = () => {
    timer = setInterval(nextSlide, 7000);
  };

  const stopAutoPlay = () => {
    if (timer) clearInterval(timer);
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      stopAutoPlay();
      showSlide(idx);
      startAutoPlay();
    });
  });

  const container = document.querySelector('.testimonial-container');
  if (container) {
    container.addEventListener('mouseenter', stopAutoPlay);
    container.addEventListener('mouseleave', startAutoPlay);
  }

  startAutoPlay();
}

/* ==========================================================================
   6. UNIVERSAL BOOKING MODAL
   ========================================================================== */
function initBookingModal() {
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const closeBtn = document.querySelector('.modal-close-btn');
  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('bookingService');
  const modalBody = document.getElementById('modalBody');
  const successState = document.getElementById('modalSuccessState');
  const successMsg = document.getElementById('successServiceName');

  if (!modalBackdrop) return;

  const openModal = () => {
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (modalBody) modalBody.style.display = 'block';
    if (successState) successState.classList.remove('active');
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-booking-modal, [data-book-class], [data-book-event]');
    if (!trigger) return;

    e.preventDefault();
    const serviceName = trigger.getAttribute('data-book-class') || trigger.getAttribute('data-book-event');

    if (serviceSelect && serviceName) {
      let optionExists = false;
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase()) ||
            serviceSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          optionExists = true;
          break;
        }
      }
      if (!optionExists) {
        const newOpt = new Option(serviceName, serviceName, true, true);
        serviceSelect.add(newOpt);
      }
    }

    openModal();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
      closeModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Securing Mat...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Confirm Reservation';
        }
        if (modalBody) modalBody.style.display = 'none';
        if (successState) {
          successState.classList.add('active');
          if (successMsg && serviceSelect) {
            successMsg.textContent = serviceSelect.options[serviceSelect.selectedIndex].text;
          }
        }
        bookingForm.reset();
      }, 700);
    });
  }
}

/* ==========================================================================
   7. CLASS FILTERS (CLASSES PAGE)
   ========================================================================== */
function initClassFilters() {
  const filterBtns = document.querySelectorAll('.class-filter-btn');
  const classCards = document.querySelectorAll('.class-row-card');

  if (!filterBtns.length || !classCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      classCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || (filterValue === 'beginner' && card.dataset.level === 'beginner')) {
          card.style.display = 'grid';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   8. WEEKLY SCHEDULE DAY TABS (CLASSES PAGE)
   ========================================================================== */
function initScheduleDayTabs() {
  const dayTabs = document.querySelectorAll('.day-tab');
  const scheduleRows = document.querySelectorAll('.schedule-day-row');

  if (!dayTabs.length || !scheduleRows.length) return;

  dayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dayTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const selectedDay = tab.getAttribute('data-day');

      scheduleRows.forEach(row => {
        const rowDay = row.getAttribute('data-day');
        if (selectedDay === 'all' || rowDay === selectedDay) {
          row.style.display = 'grid';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   9. EVENT FILTERS (EVENTS PAGE)
   ========================================================================== */
function initEventFilters() {
  const filterBtns = document.querySelectorAll('.event-filter-btn');
  const eventCards = document.querySelectorAll('.retreat-card, .event-schedule-row');

  if (!filterBtns.length || !eventCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      eventCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = card.classList.contains('retreat-card') ? 'block' : 'grid';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   10. CONTACT FORM VALIDATION & TOAST
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactInquiryForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
    }

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Inquiry';
      }
      showToast('Thank you. Your message has been received with mindfulness.');
      contactForm.reset();
    }, 800);
  });
}

/* ==========================================================================
   11. NEWSLETTER SUBSCRIPTION
   ========================================================================== */
function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');
  if (!forms.length) return;

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value) {
        showToast('Welcome to our mindful circle. Seasonal reflections will be sent to your inbox.');
        input.value = '';
      }
    });
  });
}

/* ==========================================================================
   12. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A880" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/* ==========================================================================
   13. SMOOTH SCROLL FOR INTERNAL ANCHORS
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
