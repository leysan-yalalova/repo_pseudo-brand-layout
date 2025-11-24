/*let swype = function () {
  console.log("сработал свайпер");
  mySwiper = new Swiper(".swiper", {
    threshold: 4,
    touchRatio: 1,

    direction: "horizontal",
    loop: false,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    breakpoints: {
      768: {
        enabled: false,
      },
    },
    slidesPerView: 3,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
};*/

document.addEventListener("DOMContentLoaded", () => {
  let swiper = new Swiper(".swiper", {
    direction: "horizontal",
    loop: false,
    slidesPerView: 2,
    slidesPerGroup: 1,
    pagination: {
      el: ".swiper-pagination",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
