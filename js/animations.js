const progressBar = document.getElementById('scroll-progress');
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
  header.classList.toggle('scrolled', h.scrollTop > 20);
}, { passive: true });

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });

const roles = ['Técnico en Desarrollo de Software', 'Aprendiz ADSO — SENA'];
const typedEl = document.getElementById('typed-role');
let ri = 0, ci = 0, deleting = false;

function typeLoop(){
  const current = roles[ri];
  if(!deleting){
    ci++;
    typedEl.textContent = current.slice(0, ci);
    if(ci === current.length){ deleting = true; setTimeout(typeLoop, 1600); return; }
  } else {
    ci--;
    typedEl.textContent = current.slice(0, ci);
    if(ci === 0){ deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.toggle('in', entry.isIntersecting);
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

const EMAIL = 'joseluis984xd@gmail.com';
document.getElementById('copy-email').addEventListener('click', () => {
  navigator.clipboard.writeText(EMAIL).then(() => {
    const note = document.getElementById('copy-note');
    note.classList.add('show');
    setTimeout(() => note.classList.remove('show'), 2000);
  });
});
