// ===============
// HAMBURGER MENU
// ===============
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

        video.pause();
        video.currentTime = 0;
        video.muted = true;
        video.playsInline = true;

        const playVideo = function () {

            video.play().then(function () {

                console.log("Video started successfully");

            }).catch(function (error) {

                console.log("Video playback error:", error);

                // Fallback: avoid blocking the carousel
                slideTimer = setTimeout(function () {
                    carousel.next();
                }, 5000);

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



/* =================================
   WELCOME POPUP AND COOKIES
================================= */

// Read a cookie by name
function getCookie(name) {

    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {

        const [key, value] = cookie.split("=");

        if (key === name) {
            return decodeURIComponent(value);
        }

    }

    return null;
}


// Create a cookie
function setCookie(name, value, days) {

    const date = new Date();

    date.setTime(
        date.getTime() + (days * 24 * 60 * 60 * 1000)
    );

    document.cookie =
        name + "=" + encodeURIComponent(value) +
        "; expires=" + date.toUTCString() +
        "; path=/; SameSite=Lax";

}



// Check the saved preference
function checkCookie() {

    const savedCategory = getCookie("preferredCategory");

    const welcomePopup = document.getElementById("welcome-popup");

    if (!welcomePopup) return;

    if (savedCategory) {

        welcomePopup.innerHTML = `
            <div class="welcome-box">
                <h2>Welcome back!</h2>
                <p>Ready to continue exploring ${savedCategory}?</p>

                <button type="button" class="continue-button">
                    Continue browsing
                </button>
            </div>
        `;

        const continueButton = welcomePopup.querySelector(".continue-button");

        continueButton.addEventListener("click", function () {

            if (savedCategory === "Bathroom Furniture") {
                window.location.href = "bathroom-furniture.html";
            }

            else if (savedCategory === "Floor & Wall Tiles") {
                window.location.href = "floor-wall-tiles.html";
            }

            else if (savedCategory === "Wood & Parquet") {
                window.location.href = "wood-parquet.html";
            }

            else if (savedCategory === "Homepage") {
                welcomePopup.style.display = "none";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

        });

    }

}


// Select a category and continue
const welcomePopup = document.getElementById("welcome-popup");

if (welcomePopup) {

    const categoryButtons = welcomePopup.querySelectorAll(
        "[data-category]"
    );

    const continueButton = document.getElementById("welcome-continue");

    const rememberPreference = document.getElementById(
        "remember-preference"
    );

    let selectedCategory = null;

    // Select a category
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            selectedCategory = button.dataset.category;

            continueButton.disabled = false;

        });

    });


    // Continue to the selected category
    continueButton.addEventListener("click", function () {
    if (!selectedCategory) return;
    if (rememberPreference.checked) {
        setCookie("preferredCategory", selectedCategory, 30);
    }

    if (selectedCategory === "Bathroom Furniture") {
        window.location.href = "bathroom-furniture.html";
    }

    else if (selectedCategory === "Floor & Wall Tiles") {
        window.location.href = "floor-wall-tiles.html";
    }

    else if (selectedCategory === "Wood & Parquet") {
        window.location.href = "wood-parquet.html";
    }

    else if (selectedCategory === "Homepage") {

    welcomePopup.style.display = "none";

    window.removeEventListener("scroll", showWelcomePopup);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

});


    // Show popup after the user starts scrolling
    function showWelcomePopup() {

        if (window.scrollY < 100) return;

        checkCookie();

        welcomePopup.style.display = "flex";

         window.removeEventListener("scroll", showWelcomePopup);

}

window.addEventListener("scroll", showWelcomePopup);

}
