// ===============================
// SLIDESHOW
const slides = Array.from(document.querySelectorAll('.slide'));
let idx = 0;

function show(i){
  slides.forEach((s,si)=> s.classList.toggle('active', si===i));
}

function next(){ 
  idx = (idx + 1) % slides.length;
  show(idx);
}

// auto-advance
let auto = setInterval(next, 5000);

const slideshow = document.getElementById('slideshow');
if(slideshow){
  slideshow.addEventListener('mouseenter', ()=> clearInterval(auto));
  slideshow.addEventListener('mouseleave', ()=> auto = setInterval(next,5000));
}

// ===============================
// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
