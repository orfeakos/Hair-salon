// Smooth nav background on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 40
    ? '0 2px 20px rgba(0,0,0,.12)'
    : 'none';
});

// Booking form submission
const form = document.querySelector('.booking-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn');
  btn.textContent = 'Booking Confirmed!';
  btn.style.background = '#4caf50';
  form.reset();
  setTimeout(() => {
    btn.textContent = 'Confirm Booking';
    btn.style.background = '';
  }, 3000);
});
