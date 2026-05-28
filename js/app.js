document.addEventListener('DOMContentLoaded', function() {
  // Cookie Banner
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDecline = document.getElementById('cookie-decline');
  
  if (!localStorage.getItem('cookiesAccepted')) {
    setTimeout(() => cookieBanner?.classList.add('show'), 1000);
  }
  
  cookieAccept?.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieBanner?.classList.remove('show');
  });
  
  cookieDecline?.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'false');
    cookieBanner?.classList.remove('show');
  });

  // Mobile Menu
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu__close');
  
  menuToggle?.addEventListener('click', () => {
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
  });
  
  mobileClose?.addEventListener('click', () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  });
  
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      mobileMenu.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // Header scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('header--scrolled', window.pageYOffset > 100);
  });

  // Counter animation
  const statNumbers = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = parseInt(entry.target.dataset.count);
      const suffix = entry.target.dataset.suffix || '';
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          entry.target.textContent = target + suffix;
          clearInterval(timer);
        } else {
          entry.target.textContent = Math.floor(current) + suffix;
        }
      }, 16);
      
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  
  statNumbers.forEach(stat => counterObserver.observe(stat));

  // Country and pricing selector
  const updatePrices = (country) => {
    document.querySelectorAll('[data-price-chile], [data-price-japan]').forEach(el => {
      el.textContent = el.getAttribute(`data-price-${country}`);
    });
    document.querySelectorAll('[data-pricing-table]').forEach(table => {
      table.hidden = table.dataset.pricingTable !== country;
    });
  };

  document.querySelectorAll('[data-country], [data-select-country]').forEach(btn => {
    btn.addEventListener('click', () => {
      const country = btn.dataset.country || btn.dataset.selectCountry;
      document.documentElement.dataset.country = country;
      
      document.querySelectorAll('.country-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.country === country);
      });
      
      updatePrices(country);
    });
  });

  document.querySelectorAll('[data-pricing-country]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pricing-toggle__btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updatePrices(btn.dataset.pricingCountry);
    });
  });

  // Booking system
  const bookingForm = document.getElementById('booking-form');
  const resorts = {
    chile: ['Valle Nevado', 'Portillo', 'La Parva', 'El Colorado'],
    japan: ['Niseko', 'Hakuba', 'Rusutsu', 'Furano']
  };

  document.getElementById('booking-country')?.addEventListener('change', (e) => {
    const resortSelect = document.getElementById('booking-resort');
    if (!resortSelect) return;
    resortSelect.innerHTML = resorts[e.target.value]
      .map(r => `<option value="${r.toLowerCase().replace(/\s+/g, '-')}">${r}</option>`)
      .join('');
  });

  // Generate time slots
  const timeSlotsContainer = document.getElementById('time-slots');
  if (timeSlotsContainer) {
    const times = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
    timeSlotsContainer.innerHTML = times.map((time, i) => `
      <label class="time-slot ${i % 3 === 0 ? 'time-slot--disabled' : ''}">
        <input type="radio" name="time" value="${time}" ${i % 3 === 0 ? 'disabled' : ''}>
        <span>${time}</span>
      </label>
    `).join('');
    
    timeSlotsContainer.querySelectorAll('.time-slot:not(.time-slot--disabled)').forEach(slot => {
      slot.addEventListener('click', () => {
        timeSlotsContainer.querySelectorAll('.time-slot').forEach(s => s.classList.remove('time-slot--selected'));
        slot.classList.add('time-slot--selected');
      });
    });
  }

  // Date validation
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }

  // Step navigation
  let currentStep = 1;
  
  const goToStep = (step) => {
    document.querySelectorAll('.booking-step').forEach(s => s.hidden = true);
    document.querySelectorAll('.step').forEach(s => s.classList.remove('step--active'));
    
    const targetStep = document.querySelector(`[data-step-content="${step}"]`);
    const targetIndicator = document.querySelector(`[data-step="${step}"]`);
    
    if (targetStep) targetStep.hidden = false;
    if (targetIndicator) targetIndicator.classList.add('step--active');
    
    for (let i = 1; i < step; i++) {
      document.querySelector(`[data-step="${i}"]`)?.classList.add('step--completed');
    }
    currentStep = step;
  };

  document.querySelectorAll('.btn--next').forEach(btn => {
    btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.nextStep)));
  });
  
  document.querySelectorAll('.btn--prev').forEach(btn => {
    btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prevStep)));
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const confirmation = document.getElementById('booking-confirmation');
    if (bookingForm) bookingForm.hidden = true;
    if (confirmation) confirmation.hidden = false;
  });

  // Gallery generation
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    const items = ['⛷️', '🏔️', '🎿', '❄️', '⛄', '🏂', '🌨️', '🗻'];
    galleryGrid.innerHTML = items.map(icon => `
      <div class="gallery__item">${icon}</div>
    `).join('');
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mobileMenu) mobileMenu.hidden = true;
      }
    });
  });

  // Contact form
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado! Te contactaremos pronto.');
    e.target.reset();
  });
});