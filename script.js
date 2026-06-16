const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', window.location.pathname + window.location.search);
  });
}

const emailModal = document.querySelector('#email-modal');
const openEmailButtons = document.querySelectorAll('[data-open-modal="email-modal"]');
const closeEmailButtons = document.querySelectorAll('[data-close-modal]');

if (emailModal) {
  openEmailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (typeof emailModal.showModal === 'function') {
        emailModal.showModal();
      } else {
        emailModal.setAttribute('open', '');
      }
    });
  });

  closeEmailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      emailModal.close();
    });
  });

  emailModal.addEventListener('click', (event) => {
    if (event.target === emailModal) {
      emailModal.close();
    }
  });
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const status = contactForm.querySelector('.form-status');
    const email = contactForm.querySelector('input[name="email"]')?.value.trim() || '';
    const message = contactForm.querySelector('textarea[name="message"]')?.value.trim() || '';

    const subject = 'Репетиторство';
    const body = `Email для ответа: ${email}

Сообщение:
${message}`;
    const mailtoLink = `mailto:leonidpenzev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (status) {
      status.textContent = 'Открываю почтовое приложение. Если окно не появилось, напишите напрямую на leonidpenzev@gmail.com.';
      status.className = 'form-status is-success';
    }

    window.location.href = mailtoLink;
  });
}
