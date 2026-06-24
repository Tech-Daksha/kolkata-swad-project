/* -------------------------------------------------------------
   KOLKATA SWAD - GLOBAL JAVASCRIPT (shared.js)
   Interactivity: Menu, Scroll Effects, Forms
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initScrollAnimations();
  initNewsletterForm();
  updateOpenStatus();
});

// 1. Sticky Navigation Header
function initStickyHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 80) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };

  // Run on load and on scroll
  checkScroll();
  window.addEventListener('scroll', checkScroll);
}

// 2. Mobile Menu Toggle & Backdrop Blur Overlay
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  
  if (!hamburger || !mobileNav) return;

  // Create overlay element dynamically if not present
  let overlay = document.querySelector('.mobile-nav-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    document.body.appendChild(overlay);
  }

  const toggleMenu = () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    overlay.classList.toggle('open');
    
    // Toggle body scroll freeze
    if (mobileNav.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);

  // Close menu on link click
  const links = mobileNav.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMenu();
      }
    });
  });
}

// 3. Scroll Animations using Intersection Observer
function initScrollAnimations() {
  const animatedSections = document.querySelectorAll('.fade-in-section');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          
          // Animate counters if present inside section
          const counters = entry.target.querySelectorAll('.counter-number');
          counters.forEach(counter => animateCounter(counter));

          // Animate stars if present inside section
          const stars = entry.target.querySelectorAll('.star-fill-effect');
          stars.forEach((star, index) => {
            star.style.transitionDelay = `${index * 150}ms`;
            star.classList.add('filled');
          });

          // Stop observing once animated
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedSections.forEach(section => {
      observer.observe(section);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    animatedSections.forEach(section => {
      section.classList.add('is-visible');
    });
  }
}

// 4. Counter Animation (e.g. 0 to 55+ reviews)
function animateCounter(counterElement) {
  if (counterElement.classList.contains('animated')) return;
  counterElement.classList.add('animated');

  const target = parseInt(counterElement.getAttribute('data-target'), 10);
  const duration = 2000; // 2 seconds
  const stepTime = 30;
  const steps = duration / stepTime;
  const increment = target / steps;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      counterElement.textContent = target + (counterElement.getAttribute('data-suffix') || '');
      clearInterval(timer);
    } else {
      counterElement.textContent = Math.floor(current);
    }
  }, stepTime);
}

// 5. Newsletter Form Mock Submission
function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const button = form.querySelector('button');
    const successMsg = form.parentElement.querySelector('.newsletter-success');
    
    if (!input || !input.value.trim()) return;

    // Show loading spinner style on button
    const originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class=\"fa-solid fa-circle-notch fa-spin\"></i>';

    setTimeout(() => {
      button.innerHTML = '<i class=\"fa-solid fa-check\"></i>';
      input.value = '';
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.textContent = 'Thank you for subscribing! Keep an eye on your inbox.';
      }
      
      setTimeout(() => {
        button.disabled = false;
        button.innerHTML = originalText;
      }, 3000);
    }, 1500);
  });
}

// 6. Update Open/Closed Status Badge
function updateOpenStatus() {
  const statusBadges = document.querySelectorAll('.open-status-badge');
  if (statusBadges.length === 0) return;

  const checkIsOpen = () => {
    const now = new Date();
    // Kolkata Swad hours: 12:00 PM (12:00) to 11:30 PM (23:30)
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTimeVal = currentHour * 60 + currentMinute;
    
    const openTimeVal = 12 * 60; // 12:00 PM
    const closeTimeVal = 23 * 60 + 30; // 11:30 PM

    return currentTimeVal >= openTimeVal && currentTimeVal <= closeTimeVal;
  };

  const isOpen = checkIsOpen();
  statusBadges.forEach(badge => {
    if (isOpen) {
      badge.textContent = 'OPEN NOW';
      badge.className = 'open-status-badge status-open pulsing-badge';
    } else {
      badge.textContent = 'CLOSED NOW';
      badge.className = 'open-status-badge status-closed';
    }
  });
}
