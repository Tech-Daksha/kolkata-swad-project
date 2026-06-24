/* -------------------------------------------------------------
   KOLKATA SWAD - VISIT US PAGE JAVASCRIPT (visit.js)
   Features: FAQ Accordion, Contact Form Animations
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();
  initContactForm();
});

// 1. FAQ Accordion Toggle (Smooth Collapsible heights)
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items for a cleaner accordion effect
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        // Set max height dynamically to fit content smoothly
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// 2. Interactive Contact Form Submission & Animations
function initContactForm() {
  const contactForm = document.getElementById('visit-contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const successAlert = contactForm.querySelector('.form-success-message');
    const inputs = contactForm.querySelectorAll('input, textarea');

    if (!submitBtn) return;

    // Trigger button loading spinner state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class=\"fa-solid fa-circle-notch fa-spin\"></i> Sending...';

    // Simulate server request delay
    setTimeout(() => {
      // Transition to success state
      submitBtn.innerHTML = '<i class=\"fa-solid fa-check\"></i> Sent Successfully!';
      submitBtn.style.backgroundColor = '#2e7d32';
      submitBtn.style.borderColor = '#2e7d32';

      // Clear input fields
      inputs.forEach(input => {
        input.value = '';
        // If there are floating label classes, reset them here
        const label = input.parentElement.querySelector('label');
        if (label) label.classList.remove('active');
      });

      // Fade-in success notification
      if (successAlert) {
        successAlert.style.display = 'block';
        successAlert.style.opacity = '0';
        setTimeout(() => {
          successAlert.style.opacity = '1';
        }, 50);
      }

      // Reset button after 3.5 seconds
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
        if (successAlert) {
          successAlert.style.opacity = '0';
          setTimeout(() => {
            successAlert.style.display = 'none';
          }, 300);
        }
      }, 3500);

    }, 2000);
  });

  // Handle Input Group Label animation when focusing / typing
  const formGroups = contactForm.querySelectorAll('.form-group-animated');
  formGroups.forEach(group => {
    const input = group.querySelector('input, textarea');
    const label = group.querySelector('label');

    if (!input || !label) return;

    // Check on page load / fill
    const checkValue = () => {
      if (input.value.trim() !== '') {
        label.classList.add('floating');
      } else {
        label.classList.remove('floating');
      }
    };

    input.addEventListener('focus', () => {
      label.classList.add('floating', 'focused');
    });

    input.addEventListener('blur', () => {
      label.classList.remove('focused');
      checkValue();
    });

    input.addEventListener('input', checkValue);
  });
}
