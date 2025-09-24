const swiper = new Swiper('.swiper', {
  // Optional parameters
  loop: true,


  autoplay : {
    delay : 1000,
  },

  speed : 1000,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});


const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav_link");

hamburger.addEventListener ("click",() => {
  navLinks.classList.toggle("active");
});