const legalsSlider = new Swiper('.legals-swiper', {
    slidesPerView: 4,
    spaceBetween: 24,
    // autoHeight: true,
    breakpoints: {
        320: {
            slidesPerView: 1.35,
        },
        900: {
            slidesPerView: 2.5,
        },
        1200: {
            slidesPerView: 4,
        }
    }
})

const reviewsSlider = new Swiper('.reviews-swiper', {
    slidesPerView: 2,
    spaceBetween: 24,
    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        900: {
            slidesPerView: 1.3,
        },
        1200: {
            slidesPerView: 1.6,
        },
        1440: {
            slidesPerView: 2,
        },
       
    },

    navigation: {
        nextEl: '.reviews-slider-next',
        prevEl: '.reviews-slider-prev',
    },
})

const materialsSlider = new Swiper('.materials-swiper', {
    slidesPerView: 3,
    spaceBetween: 24,
    autoHeight: true,
    breakpoints: {
        320: {
            slidesPerView: 1.33,
        },
        900: {
            slidesPerView: 2.15,
        },
        1200: {
            slidesPerView: 3,
        }
    }
})
if(window.innerWidth <= 576) {
    const servicesSlider = new Swiper('.services-swiper', {
        slidesPerView: 1.3,
        spaceBetween: 24,
        autoHeight: true,
    })
}