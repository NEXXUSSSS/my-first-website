const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
const navItem = document.querySelector("#navitem")
const navItem = document.querySelector("#navitem1")

menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click",() => menuOpenButton.click());

navItem.addEventListener("click",()=>menuCloseButton.click() );
navItem1.addEventListener("click",()=>menuCloseButton.click() );
navLinks.forEach(link =>{
    link.addEventListener("click", () => menuOpenButton.click() );
});
navLinks.forEach(link=>{
    link.addEventListener("click",()=>menuCloseButton.click() )
})
// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
//   Responsive Breakpoints
  breakpoints:{
    0:{
        slidesPerView: 1
    },
    768:{
        slidesPerView: 2
    },
    1024:{
        slidesPerView: 3
    },
  }
});
