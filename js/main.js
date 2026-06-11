// Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // Navbar scroll shrink
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.padding = window.scrollY > 60 ? '0.6rem 5%' : '1rem 5%';
  });

  // Contact form mock
  function sendMsg() {
    const n = document.getElementById('cName').value.trim();
    const e = document.getElementById('cEmail').value.trim();
    const m = document.getElementById('cMsg').value.trim();
    if (!n || !e || !m) { alert('Please fill in all fields.'); return; }
    document.getElementById('formFeedback').style.display = 'block';
    document.getElementById('cName').value = '';
    document.getElementById('cEmail').value = '';
    document.getElementById('cMsg').value = '';
    setTimeout(() => document.getElementById('formFeedback').style.display = 'none', 4000);
  }