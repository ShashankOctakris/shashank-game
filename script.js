const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navLinks');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"], button:not([type])');
    if (!button) return;
    const original = button.textContent;
    button.textContent = 'Request Received';
    button.disabled = true;
    setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
      form.reset();
    }, 1800);
  });
});

const navDropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
const closeNavDropdowns = () => {
  document.querySelectorAll('.nav-dropdown.open').forEach((dropdown) => {
    dropdown.classList.remove('open');
    const dropdownToggle = dropdown.querySelector('.nav-dropdown-toggle');
    if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
  });
};
navDropdownToggles.forEach((dropdownToggle) => {
  dropdownToggle.addEventListener('click', () => {
    const dropdown = dropdownToggle.closest('.nav-dropdown');
    if (!dropdown) return;
    const open = dropdown.classList.toggle('open');
    dropdownToggle.setAttribute('aria-expanded', String(open));
  });
});
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    if (!nav.classList.contains('open')) closeNavDropdowns();
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavDropdowns));
}
