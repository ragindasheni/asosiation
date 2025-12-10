
const servicesSection = document.querySelector('.services');

function checkScroll() {
  const rect = servicesSection.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if(rect.top < windowHeight * 0.8) { // როცა სექცია 80%-ით ეკრანზე ჩნდება
    servicesSection.classList.add('active');
  } else {
    servicesSection.classList.remove('active');
  }
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);



const carousel = document.querySelector('.services-container');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

const cardWidth = carousel.querySelector('.service-card').offsetWidth + 30; // gap 30px

prevBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
});
