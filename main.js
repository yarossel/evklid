const slides = document.querySelectorAll('.swiper-slide');
const slideCount = slides.length;
const slider = document.querySelector('.swiper');
console.log(slides);
console.log(slideCount);

// let currentIndex = 0;
// let autoPlayInterval;

// function showSlide(index) {
//     slides[currentIndex].classList.remove('active');
//     slides[index].classList.add('active');
//     currentIndex = index;
// }

// function sliderScrolling() {
//     let index = currentIndex + 1;
//     if (index >= slides.length) {
//         index = 0;
//     }
//     showSlide(index);
//     currentIndex = index;
// }

// function startAutoPlay(interval) {
//     autoPlayInterval = setInterval(sliderScrolling, interval);
// }

// function stopAutoPlay() {
//     clearInterval(autoPlayInterval);
// }

// showSlide(currentIndex);
// startAutoPlay(5000);

const nav = document.querySelector('#nav');
const searchBtn = document.querySelector('#searchButton');

searchBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
})

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: true,
    pauseOnMouseEnter: true,
    waitForTransition: true
  },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
});

