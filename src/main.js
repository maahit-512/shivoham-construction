// ---- Dark Theme Management ----
const themeToggleBtns = document.querySelectorAll('.theme-toggle');

function getPreferredTheme() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) {
    return storedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeToggleBtns.forEach(btn => {
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  });
}

// Initial theme setup
const currentTheme = getPreferredTheme();
setTheme(currentTheme);

themeToggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
});

// Listen for system theme changes if user hasn't set explicit preference
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!localStorage.getItem('theme')) {
    setTheme(e.matches ? 'dark' : 'light');
  }
});

// ---- Page Routing ----
const links = document.querySelectorAll('[data-link]');
const pages = document.querySelectorAll('.page-view');
const navAnchors = document.querySelectorAll('nav.main-nav a');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) mobileNav.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const id = href.replace('#', '');
      history.pushState(null, '', '#' + id);
      showPage(id);
    }
  });
});

window.addEventListener('popstate', () => {
  const id = location.hash.replace('#', '') || 'home';
  showPage(id);
});

const initId = location.hash.replace('#', '') || 'home';
showPage(initId);

// ---- Mobile Menu ----
const burgerBtn = document.getElementById('burgerBtn');
if (burgerBtn) {
  burgerBtn.addEventListener('click', () => {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) mobileNav.classList.toggle('open');
  });
}

// ---- FAQ Accordion ----
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  if (q) {
    q.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  }
});

// ---- Listings Filter ----
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.listing-card').forEach(card => {
      const cats = card.dataset.cat;
      card.style.display = (filter === 'all' || cats.includes(filter)) ? '' : 'none';
    });
  });
});

// ---- Contact Form ----
function handleSubmit(e) {
  e.preventDefault();
  const formStatus = document.getElementById('formStatus');
  if (formStatus) formStatus.style.display = 'block';
  e.target.reset();
  return false;
}
window.handleSubmit = handleSubmit;