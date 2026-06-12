/* ============================================
   SOLYMAR · PLATAFORMA TURÍSTICA
   js/main.js — v2.0 COMPLETO
   ============================================ */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ── MOBILE NAV TOGGLE ──
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    const [s0, s1, s2] = navToggle.querySelectorAll('span');
    s0.style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    s1.style.opacity   = isOpen ? '0' : '1';
    s2.style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-up').forEach(el => revealObserver.observe(el));

// ── DEFAULT DATES (hero buscador) ──
const checkin  = document.getElementById('checkin');
const checkout = document.getElementById('checkout');
if (checkin && checkout) {
  const fmt = d => d.toISOString().split('T')[0];
  const today    = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today); dayAfter.setDate(dayAfter.getDate() + 2);
  checkin.min   = fmt(today);
  checkin.value = fmt(tomorrow);
  checkout.min  = fmt(tomorrow);
  checkout.value= fmt(dayAfter);
  checkin.addEventListener('change', () => {
    const minOut = new Date(checkin.value); minOut.setDate(minOut.getDate() + 1);
    checkout.min = fmt(minOut);
    if (new Date(checkout.value) <= new Date(checkin.value)) checkout.value = fmt(minOut);
  });
}

// ── BUSCADOR: redirige a hoteles con parámetros en URL ──
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
  searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const ci = checkin?.value || '';
    const co = checkout?.value || '';
    const guests = document.querySelector('.search-select')?.value || '2 personas';
    const params = new URLSearchParams({ checkin: ci, checkout: co, guests });
    const base = searchBtn.getAttribute('href') || 'pages/hoteles.html';
    window.location.href = `${base}?${params.toString()}`;
  });
}

// ── PARTICLES ──
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
  const style = document.createElement('style');
  style.textContent = `@keyframes float{0%,100%{transform:translateY(0) translateX(0);opacity:.5}25%{transform:translateY(-20px) translateX(10px);opacity:1}50%{transform:translateY(-10px) translateX(-8px);opacity:.7}75%{transform:translateY(-25px) translateX(5px);opacity:.9}}`;
  document.head.appendChild(style);
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `position:absolute;width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;background:rgba(184,151,58,${Math.random()*.4+.1});border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;animation:float ${Math.random()*8+6}s ease-in-out infinite;animation-delay:${Math.random()*-10}s`;
    particlesContainer.appendChild(dot);
  }
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── RESERVATION MODAL ──
const modalOverlay    = document.getElementById('modalOverlay');
const modalClose      = document.getElementById('modalClose');
const reservationForm = document.getElementById('reservationForm');

function openReservationModal(roomData) {
  if (!modalOverlay) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el[el.tagName==='INPUT'||el.tagName==='SELECT'?'value':'textContent'] = val; };
  set('riNum',   roomData.number);
  set('riName',  roomData.name);
  set('riPrice', `$${roomData.price}/noche`);
  set('modalHotel', roomData.hotel);
  set('modalRoom',  roomData.room);

  const fmt = d => d.toISOString().split('T')[0];
  const today    = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(tomorrow); dayAfter.setDate(dayAfter.getDate() + 1);
  const mCI = document.getElementById('mCheckin');
  const mCO = document.getElementById('mCheckout');
  if (mCI) { mCI.min = fmt(today); mCI.value = fmt(tomorrow); }
  if (mCO) { mCO.min = fmt(tomorrow); mCO.value = fmt(dayAfter); }

  // Reset form state each time
  const formContent = document.getElementById('formContent');
  const formSuccess = document.getElementById('formSuccess');
  if (formContent) formContent.style.display = '';
  if (formSuccess) formSuccess.style.display = 'none';
  if (reservationForm) reservationForm.reset();
  // Re-set hidden fields after reset
  setTimeout(() => {
    set('modalHotel', roomData.hotel);
    set('modalRoom',  roomData.room);
    if (mCI) { mCI.min = fmt(today); mCI.value = fmt(tomorrow); }
    if (mCO) { mCO.min = fmt(tomorrow); mCO.value = fmt(dayAfter); }
  }, 10);

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (modalClose)   modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Reserve buttons (runs after DOM is ready)
document.querySelectorAll('.reserve-btn:not([disabled])').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.room-card');
    openReservationModal({
      number : card?.dataset.roomNumber || '',
      name   : card?.dataset.roomName   || '',
      price  : card?.dataset.roomPrice  || '',
      hotel  : card?.dataset.hotel      || '',
      room   : card?.dataset.roomId     || ''
    });
  });
});

// ── RESERVATION FORM SUBMIT ──
if (reservationForm) {
  reservationForm.addEventListener('submit', e => {
    e.preventDefault();
    const reservation = Object.fromEntries(new FormData(reservationForm));
    reservation.id              = 'RSV-' + Date.now();
    reservation.fecha_creacion  = new Date().toISOString();
    reservation.estado          = 'pendiente';

    // Persist
    const list = JSON.parse(localStorage.getItem('solymar_reservations') || '[]');
    list.push(reservation);
    localStorage.setItem('solymar_reservations', JSON.stringify(list));

    // Show success
    document.getElementById('formContent').style.display = 'none';
    const fs = document.getElementById('formSuccess');
    if (fs) fs.style.display = 'block';
    const ref = document.getElementById('successRef');
    if (ref) ref.textContent = reservation.id;

    setTimeout(closeModal, 6000);
  });
}

// ── CONTACT FORM SUBMIT ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm));
    data.id    = 'MSG-' + Date.now();
    data.fecha = new Date().toISOString();
    data.leido = false;

    const msgs = JSON.parse(localStorage.getItem('solymar_messages') || '[]');
    msgs.push(data);
    localStorage.setItem('solymar_messages', JSON.stringify(msgs));

    // Show success — hide the form wrapper, not just the form
    const wrap = document.getElementById('contactFormWrap');
    const success = document.getElementById('contactSuccess');
    if (wrap)    wrap.style.display    = 'none';
    if (success) success.style.display = 'block';

    // If WhatsApp checkbox ticked, build WA link
    if (data.contactar_whatsapp && data.whatsapp) {
      const num = data.whatsapp.replace(/\D/g,'');
      const msg = encodeURIComponent(`Hola Solymar, soy ${data.nombre} ${data.apellido}. ${data.mensaje}`);
      const waLink = document.getElementById('waDirectLink');
      if (waLink) waLink.href = `https://wa.me/${num}?text=${msg}`;
    }
  });
}

// ── NAVBAR ACTIVE DINÁMICO ──────────────────────────────────────
// Detecta la página actual y resalta el enlace correcto del navbar
(function setNavActive() {
  const path = window.location.pathname.toLowerCase();
  const file = path.split('/').pop() || 'index.html';

  // Mapa: fragmento de URL → data-i18n del enlace a activar
  const MAP = [
    { match: ['nosotros'],                          key: 'nav_nosotros'       },
    { match: ['contacto'],                          key: 'nav_contacto'       },
    { match: ['hoteles','kantuta','venegas','sonia','lago-azul','sol-lago'], key: 'nav_establecimientos' },
    { match: ['index',''],                          key: 'nav_inicio'         },
  ];

  let activeKey = 'nav_inicio';
  for (const rule of MAP) {
    if (rule.match.some(m => file.includes(m))) {
      activeKey = rule.key;
      break;
    }
  }

  document.querySelectorAll('.nav-link[data-i18n]').forEach(link => {
    link.classList.toggle('active', link.dataset.i18n === activeKey);
  });
})();
