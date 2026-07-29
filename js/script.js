function handleMainVisualSlideChange(container) {
  const slides = container.querySelectorAll(".swiper_slide");

  slides.forEach((slide) => {
    const video = slide.querySelector("video");
    if (!video) return;

    const isActiveSlide = slide.classList.contains("is_active");
    if (isActiveSlide) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}

function initMainVisual() {
  const container = document.querySelector(".main_visual .swiper");
  if (!container || typeof Swiper === "undefined") return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const swiper = new Swiper(container, {
    wrapperClass: "swiper_wrapper",
    slideClass: "swiper_slide",
    slideActiveClass: "is_active",
    slideDuplicateActiveClass: "is_active",
    loop: true,
    autoplay: isReducedMotionPreferred
      ? false
      : {
          delay: 4000,
          disableOnInteraction: false,
        },
    on: {
      init: () => handleMainVisualSlideChange(container),
      slideChangeTransitionStart: () => handleMainVisualSlideChange(container),
    },
  });

  const playButton = container.querySelector(".play_button");
  const pauseButton = container.querySelector(".pause_button");

  function setControlActive(activeButton, inactiveButton) {
    activeButton?.classList.add("is_active");
    inactiveButton?.classList.remove("is_active");
  }

  function handlePlayClick() {
    swiper.autoplay.start();
    setControlActive(playButton, pauseButton);
  }

  function handlePauseClick() {
    swiper.autoplay.stop();
    setControlActive(pauseButton, playButton);
  }

  playButton?.addEventListener("click", handlePlayClick);
  pauseButton?.addEventListener("click", handlePauseClick);
}

function initEvent() {
  const container = document.querySelector(".event .swiper");
  if (!container || typeof Swiper === "undefined") return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  new Swiper(container, {
    wrapperClass: "swiper_wrapper",
    slideClass: "swiper_slide",
    slideActiveClass: "is_active",
    slideDuplicateActiveClass: "is_active",
    loop: true,
    autoplay: isReducedMotionPreferred
      ? false
      : {
          delay: 5000,
          disableOnInteraction: false,
        },
  });
}

function initAcrylicWishlist() {
  const buttons = document.querySelectorAll(".acrylic .wish_button");

  function handleWishButtonClick(event) {
    const button = event.currentTarget;
    const isActive = button.classList.toggle("is_active");
    button.setAttribute("aria-pressed", String(isActive));
  }

  buttons.forEach((button) => {
    button.addEventListener("click", handleWishButtonClick);
  });
}

function initPhotobookWishlist() {
  const buttons = document.querySelectorAll(".photobook .wishlist_button");

  function handleWishlistButtonClick(event) {
    event.preventDefault();
    const button = event.currentTarget;
    const isActive = button.classList.toggle("is_active");
    button.setAttribute("aria-pressed", String(isActive));
  }

  buttons.forEach((button) => {
    button.addEventListener("click", handleWishlistButtonClick);
  });
}

function initAcrylicInsta() {
  const container = document.querySelector(".acrylic .insta .swiper");
  if (!container || typeof Swiper === "undefined") return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (isReducedMotionPreferred) return;

  new Swiper(container, {
    wrapperClass: "swiper_wrapper",
    slideClass: "swiper_slide",
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    loopAdditionalSlides: 14,
    roundLengths: true,
    allowTouchMove: false,
    speed: 6000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
  });
}

function initPhotobook() {
  const track = document.querySelector(".photobook .photobook_track");
  if (!track || typeof IntersectionObserver === "undefined") return;

  const panels = track.querySelectorAll(".photobook_panel");
  const triggers = track.querySelectorAll(".photobook_trigger");

  function setActivePanel(index) {
    panels.forEach((panel, panelIndex) => {
      panel.classList.toggle("is_active", panelIndex === index);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = Number(entry.target.dataset.photobookTrigger);
        setActivePanel(index);
      });
    },
    { threshold: 0, rootMargin: "-50% 0px -50% 0px" }
  );

  triggers.forEach((trigger) => observer.observe(trigger));
}

function initAi() {
  const container = document.querySelector(".ai .swiper");
  if (!container || typeof Swiper === "undefined") return;

  const swiper = new Swiper(container, {
    wrapperClass: "swiper_wrapper",
    slideClass: "swiper_slide",
    slideActiveClass: "is_active",
    loop: true,
  });

  function handleTurnPrevClick() {
    swiper.slidePrev();
  }

  function handleTurnNextClick() {
    swiper.slideNext();
  }

  container.querySelectorAll(".turn_prev").forEach((button) => {
    button.addEventListener("click", handleTurnPrevClick);
  });
  container.querySelectorAll(".turn_next").forEach((button) => {
    button.addEventListener("click", handleTurnNextClick);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMainVisual();
  initEvent();
  initAcrylicWishlist();
  initAcrylicInsta();
  initPhotobook();
  initPhotobookWishlist();
  initAi();
});
