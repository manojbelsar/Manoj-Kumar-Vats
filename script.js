// ---------------------------------------------------------------------------
// SETTINGS: put the campaign WhatsApp number here.
// Country code + number, digits only. Example: '91XXXXXXXXXX'
// While this is empty, the WhatsApp button stays hidden and the form tells
// visitors that it is not open yet.
// ---------------------------------------------------------------------------
const WHATSAPP_NUMBER = '919955213154';

const byId = (id) => document.getElementById(id);
const whatsappReady = /^[1-9]\d{9,14}$/.test(WHATSAPP_NUMBER);

const MESSAGES = {
  en: {
    title: 'Manoj Kumar Vats | Jan Suraaj Party — Arwal, Bihar',
    name: 'Please enter your name.',
    phone: 'Please enter a valid 10-digit mobile number.',
    place: 'Please enter your block, panchayat or village.',
    details: 'Please describe your issue or suggestion.',
    opening: 'WhatsApp is opening. Press Send there to finish.',
    notReady: 'This form is not open yet. Your details have not been sent.'
  },
  hi: {
    title: 'मनोज कुमार वत्स | जन सुराज पार्टी — अरवल, बिहार',
    name: 'कृपया अपना नाम लिखें।',
    phone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
    place: 'कृपया अपना प्रखंड, पंचायत या गाँव लिखें।',
    details: 'कृपया अपनी समस्या या सुझाव लिखें।',
    opening: 'व्हाट्सएप खुल रहा है। भेजने के लिए वहाँ Send दबाएँ।',
    notReady: 'यह फ़ॉर्म अभी शुरू नहीं हुआ है। आपका विवरण भेजा नहीं गया है।'
  }
};

// ---------- Language (EN / HI) ----------
let currentLang = 'en';
const langToggle = byId('langToggle');

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = MESSAGES[lang].title;
  langToggle.textContent = lang === 'en' ? 'हिन्दी' : 'English';
  langToggle.lang = lang === 'en' ? 'hi' : 'en';
  langToggle.setAttribute('aria-label', lang === 'en' ? 'हिन्दी में देखें' : 'View in English');

  document.querySelectorAll('[data-en][data-hi]').forEach((el) => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
  ['placeholder', 'alt'].forEach((attr) => {
    document.querySelectorAll(`[data-${lang}-${attr}]`).forEach((el) => {
      el.setAttribute(attr, el.getAttribute(`data-${lang}-${attr}`));
    });
  });
  showStatus('');
}

langToggle.addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'hi' : 'en');
  try {
    localStorage.setItem('lang', currentLang);
  } catch (e) { /* storage blocked: the choice just isn't remembered */ }
});

// ---------- Mobile menu ----------
const menuBtn = byId('menuBtn');
const mobileMenu = byId('mobileMenu');

function setMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

// ---------- Volunteer / Grievance tabs ----------
const tabs = document.querySelectorAll('[data-tab]');
let formType = 'volunteer';

function selectTab(type) {
  formType = type;
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === type;
    tab.setAttribute('aria-pressed', String(active));
    tab.className = active
      ? 'flex-1 py-2.5 rounded-lg text-sm font-bold bg-brand-yellow text-brand-navy transition'
      : 'flex-1 py-2.5 rounded-lg text-sm font-semibold text-slate-600 transition';
  });
  byId('volunteerField').classList.toggle('hidden', type !== 'volunteer');
  byId('grievanceField').classList.toggle('hidden', type !== 'grievance');
  showStatus('');
}

tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab.dataset.tab)));

// ---------- Form: opens WhatsApp with the details filled in ----------
const connectForm = byId('connectForm');

function showStatus(text) {
  const status = byId('formStatus');
  status.textContent = text;
  status.classList.toggle('hidden', !text);
}

// Accepts 98765 43210, 098765 43210 and +91 98765 43210; returns 10 digits or ''
function cleanPhone(value) {
  const digits = value.replace(/\D/g, '').replace(/^(?:0|91)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

connectForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = MESSAGES[currentLang];
  const value = (id) => byId(id).value.trim();
  const phone = cleanPhone(value('phone'));
  const grievance = formType === 'grievance';

  const problem =
    (!value('fullName') && 'fullName') ||
    (!phone && 'phone') ||
    (!value('place') && 'place') ||
    (grievance && !value('details') && 'details');

  if (problem) {
    showStatus(msg[problem === 'fullName' ? 'name' : problem]);
    byId(problem).focus();
    return;
  }
  if (!whatsappReady) {
    showStatus(msg.notReady);
    return;
  }

  const hi = currentLang === 'hi';
  const lines = [
    grievance
      ? (hi ? '*समस्या / सुझाव*' : '*Grievance / Suggestion*')
      : (hi ? '*कार्यकर्ता के रूप में जुड़ना है*' : '*Join as Volunteer*'),
    `${hi ? 'नाम' : 'Name'}: ${value('fullName')}`,
    `${hi ? 'फ़ोन' : 'Phone'}: +91 ${phone}`,
    `${hi ? 'स्थान' : 'Place'}: ${value('place')}`,
    grievance
      ? `${hi ? 'विवरण' : 'Details'}: ${value('details')}`
      : `${hi ? 'योगदान' : 'Contribution'}: ${value('contribution')}`
  ];
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

  // The form is not cleared, so nothing is lost if WhatsApp fails to open
  showStatus(msg.opening);
  const opened = window.open(url, '_blank');
  if (opened) opened.opener = null;
  else window.location.href = url;
});

if (whatsappReady) {
  const button = byId('whatsappBtn');
  button.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  button.classList.remove('hidden');
  button.classList.add('flex');
} else {
  console.warn('WHATSAPP_NUMBER is not set in script.js: the WhatsApp button is hidden and the form cannot send.');
}

// ---------- Photo and letter preview ----------
const lightbox = byId('lightbox');
const lightboxImg = byId('lightboxImg');
const lightboxClose = byId('lightboxClose');
let lastFocused = null;

function openLightbox(button) {
  lastFocused = button;
  lightboxImg.src = button.dataset.full;
  lightboxImg.alt = button.querySelector('img').alt;
  lightbox.classList.replace('hidden', 'flex');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  if (lightbox.classList.contains('hidden')) return;
  lightbox.classList.replace('flex', 'hidden');
  lightboxImg.removeAttribute('src');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('[data-full]').forEach((button) => {
  button.addEventListener('click', () => openLightbox(button));
});
lightbox.addEventListener('click', (e) => {
  if (e.target !== lightboxImg) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    setMenu(false);
  }
  // The close button is the only control in the preview, so keep focus on it
  if (e.key === 'Tab' && !lightbox.classList.contains('hidden')) {
    e.preventDefault();
    lightboxClose.focus();
  }
});

// ---------- Start in the language chosen last time ----------
let savedLang = null;
try {
  savedLang = localStorage.getItem('lang');
} catch (e) { /* storage blocked */ }
if (savedLang === 'hi') setLanguage('hi');
