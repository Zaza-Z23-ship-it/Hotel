// script.js — handles menu toggle, smooth scroll, form validation, and scroll reveal
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Mobile menu toggle
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile menu when a link clicked
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Navbar shadow effect on scroll
  const header = document.querySelector('.nav-wrap');
  const onScroll = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Scroll reveal using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => io.observe(r));

  // Booking form validation
  const bookingForm = document.getElementById('bookingForm');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = validateForm(bookingForm);
    if (!valid) return;
    // Simulate booking interaction
    const formData = new FormData(bookingForm);
    const name = formData.get('fullname');
    const room = formData.get('roomtype');
    showToast(`Thanks ${name}! Your ${room || 'room'} booking request was received.`);
    bookingForm.reset();
  });

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = validateForm(contactForm);
    if (!valid) return;
    showToast('Message sent — we will reply shortly.');
    contactForm.reset();
  });

  // Simple toast for feedback
  function showToast(msg){
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=> t.classList.add('visible'), 20);
    setTimeout(()=> { t.classList.remove('visible'); setTimeout(()=>t.remove(),300); }, 3600);
  }

  // Generic form validator: checks required fields and basic email/date logic
  function validateForm(form){
    let ok = true;
    form.querySelectorAll('[required]').forEach(field => {
      const errorEl = field.parentElement.querySelector('.error');
      errorEl.textContent = '';
      if (!field.value || field.value.trim() === ''){
        ok = false; errorEl.textContent = 'This field is required.'; return;
      }
      if (field.type === 'email'){
        const re = /^\S+@\S+\.\S+$/;
        if (!re.test(field.value)) { ok = false; errorEl.textContent = 'Enter a valid email.'; }
      }
      if (field.type === 'date'){
        // basic check: if checkin and checkout exist, ensure checkout > checkin
        const checkin = form.querySelector('[name="checkin"]');
        const checkout = form.querySelector('[name="checkout"]');
        if (checkin && checkout && checkin.value && checkout.value){
          if (new Date(checkout.value) <= new Date(checkin.value)){
            ok = false;
            const err = checkout.parentElement.querySelector('.error');
            if (err) err.textContent = 'Check-out must be after check-in.';
          }
        }
      }
    });
    return ok;
  }

  // accessibility: close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)){
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded','false');
    }
  });
});

/* Toast styles appended dynamically (keeps CSS minimal in file) */
const style = document.createElement('style');
style.textContent = `
.toast{position:fixed;left:50%;transform:translateX(-50%) translateY(12px);bottom:12px;background:rgba(10,10,10,0.9);color:#fff;padding:12px 18px;border-radius:10px;opacity:0;transition:all .28s;z-index:9999}
.toast.visible{opacity:1;transform:translateX(-50%) translateY(0)}
`;document.head.appendChild(style);
