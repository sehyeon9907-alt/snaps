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

function initFloatingItems() {
  const container = document.querySelector(".floating_items");
  const mainVisual = document.querySelector(".main_visual");
  if (!container || !container.animate) return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (isReducedMotionPreferred) return;

  const images = [
    "assets/images/item1.png",
    "assets/images/item2.png",
    "assets/images/item3.png",
    "assets/images/item4.png",
    "assets/images/item5.png",
    "assets/images/item6.png",
    "assets/images/item7.png",
  ];

  const ITEM_WIDTH = 564;

  function isMainVisualInView() {
    if (!mainVisual) return false;
    const rect = mainVisual.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function spawnFloatingItem() {
    if (isMainVisualInView()) {
      setTimeout(spawnFloatingItem, 1000);
      return;
    }

    const fromLeft = Math.random() < 0.5;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const topMin = 80;
    const topMax = Math.max(topMin, viewportHeight - 620);
    const top = topMin + Math.random() * (topMax - topMin);
    const startX = fromLeft ? -ITEM_WIDTH : viewportWidth + ITEM_WIDTH;
    const endX = fromLeft ? viewportWidth + ITEM_WIDTH : -ITEM_WIDTH;

    const item = document.createElement("div");
    item.className = "floating_item";
    item.style.top = `${top}px`;

    const img = document.createElement("img");
    img.src = images[Math.floor(Math.random() * images.length)];
    img.alt = "";
    item.appendChild(img);
    container.appendChild(item);

    const animation = item.animate(
      [
        { transform: `translateX(${startX}px) rotate(0deg)` },
        { transform: `translateX(${endX}px) rotate(360deg)` },
      ],
      { duration: 15000, easing: "linear", fill: "forwards" }
    );

    animation.onfinish = () => {
      item.remove();
      setTimeout(spawnFloatingItem, 10000);
    };
  }

  spawnFloatingItem();
}

function initFooterCloudBurst() {
  const footer = document.querySelector(".footer");
  const logoButton = document.querySelector(".footer_logo_button");
  const hatButton = document.querySelector(".footer_hat_button");
  if (!footer || !footer.animate) return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (isReducedMotionPreferred) return;

  const images = [
    "assets/images/cloud_item1.png",
    "assets/images/cloud_item2.png",
    "assets/images/cloud_item3.png",
    "assets/images/cloud_item4.png",
  ];

  function burst() {
    const footerRect = footer.getBoundingClientRect();
    const hatRect = hatButton.getBoundingClientRect();
    const originX = hatRect.left + hatRect.width / 2 - footerRect.left;
    const originY = hatRect.top + hatRect.height * 0.7 - footerRect.top;

    const item = document.createElement("div");
    item.className = "footer_cloud_burst_item";
    item.style.left = `${originX}px`;
    item.style.top = `${originY}px`;

    const img = document.createElement("img");
    img.src = images[Math.floor(Math.random() * images.length)];
    img.alt = "";
    item.appendChild(img);
    footer.insertBefore(item, hatButton || null);

    // Mostly-upward angle (-90deg = straight up) with a spread of +/-45deg,
    // so the cloud rises up and out from behind the hat rather than scattering downward.
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI / 2);
    const distance = 320 + Math.random() * 320;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const rotate = (Math.random() - 0.5) * 260;
    const duration = 1200 + Math.random() * 600;

    const animation = item.animate(
      [
        {
          transform: "translate(-50%, -50%) translate(0px, 0px) scale(0.1) rotate(0deg)",
          opacity: 0,
        },
        {
          transform: `translate(-50%, -50%) translate(${dx * 0.15}px, ${dy * 0.15}px) scale(1.2) rotate(${rotate * 0.15}deg)`,
          opacity: 1,
          offset: 0.1,
        },
        {
          transform: `translate(-50%, -50%) translate(${dx * 0.65}px, ${dy * 0.65}px) scale(1) rotate(${rotate * 0.65}deg)`,
          opacity: 1,
          offset: 0.7,
        },
        {
          transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.6) rotate(${rotate}deg)`,
          opacity: 0,
        },
      ],
      { duration, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
    );

    animation.onfinish = () => item.remove();
  }

  if (!hatButton) return;

  logoButton?.addEventListener("click", burst);
  hatButton.addEventListener("click", burst);
}

function initFooterCloudShake() {
  const leftButton = document.querySelector(".footer_cloud_left_button");
  const rightButton = document.querySelector(".footer_cloud_right_button");
  if (!leftButton && !rightButton) return;

  const isReducedMotionPreferred = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (isReducedMotionPreferred) return;

  function shake(event) {
    const button = event.currentTarget;
    if (!button.animate) return;
    button.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-10px)" },
        { transform: "translateX(8px)" },
        { transform: "translateX(-6px)" },
        { transform: "translateX(4px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 500, easing: "ease-in-out" }
    );
  }

  leftButton?.addEventListener("click", shake);
  rightButton?.addEventListener("click", shake);
}

document.addEventListener("DOMContentLoaded", () => {
  initMainVisual();
  initEvent();
  initAcrylicWishlist();
  initAcrylicInsta();
  initPhotobook();
  initPhotobookWishlist();
  initAi();
  initFloatingItems();
  initFooterCloudBurst();
  initFooterCloudShake();
});
