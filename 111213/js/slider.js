document.addEventListener('DOMContentLoaded', function() {
  if (typeof Swiper === 'undefined') return;
  const swiper = new Swiper('.mySwiper', {
    speed: 600,
    spaceBetween: 16,
    slidesPerView: 1,
    centeredSlides: false,
    loop: true,
    autoplay: { delay: 2500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    scrollbar: { el: '.swiper-scrollbar', draggable: true },
    breakpoints: {
      640: { slidesPerView: 1.5, spaceBetween: 18 },
      768: { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 3, spaceBetween: 22 },
      1440: { slidesPerView: 4, spaceBetween: 24 }
    }
  });
});
