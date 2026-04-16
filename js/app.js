/* ── MAKAYTA CONSULTING — app.js ── */

window.addEventListener('load', () => {

  /* Page Loader */
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 1100);
  }

  /* Scroll Reveal */
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('show'), i * 70);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* Hero Slider */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.slide-dot');
  let current  = 0;

  function goToSlide(n) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  if (slides.length > 1) {
    let timer = setInterval(() => goToSlide(current + 1), 6000);
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { clearInterval(timer); goToSlide(i); timer = setInterval(() => goToSlide(current + 1), 6000); });
    });
  }

  /* Navbar scroll effect */
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Hamburger mobile menu */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* Back to top */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* Contact form */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type=submit]');
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#2d8a4e';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }

  /* Pricing toggle */
  const toggleBtns = document.querySelectorAll('.pricing-toggle button');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* Portal login */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('loginView').style.display = 'none';
      document.getElementById('dashView').style.display = 'block';
    });
  }
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      document.getElementById('dashView').style.display = 'none';
      document.getElementById('loginView').style.display = 'block';
    });
  }

  /* Booking calendar */
  initBookingCalendar();

  /* VAT tool */
  const vatInput = document.getElementById('vatAmt');
  if (vatInput) vatInput.addEventListener('input', calcVat);

  /* Newsletter */
  const newsForm = document.getElementById('newsletterForm');
  if (newsForm) {
    newsForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = newsForm.querySelector('button');
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#2d8a4e';
      btn.disabled = true;
    });
  }

});

/* ── BOOKING CALENDAR ── */
let calYear, calMonth, selDay = null, selTime = null;
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function initBookingCalendar() {
  const grid = document.getElementById('calGrid');
  if (!grid) return;
  const now = new Date();
  calYear = now.getFullYear(); calMonth = now.getMonth();
  renderCal();
}

function renderCal() {
  const grid = document.getElementById('calGrid');
  const label = document.getElementById('calMonth');
  if (!grid) return;
  label.textContent = MONTHS[calMonth] + ' ' + calYear;
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const days = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  let html = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="cal-lbl">${d}</div>`).join('');
  for (let i = 0; i < firstDay; i++) html += `<div></div>`;
  for (let d = 1; d <= days; d++) {
    const date = new Date(calYear, calMonth, d);
    const past = date < today;
    const weekend = date.getDay() === 0 || date.getDay() === 6;
    const cls = ['cal-day', past||weekend?'past':'', d===selDay?'selected':'', date.toDateString()===today.toDateString()?'today':''].filter(Boolean).join(' ');
    html += `<button class="${cls}" ${past||weekend?'disabled':''} onclick="pickDay(${d})">${d}</button>`;
  }
  grid.innerHTML = html;
}

function pickDay(d) {
  selDay = d; renderCal();
  const label = document.getElementById('selDateLabel');
  if (label) label.textContent = `${d} ${MONTHS[calMonth]} ${calYear}`;
  const sum = document.getElementById('sumDate');
  if (sum) sum.textContent = `${d} ${MONTHS[calMonth]} ${calYear}`;
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  selDay = null; selTime = null; renderCal();
}

function pickTime(el) {
  document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  selTime = el.textContent.trim();
  const sum = document.getElementById('sumTime');
  if (sum) sum.textContent = selTime + ' SAST';
}

function confirmBooking() {
  const first = document.getElementById('bFirst');
  const email = document.getElementById('bEmail');
  if (!first?.value || !email?.value) { alert('Please enter your name and email.'); return; }
  if (!selDay) { alert('Please select a date.'); return; }
  if (!selTime) { alert('Please select a time.'); return; }
  document.getElementById('bookingForm').style.display = 'none';
  document.getElementById('bookingSuccess').style.display = 'block';
}

/* ── VAT CALCULATOR ── */
function calcVat() {
  const v = parseFloat(document.getElementById('vatAmt')?.value) || 0;
  const fmt = n => 'R ' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const el = id => document.getElementById(id);
  if (el('vatExcl')) el('vatExcl').textContent = fmt(v / 1.15);
  if (el('vatOnly')) el('vatOnly').textContent = fmt(v - v / 1.15);
  if (el('vatIncl')) el('vatIncl').textContent = fmt(v);
}

/* ── COMPLIANCE SCORE ── */
function updateScore() {
  const checks = document.querySelectorAll('.comp-check');
  const done = [...checks].filter(c => c.checked).length;
  const el = document.getElementById('compScore');
  if (el) {
    el.textContent = done + '/' + checks.length;
    el.style.color = done === checks.length ? '#2d8a4e' : 'var(--orange)';
  }
}
