
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("close-menu");
const sideMenu = document.getElementById("side-menu");
const overlay = document.getElementById("menu-overlay");

function openMenu() {
    sideMenu.classList.add("active");
    overlay.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
}

function closeSideMenu() {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeSideMenu);
overlay.addEventListener("click", closeSideMenu);




// =================================
// CAROUSEL WITH IMAGES AND VIDEOS
// =================================

const collectionCarousel = document.querySelector(
    ".general-carousel-section .carousel"
);

if (collectionCarousel) {

    const carousel = new bootstrap.Carousel(collectionCarousel, {
        interval: false,
        ride: false,
        wrap: true
    });

    let slideTimer;

    function startActiveSlide() {

        clearTimeout(slideTimer);

        const activeSlide = collectionCarousel.querySelector(
            ".carousel-item.active"
        );

        if (!activeSlide) return;

        const video = activeSlide.querySelector("video");

        if (video) {

            video.currentTime = 0;

            const playVideo = function () {
                video.play().catch(function (error) {
                    console.log("Video playback error:", error);
                });
            };

            if (video.readyState >= 2) {
                playVideo();
            } else {
                video.addEventListener("canplay", playVideo, {
                    once: true
                });
            }

        } else {

            slideTimer = setTimeout(function () {
                carousel.next();
            }, 4000);

        }
    }


    // Stop timers and videos before changing slide

    collectionCarousel.addEventListener("slide.bs.carousel", function () {

        clearTimeout(slideTimer);

        const videos = collectionCarousel.querySelectorAll("video");

        videos.forEach(function (video) {
            video.pause();
        });

    });


    // Start the newly active slide

    collectionCarousel.addEventListener("slid.bs.carousel", function () {
        startActiveSlide();
    });


    // Go to the next slide when a video ends

    const videos = collectionCarousel.querySelectorAll("video");

    videos.forEach(function (video) {

        video.addEventListener("ended", function () {
            carousel.next();
        });

    });


    // Start the first slide

    startActiveSlide();

}




/* =================================
   CLIENT REVIEWS CAROUSEL
================================= */

const reviewsTrack = document.querySelector(".reviews-track");
const reviewsNext = document.querySelector(".next-review");
const reviewsPrev = document.querySelector(".prev-review");

if (reviewsTrack && reviewsNext && reviewsPrev) {

    let reviewPosition = 0;

    function getVisibleReviews() {

        if (window.innerWidth <= 600) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;
    }

    function updateReviewsCarousel() {

        const cards = reviewsTrack.querySelectorAll(".review-card");

        const visibleReviews = getVisibleReviews();

        const maxPosition = Math.max(
            0,
            cards.length - visibleReviews
        );

        reviewPosition = Math.min(reviewPosition, maxPosition);

        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(reviewsTrack).gap);

        const offset = reviewPosition * (cardWidth + gap);

        reviewsTrack.style.transform =
            `translateX(-${offset}px)`;

        reviewsPrev.disabled = reviewPosition === 0;
        reviewsNext.disabled = reviewPosition === maxPosition;
    }

    reviewsNext.addEventListener("click", function () {

        const maxPosition =
            reviewsTrack.querySelectorAll(".review-card").length
            - getVisibleReviews();

        if (reviewPosition < maxPosition) {
            reviewPosition++;
            updateReviewsCarousel();
        }

    });

    reviewsPrev.addEventListener("click", function () {

        if (reviewPosition > 0) {
            reviewPosition--;
            updateReviewsCarousel();
        }

    });

    window.addEventListener("resize", updateReviewsCarousel);

    updateReviewsCarousel();

}
