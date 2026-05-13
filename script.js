document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('button, .button');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.boxShadow = '0 18px 40px rgba(79, 124, 255, 0.18)';
    });
    button.addEventListener('mouseleave', () => {
      button.style.boxShadow = 'none';
    });
  });

  const cards = document.querySelectorAll('.project-card, .skill-box, .testimonial-card, .about-card, .info-card, .contact-panel');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(36px)';
    card.style.transition = 'opacity 0.75s ease, transform 0.75s ease';
  });

  const revealOnScroll = () => {
    cards.forEach(card => {
      const position = card.getBoundingClientRect().top;
      const screenPosition = window.innerHeight * 0.85;
      if (position < screenPosition) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  };

  const modalOverlay = document.getElementById('contactModal');
  const modalTriggers = document.querySelectorAll('.modal-trigger');
  const modalClose = document.querySelector('.modal-close');

  const openModal = () => {
    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      openModal();
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', event => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
