// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Intersection observer for timeline & projects
const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -100px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0) translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateX(-50px)';
  item.style.transition = 'all 0.6s ease';
  observer.observe(item);
});

document.querySelectorAll('.project-card').forEach((card, index) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(50px)';
  card.style.transition = `all 0.6s ease ${index * 0.1}s`;
  observer.observe(card);
});

// Accessible modal builder for contact form success
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  let lastFocusedElement = null;
  let modalOpen = false;

  function buildModal() {
    const overlay = document.createElement('div');
    overlay.className = 'site-modal-overlay';
    overlay.tabIndex = -1;

    const modal = document.createElement('div');
    modal.className = 'site-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'siteModalTitle');
    modal.setAttribute('aria-describedby', 'siteModalDesc');
    modal.tabIndex = 0;

    // modal content (close X + title + desc + full-width mail button)
    modal.innerHTML = `
      <button class="btn-close" id="modalCloseBtn" aria-label="Close">&times;</button>
      <h2 id="siteModalTitle">🎉 Thank You!</h2>
      <p id="siteModalDesc">Your message has been received.<br>I’ll get back to you soon!</p>
      <a class="btn-mail" id="modalMailBtn" href="mailto:ajshruthiswaran2003@gmail.com" role="button" aria-label="Mail AJ">
      <span aria-hidden="true">📩</span>
      <span>Mail Me</span>
      </a>
    `;

    overlay.appendChild(modal);
    return { overlay, modal };
  }

  function openModal() {
    if (modalOpen) return;
    modalOpen = true;
    lastFocusedElement = document.activeElement;

    const { overlay, modal } = buildModal();
    document.body.appendChild(overlay);

    // prevent background scrolling while modal is open
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // focus first focusable element inside modal (close button)
    const closeBtn = overlay.querySelector('#modalCloseBtn');
    const mailBtn = overlay.querySelector('#modalMailBtn');
    (closeBtn || modal).focus();

    // close function
    function close() {
      if (!modalOpen) return;
      modalOpen = false;
      overlay.remove();
      overlay.removeEventListener('click', overlayClick);
      document.removeEventListener('keydown', onKeyDown);
      // restore previous body overflow (allow scrolling again)
      document.body.style.overflow = prevBodyOverflow || '';
      // restore focus
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    // if user clicks outside modal content
    function overlayClick(e) {
      if (e.target === overlay) close();
    }

    // keyboard handlers: Esc to close, basic focus trap
    function onKeyDown(e) {
      if (e.key === 'Escape') close();

      if (e.key === 'Tab') {
        const focusable = modal.querySelectorAll('a[href], button:not([disabled])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    overlay.addEventListener('click', overlayClick);
    document.addEventListener('keydown', onKeyDown);

    // button listeners
    closeBtn.addEventListener('click', close);

    // hover effects for mail button (no inline attributes)
    mailBtn.addEventListener('mouseenter', () => mailBtn.style.filter = 'brightness(.95)');
    mailBtn.addEventListener('mouseleave', () => mailBtn.style.filter = '');

    // optional: add a small envelope icon (if you want a nicer SVG instead remove the emoji)
    mailBtn.innerHTML = 'Mail Me';
  }


  // Handle contact form submit
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // keep local-only behavior
    contactForm.reset();
    openModal();
    return false;
  });
});
