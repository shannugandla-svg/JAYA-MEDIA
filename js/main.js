/**
 * ====================================================================
 * JAYA MEDIA / EVENT MANAGEMENT PORTFOLIO - CORE SCRIPTS
 * ====================================================================
 * Features:
 * - Dynamic configuration hydration from js/config.js
 * - Responsive mobile navigation drawer
 * - Smooth anchor scrolling with header offset
 * - Portfolio category filtering
 * - Interactive Lightbox for portfolio projects
 * - Service-to-form preselection
 * - Client-side form validation with transparent mailto: email drafting
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initSiteConfig();
  initHeaderScroll();
  initHeroSlider();
  initMobileNav();
  initPortfolioFilter();
  initPortfolioLightbox();
  initServiceInquiryLinks();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------
 * 1. SITE CONFIGURATION HYDRATION
 * -------------------------------------------------------------------- */
function initSiteConfig() {
  if (typeof window.SITE_CONFIG === 'undefined') return;
  const cfg = window.SITE_CONFIG;

  // Hydrate all text elements with data-config attribute
  document.querySelectorAll('[data-config]').forEach(el => {
    const key = el.getAttribute('data-config');
    if (cfg[key]) {
      el.textContent = cfg[key];
    }
  });

  // Hydrate Email Links
  if (cfg.email) {
    document.querySelectorAll('[data-config-email-href]').forEach(el => {
      el.setAttribute('href', `mailto:${cfg.email}`);
    });
  }

  // Hydrate Phone Call Links
  if (cfg.phoneNumberClean) {
    document.querySelectorAll('[data-config-phone-href]').forEach(el => {
      el.setAttribute('href', `tel:${cfg.phoneNumberClean.replace(/\s+/g, '')}`);
    });
  }

  // Hydrate WhatsApp Links
  if (cfg.whatsappPhone) {
    let cleanNumber = cfg.whatsappPhone.replace(/[^0-9]/g, '');
    if (cleanNumber.length === 10) {
      cleanNumber = '91' + cleanNumber;
    }
    const encodedDefaultMsg = encodeURIComponent(cfg.whatsappDefaultMessage || 'Hello Jaya Media, I would like to inquire about event planning in India.');
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodedDefaultMsg}`;

    document.querySelectorAll('[data-config-wa-href]').forEach(el => {
      el.setAttribute('href', waUrl);
    });
  }

  // Hydrate Instagram Links
  if (cfg.instagramUrl) {
    document.querySelectorAll('[data-config-instagram-href]').forEach(el => {
      el.setAttribute('href', cfg.instagramUrl);
    });
  }
}

/* --------------------------------------------------------------------
 * 2. STICKY HEADER & SCROLL BEHAVIOR
 * -------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------
 * 2B. HERO BACKGROUND SLIDER
 * -------------------------------------------------------------------- */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtns = document.querySelectorAll('.hero-prev-btn');
  const nextBtns = document.querySelectorAll('.hero-next-btn');

  if (!slides.length) return;

  let currentIdx = 0;
  let timer = null;

  const goToSlide = (idx) => {
    slides[currentIdx]?.classList.remove('active');
    dots[currentIdx]?.classList.remove('active');
    dots[currentIdx]?.setAttribute('aria-selected', 'false');

    currentIdx = (idx + slides.length) % slides.length;

    slides[currentIdx]?.classList.add('active');
    dots[currentIdx]?.classList.add('active');
    dots[currentIdx]?.setAttribute('aria-selected', 'true');
  };

  const nextSlide = () => goToSlide(currentIdx + 1);
  const prevSlide = () => goToSlide(currentIdx - 1);

  nextBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
      resetTimer();
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
      resetTimer();
    });
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetTimer();
    });
  });

  const startTimer = () => {
    timer = setInterval(nextSlide, 5000);
  };

  const resetTimer = () => {
    if (timer) clearInterval(timer);
    startTimer();
  };

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', () => clearInterval(timer));
    heroSection.addEventListener('mouseleave', startTimer);

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSection.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          nextSlide(); // swipe left
        } else {
          prevSlide(); // swipe right
        }
        resetTimer();
      }
    }, { passive: true });
  }

  startTimer();
}

/* --------------------------------------------------------------------
 * 3. RESPONSIVE MOBILE NAVIGATION
 * -------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const closeBtn = drawer.querySelector('.mobile-drawer-close');

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => toggleMenu());

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleMenu(false);
    });
  }

  // Close drawer when any nav link is tapped
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

/* --------------------------------------------------------------------
 * 4. PORTFOLIO FILTERING
 * -------------------------------------------------------------------- */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.portfolio-filter-bar .filter-btn');
  const items = document.querySelectorAll('.portfolio-card');

  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      items.forEach(item => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        if (filterVal === 'all' || categories.includes(filterVal)) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(15px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------
 * 5. PORTFOLIO LIGHTBOX / MODAL
 * -------------------------------------------------------------------- */
function initPortfolioLightbox() {
  const modal = document.getElementById('portfolioLightbox');
  if (!modal) return;

  const closeBtn = modal.querySelector('.lightbox-close-btn');
  const modalImg = modal.querySelector('.lightbox-img');
  const modalTitle = modal.querySelector('.lightbox-title');
  const modalType = modal.querySelector('.lightbox-type-tag');
  const modalLocation = modal.querySelector('.lightbox-location-tag');
  const modalDesc = modal.querySelector('.lightbox-description');
  const modalInquireBtn = modal.querySelector('.lightbox-inquire-btn');

  const openModal = (card) => {
    const imgEl = card.querySelector('.portfolio-card-img');
    const titleEl = card.querySelector('.portfolio-title');
    const typeEl = card.querySelector('.portfolio-type-pill');
    const locEl = card.querySelector('.portfolio-location-text');
    const descEl = card.querySelector('.portfolio-desc');
    const category = card.getAttribute('data-category') || 'wedding';

    if (modalImg && imgEl) {
      modalImg.src = imgEl.src;
      modalImg.alt = imgEl.alt;
    }
    if (modalTitle && titleEl) modalTitle.textContent = titleEl.textContent;
    if (modalType && typeEl) modalType.textContent = typeEl.textContent;
    if (modalLocation && locEl) modalLocation.textContent = locEl.textContent;
    if (modalDesc && descEl) modalDesc.textContent = descEl.textContent;

    if (modalInquireBtn) {
      modalInquireBtn.onclick = () => {
        closeModal();
        prefillContactForm(category);
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      };
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.portfolio-card').forEach(card => {
    const trigger = card.querySelector('.portfolio-view-btn');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(card);
      });
    }
    // Also clicking image opens modal
    const mediaWrap = card.querySelector('.portfolio-card-media');
    if (mediaWrap) {
      mediaWrap.style.cursor = 'pointer';
      mediaWrap.addEventListener('click', () => openModal(card));
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------
 * 6. SERVICE CARDS TO FORM PRE-SELECTION
 * -------------------------------------------------------------------- */
function initServiceInquiryLinks() {
  document.querySelectorAll('[data-inquire-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceType = btn.getAttribute('data-inquire-service');
      prefillContactForm(serviceType);
    });
  });
}

function prefillContactForm(serviceType) {
  const select = document.getElementById('eventType');
  if (!select) return;

  const map = {
    'wedding': 'Wedding Planning & Décor',
    'corporate': 'Corporate Summit / Gala',
    'brand': 'Brand Promotion & Launch',
    'private': 'Private Celebration / Soirée',
    'decor': 'Décor & Floral Scenography',
    'coordination': 'On-Day Event Coordination'
  };

  const targetValue = map[serviceType] || serviceType;

  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value.toLowerCase().includes(serviceType.toLowerCase()) || 
        select.options[i].text.toLowerCase().includes(serviceType.toLowerCase())) {
      select.selectedIndex = i;
      break;
    }
  }
}

/* --------------------------------------------------------------------
 * 7. CONTACT FORM VALIDATION & DIRECT WHATSAPP INQUIRY
 * -------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const notifyBox = document.getElementById('formNotification');
  const nameField = document.getElementById('fullName');
  const phoneField = document.getElementById('phoneNumber');
  const typeField = document.getElementById('eventType');
  const dateField = document.getElementById('eventDate');
  const locationField = document.getElementById('eventLocation');
  const guestsField = document.getElementById('guestCount');
  const messageField = document.getElementById('eventMessage');

  const validateInput = (input, isValid, errorMsg) => {
    if (!isValid) {
      input.classList.add('error');
      const errEl = input.parentElement.querySelector('.field-error-msg');
      if (errEl && errorMsg) errEl.textContent = errorMsg;
      return false;
    } else {
      input.classList.remove('error');
      return true;
    }
  };

  // Real-time blur validation
  nameField?.addEventListener('blur', () => {
    validateInput(nameField, nameField.value.trim().length >= 2, 'Please enter your full name.');
  });

  phoneField?.addEventListener('blur', () => {
    validateInput(phoneField, phoneField.value.trim().length >= 7, 'Please enter your contact phone number.');
  });

  // Submit Handler: Send directly via WhatsApp
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check validity for required fields
    const isNameValid = validateInput(nameField, nameField.value.trim().length >= 2, 'Full name is required.');
    const isPhoneValid = validateInput(phoneField, phoneField.value.trim().length >= 7, 'Contact phone number is required.');

    if (!isNameValid || !isPhoneValid) {
      if (notifyBox) {
        notifyBox.className = 'form-notification-box notice-error';
        notifyBox.innerHTML = '<strong>Please complete all required fields</strong> marked with an asterisk (*).';
        notifyBox.style.display = 'block';
      }
      return;
    }

    // Extract all user input values
    const clientName = nameField ? nameField.value.trim() : '';
    const clientPhone = phoneField ? phoneField.value.trim() : '';
    const eventType = typeField ? typeField.value : 'Wedding Planning & Décor';
    const eventDate = dateField && dateField.value ? dateField.value : 'Flexible / To be decided';
    const eventLoc = locationField && locationField.value.trim() ? locationField.value.trim() : 'Not specified';
    const guestCount = guestsField && guestsField.value.trim() ? guestsField.value.trim() : 'Not specified';
    const userMessage = messageField && messageField.value.trim() ? messageField.value.trim() : 'None';

    const cfg = window.SITE_CONFIG || {};
    const cleanWaPhone = cfg.whatsappPhone || '919948705116';

    // Format clean professional WhatsApp inquiry message
    const waLines = [
      `*NEW EVENT INQUIRY — JAYA MEDIA*`,
      `--------------------------------`,
      `👤 *Client Name:* ${clientName}`,
      `📞 *Phone Number:* ${clientPhone}`,
      `✨ *Event Type:* ${eventType}`,
      `📅 *Preferred Date:* ${eventDate}`,
      `📍 *Location/Venue:* ${eventLoc}`,
      `👥 *Estimated Guests:* ${guestCount}`,
      `📝 *Vision & Details:* ${userMessage}`,
      `--------------------------------`,
      `Sent via Jaya Media Website`
    ];

    const waText = encodeURIComponent(waLines.join('\n'));
    const waDirectUrl = `https://wa.me/${cleanWaPhone}?text=${waText}`;

    // Submit button state
    const submitBtn = document.getElementById('submitEnquiryBtn');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Inquiry on WhatsApp';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('btn-success');
      submitBtn.innerHTML = '✓ Opening WhatsApp...';
    }

    // Display green success feedback on the page
    if (notifyBox) {
      notifyBox.className = 'form-notification-box notice-success';
      notifyBox.innerHTML = `
        <div class="success-title">✓ Send Successfully!</div>
        <div class="success-desc">
          Thank you, <strong>${escapeHtml(clientName)}</strong>! Your celebration enquiry has been formatted and opened directly in WhatsApp (+91 9948705116).
        </div>
        <div style="margin-top: 14px; display:flex; justify-content:center;">
          <a href="${waDirectUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:#25D366; color:#ffffff; font-weight:600; text-transform:none; border:none; display:inline-flex; align-items:center; gap:8px; text-decoration:none;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.78 14.07c-.24.68-1.2 1.25-1.68 1.33-.45.07-1.04.1-3.02-.72-2.38-.99-3.92-3.41-4.04-3.57-.12-.16-.97-1.29-.97-2.46 0-1.17.61-1.75.83-1.99.22-.24.48-.3.64-.3.16 0 .32 0 .46.01.15.01.35-.06.55.42.21.49.71 1.73.77 1.86.06.13.1.28.02.44-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.12-.25.25-.11.49.14.24.63 1.04 1.35 1.68.93.83 1.71 1.09 1.95 1.21.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.41.66 1.65.78.24.12.4.18.46.28.06.1.06.6-.18 1.28z"/></svg>
            <span>Click Here if WhatsApp Did Not Open Automatically</span>
          </a>
        </div>
      `;
      notifyBox.style.display = 'block';
    }

    // Open WhatsApp in new tab / mobile app
    window.open(waDirectUrl, '_blank');

    form.reset();

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-success');
        submitBtn.innerHTML = originalBtnText;
      }
    }, 7000);
  });
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* --------------------------------------------------------------------
 * 8. BACK TO TOP & UTILITIES
 * -------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Auto-update copyright year
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
