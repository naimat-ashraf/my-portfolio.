/* Simple script for:
   - scroll reveal
   - mobile nav toggle
   - contact form demo
   - dynamic year
*/

// reveal sections on scroll
const revealEls = document.querySelectorAll('.section, .hero, .cta');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      // optional: unobserve for performance
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

revealEls.forEach(el => revealObserver.observe(el));

// add subtle enter animation via class (CSS transitions are prepped)
document.querySelectorAll('.section, .hero, .cta').forEach(el=>{
  el.style.transform = 'translateY(18px)';
  el.style.opacity = '0';
  el.style.transition = 'transform .6s cubic-bezier(.2,.9,.3,1), opacity .6s ease';
});
document.addEventListener('scroll', () => {
  /* (handled by IntersectionObserver) */
});
document.querySelectorAll('.section.in-view, .hero.in-view, .cta.in-view').forEach(()=>{});

/* IntersectionObserver callback additionally adds the class that triggers final state */
const inViewObserver = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.style.transform = 'translateY(0)';
      en.target.style.opacity = '1';
      // optional: add drop shadow or extra accent
    }
  });
},{threshold: 0.12});
[...document.querySelectorAll('.section, .hero, .cta')].forEach(e=>inViewObserver.observe(e));

/* Mobile nav */
const mobileToggle = document.querySelector('.mobile-toggle');
mobileToggle && mobileToggle.addEventListener('click', () => {
  document.querySelector('.nav').classList.toggle('open');
});

/* Contact form demo */
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    // simple demo behaviour. Replace with actual API/email integration
    alert('Thanks! Message received. (Replace this with real backend integration)');
    contactForm.reset();
  });
}

/* insert current year */
document.getElementById('year').textContent = new Date().getFullYear();

/* small helper: lazy load images (modern browsers)
   mark <img loading="lazy"> in HTML or do lazy load here if needed.
*/

const toggleBtn = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav');

toggleBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  toggleBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
});
