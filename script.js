// Bilingual Toggle (EN / HI)
let currentLang = 'en';
const langToggle = document.getElementById('langToggle');

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  langToggle.textContent = currentLang === 'en' ? 'हिन्दी' : 'English';

  document.querySelectorAll('[data-en][data-hi]').forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// On-Ground Work Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    workCards.forEach((card) => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Volunteer / Grievance Tab Switch
function selectTab(type) {
  const formType = document.getElementById('formType');
  const tabVolunteer = document.getElementById('tabVolunteer');
  const tabGrievance = document.getElementById('tabGrievance');
  const volunteerField = document.getElementById('volunteerField');
  const grievanceField = document.getElementById('grievanceField');

  formType.value = type;

  if (type === 'volunteer') {
    tabVolunteer.className = 'flex-1 py-2.5 rounded-lg text-sm font-bold bg-brand-yellow text-brand-navy transition';
    tabGrievance.className = 'flex-1 py-2.5 rounded-lg text-sm font-semibold text-slate-600 transition';
    volunteerField.classList.remove('hidden');
    grievanceField.classList.add('hidden');
  } else {
    tabGrievance.className = 'flex-1 py-2.5 rounded-lg text-sm font-bold bg-brand-yellow text-brand-navy transition';
    tabVolunteer.className = 'flex-1 py-2.5 rounded-lg text-sm font-semibold text-slate-600 transition';
    grievanceField.classList.remove('hidden');
    volunteerField.classList.add('hidden');
  }
}

// Form Submit Confirmation Toast
const connectForm = document.getElementById('connectForm');
const toast = document.getElementById('toast');

connectForm.addEventListener('submit', (e) => {
  e.preventDefault();
  toast.textContent =
    currentLang === 'en'
      ? 'Thank you! Your submission has been received.'
      : 'धन्यवाद! आपका विवरण सफलतापूर्वक प्राप्त हो गया है।';

  toast.classList.remove('opacity-0', 'pointer-events-none');
  setTimeout(() => {
    toast.classList.add('opacity-0', 'pointer-events-none');
  }, 3500);

  connectForm.reset();
});
