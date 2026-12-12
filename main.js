
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // 1. MOBILE NAVIGATION
  // =========================================

  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    const menuBtnIcon = menuBtn.querySelector("i");

    const closeMenu = () => {
      navLinks.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");

      if (menuBtnIcon) {
        menuBtnIcon.className = "ri-menu-line";
      }
    };

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuBtn.setAttribute("aria-expanded", String(isOpen));

      if (menuBtnIcon) {
        menuBtnIcon.className = isOpen
          ? "ri-close-line"
          : "ri-menu-line";
      }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }


  // =========================================
  // 2. SCROLL REVEAL ANIMATIONS
  // =========================================

  const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
    delay: 200,
    easing: "ease-in-out",
    reset: false
  };

  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal();

    const reveal = (selector, options = {}) => {
      if (document.querySelector(selector)) {
        sr.reveal(selector, {
          ...scrollRevealOption,
          ...options
        });
      }
    };

    // Hero Section
    reveal(".header__image img", {
      origin: "right"
    });

    reveal(".header__content h2", {
      delay: 300
    });

    reveal(".header__content h1", {
      delay: 500
    });

    reveal(".header__content h3", {
      delay: 700
    });

    reveal(".header__content p", {
      delay: 900
    });

    reveal(".header__btns", {
      delay: 1100
    });

    // About Section
    reveal(".intro__image", {
      origin: "left"
    });

    reveal(".intro__content .section__subheader", {
      delay: 300
    });

    reveal(".intro__content .section__header", {
      delay: 400
    });

    reveal(".intro__description", {
      delay: 500
    });

    reveal(".intro__grid", {
      delay: 600
    });

    reveal(".intro__content h4", {
      delay: 700
    });

    reveal(".intro__flex div", {
      delay: 800,
      interval: 200
    });

    // Skills Section
    reveal(".skills__container .section__subheader");

    reveal(".skills__container .section__header", {
      delay: 300
    });

    reveal(".skills__description", {
      delay: 400
    });

    reveal(".skills__container .service__card", {
      interval: 150
    });

    // Journey Section
    reveal(".journey__grid .journey__card", {
      interval: 300
    });

    // Services Section
    reveal(".service__container .service__card", {
      interval: 200
    });

    // Portfolio Section
    reveal(".portfolio__card", {
      interval: 200,
      distance: "30px"
    });

    // Banner Section
    reveal(".banner__content .section__header");

    reveal(".banner__content p", {
      delay: 300
    });

    reveal(".banner__btn", {
      delay: 500
    });

    // Why Hire Me Section
    reveal(".why__card", {
      interval: 200
    });

    // Contact Section
    reveal(".contact__card", {
      interval: 200
    });

    // Blog Section (if available)
    reveal(".blog__card", {
      interval: 300
    });
  }


  // =========================================
  // 3. PORTFOLIO FILTER - MIXITUP
  // =========================================

  const portfolioGrid = document.querySelector(".portfolio__grid");
  const portfolioNav = document.querySelector(".portfolio__nav");

  if (
    portfolioGrid &&
    typeof mixitup !== "undefined"
  ) {
    const mixer = mixitup(portfolioGrid, {
      selectors: {
        target: ".portfolio__card"
      },
      animation: {
        duration: 300,
        effects: "fade scale(0.96)",
        easing: "ease-in-out"
      }
    });

    if (portfolioNav) {
      portfolioNav.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {

          portfolioNav.querySelectorAll("button").forEach((item) => {
            item.classList.remove("active");
          });

          button.classList.add("active");

          const filter = button.getAttribute("data-filter");

          if (filter) {
            mixer.filter(filter);
          }
        });
      });
    }
  }


  // =========================================
  // 4. SWIPER SLIDER
  // =========================================

  const swiperElement = document.querySelector(".swiper");

  if (
    swiperElement &&
    typeof Swiper !== "undefined"
  ) {
    new Swiper(".swiper", {
      slidesPerView: 2,
      spaceBetween: 30,
      loop: true,

      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },

      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },

      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 20
        },

        768: {
          slidesPerView: 2,
          spaceBetween: 30
        }
      }
    });
  }


  // =========================================
  // 5. SMOOTH SCROLLING
  // =========================================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });


  // =========================================
  // 6. ACTIVE NAVIGATION LINK
  // =========================================

  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav__links a");

  if (
    sections.length &&
    navItems.length &&
    "IntersectionObserver" in window
  ) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            const currentId = entry.target.id;

            navItems.forEach((link) => {
              const isActive =
                link.getAttribute("href") === `#${currentId}`;

              link.classList.toggle("active", isActive);
            });
          }

        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }


  // =========================================
  // 7. NAVBAR SCROLL EFFECT
  // =========================================

  const navbar = document.querySelector("nav");

  const updateNavbar = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
  };

  updateNavbar();

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });


  // =========================================
  // 8. AUTOMATIC FOOTER YEAR
  // =========================================

  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

});
