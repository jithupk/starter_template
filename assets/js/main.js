document.addEventListener("DOMContentLoaded", () => {
  const yearTarget = document.querySelector("[data-current-year]");
  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");
  const navCollapseElement = document.querySelector(".navbar-collapse");
  const backToTopButton = document.querySelector("[data-back-to-top]");
  const accordionItems = document.querySelectorAll(".accordion-item");
  const collapseTriggers = document.querySelectorAll("[data-collapse-target]");
  const popoverTriggers = document.querySelectorAll("[data-popover-trigger]");
  const toastTriggers = document.querySelectorAll("[data-toast-target]");
  const toastCloseButtons = document.querySelectorAll("[data-toast-close]");
  const tabBlocks = document.querySelectorAll("[data-tabs]");
  const dropdownTriggers = document.querySelectorAll("[data-dropdown-trigger]");
  const counterItems = document.querySelectorAll("[data-counter]");
  const sliderBlocks = document.querySelectorAll(".js-swiper");
  const bannerBlocks = document.querySelectorAll(".js-banner-slider");
  const modalTriggers = document.querySelectorAll("[data-modal-target]");
  const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
  const offcanvasTriggers = document.querySelectorAll("[data-offcanvas-target]");
  const offcanvasCloseButtons = document.querySelectorAll("[data-offcanvas-close]");
  const videoFrames = document.querySelectorAll("[data-video-frame]");
  const cookieBar = document.querySelector("#cookieBar");
  const cookieButtons = document.querySelectorAll("[data-cookie-action]");
  const cookieStorageKey = "site_cookie_choice";
  const navbarCollapse = window.bootstrap && navCollapseElement
    ? window.bootstrap.Collapse.getOrCreateInstance(navCollapseElement, { toggle: false })
    : null;

  if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
  }

  const syncHeaderState = () => {
    if (!header) {
      return;
    }

    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  const resetVideoFrames = (scope) => {
    const frames = scope
      ? scope.querySelectorAll("[data-video-frame]")
      : videoFrames;

    frames.forEach((frame) => {
      const source = frame.getAttribute("src");
      frame.setAttribute("src", source);
    });
  };

  const openModal = (selector) => {
    const modal = document.querySelector(selector);

    if (!modal) {
      return;
    }

    modal.classList.add("is-active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeModal = (modal) => {
    if (!modal) {
      return;
    }

    modal.classList.remove("is-active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    resetVideoFrames(modal);
  };

  const openOffcanvas = (selector) => {
    const offcanvas = document.querySelector(selector);

    if (!offcanvas) {
      return;
    }

    offcanvas.classList.add("is-active");
    offcanvas.setAttribute("aria-hidden", "false");
    document.body.classList.add("offcanvas-open");
  };

  const closeOffcanvas = (offcanvas) => {
    if (!offcanvas) {
      return;
    }

    offcanvas.classList.remove("is-active");
    offcanvas.setAttribute("aria-hidden", "true");
    document.body.classList.remove("offcanvas-open");
  };

  const closePopover = (popover) => {
    if (!popover) {
      return;
    }

    const trigger = popover.querySelector("[data-popover-trigger]");
    const panel = popover.querySelector(".c-popover__panel");

    popover.classList.remove("is-active");

    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    }

    if (panel) {
      panel.hidden = true;
    }
  };

  const closeAllPopovers = () => {
    document.querySelectorAll(".c-popover.is-active").forEach((popover) => {
      closePopover(popover);
    });
  };

  const openPopover = (popover) => {
    if (!popover) {
      return;
    }

    const trigger = popover.querySelector("[data-popover-trigger]");
    const panel = popover.querySelector(".c-popover__panel");

    if (!trigger || !panel) {
      return;
    }

    closeAllPopovers();
    popover.classList.add("is-active");
    trigger.setAttribute("aria-expanded", "true");
    panel.hidden = false;
  };

  const closeDropdown = (dropdown) => {
    if (!dropdown) {
      return;
    }

    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector(".c-dropdown__menu");

    dropdown.classList.remove("is-active");

    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    }

    if (menu) {
      menu.hidden = true;
    }
  };

  const closeAllDropdowns = () => {
    document.querySelectorAll(".c-dropdown.is-active").forEach((dropdown) => {
      closeDropdown(dropdown);
    });
  };

  const openDropdown = (dropdown) => {
    if (!dropdown) {
      return;
    }

    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector(".c-dropdown__menu");

    if (!trigger || !menu) {
      return;
    }

    closeAllDropdowns();
    dropdown.classList.add("is-active");
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
  };

  const closeToast = (toast) => {
    if (!toast) {
      return;
    }

    if (toast.dataset.toastTimer) {
      window.clearTimeout(Number(toast.dataset.toastTimer));
      delete toast.dataset.toastTimer;
    }

    toast.classList.remove("is-active");
    toast.setAttribute("aria-hidden", "true");
  };

  const openToast = (selector) => {
    const toast = document.querySelector(selector);

    if (!toast) {
      return;
    }

    closeToast(toast);
    toast.classList.add("is-active");
    toast.setAttribute("aria-hidden", "false");

    const delay = Number(toast.dataset.toastDelay || 3200);
    const timer = window.setTimeout(() => {
      closeToast(toast);
    }, delay);

    toast.dataset.toastTimer = String(timer);
  };

  const animateCounter = (element) => {
    const target = Number(element.dataset.counter || 0);
    const duration = 1400;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      element.textContent = Math.floor(progress * target).toString();

      if (progress < 1) {
        window.requestAnimationFrame(tick);
        return;
      }

      element.textContent = target.toString();
    };

    window.requestAnimationFrame(tick);
  };

  const hideCookieBar = () => {
    if (!cookieBar) {
      return;
    }

    cookieBar.classList.remove("is-visible");
  };

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navbarCollapse) {
        navbarCollapse.hide();
      }
    });
  });

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.modalTarget);
    });
  });

  modalCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(button.closest(".c-modal"));
    });
  });

  offcanvasTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openOffcanvas(trigger.dataset.offcanvasTarget);
    });
  });

  offcanvasCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeOffcanvas(button.closest(".c-offcanvas"));
    });
  });

  popoverTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();

      const popover = trigger.closest(".c-popover");
      const isOpen = popover && popover.classList.contains("is-active");

      if (isOpen) {
        closePopover(popover);
        return;
      }

      openPopover(popover);
    });
  });

  toastTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openToast(trigger.dataset.toastTarget);
    });
  });

  toastCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeToast(button.closest(".c-toast"));
    });
  });

  tabBlocks.forEach((block) => {
    const triggers = block.querySelectorAll("[data-tab-target]");
    const panels = block.querySelectorAll("[role=tabpanel]");

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const target = block.querySelector(trigger.dataset.tabTarget);

        if (!target) {
          return;
        }

        triggers.forEach((button) => {
          button.classList.remove("is-active");
          button.setAttribute("aria-selected", "false");
        });

        panels.forEach((panel) => {
          panel.hidden = true;
        });

        trigger.classList.add("is-active");
        trigger.setAttribute("aria-selected", "true");
        target.hidden = false;
      });
    });
  });

  dropdownTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();

      const dropdown = trigger.closest(".c-dropdown");
      const isOpen = dropdown && dropdown.classList.contains("is-active");

      if (isOpen) {
        closeDropdown(dropdown);
        return;
      }

      openDropdown(dropdown);
    });
  });

  if (counterItems.length) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        animateCounter(entry.target);
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    counterItems.forEach((counter) => {
      observer.observe(counter);
    });
  }

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".c-popover")) {
      closeAllPopovers();
    }

    if (!event.target.closest(".c-dropdown")) {
      closeAllDropdowns();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    const activeModal = document.querySelector(".c-modal.is-active");
    const activeOffcanvas = document.querySelector(".c-offcanvas.is-active");
    const activePopover = document.querySelector(".c-popover.is-active");
    const activeToast = document.querySelector(".c-toast.is-active");
    const activeDropdown = document.querySelector(".c-dropdown.is-active");

    if (activeModal) {
      closeModal(activeModal);
      return;
    }

    if (activeOffcanvas) {
      closeOffcanvas(activeOffcanvas);
      return;
    }

    if (activePopover) {
      closePopover(activePopover);
      return;
    }

    if (activeDropdown) {
      closeDropdown(activeDropdown);
      return;
    }

    if (activeToast) {
      closeToast(activeToast);
    }
  });

  if (cookieBar && !window.localStorage.getItem(cookieStorageKey)) {
    window.setTimeout(() => {
      cookieBar.classList.add("is-visible");
    }, 500);
  }

  cookieButtons.forEach((button) => {
    button.addEventListener("click", () => {
      window.localStorage.setItem(cookieStorageKey, button.dataset.cookieAction);
      hideCookieBar();
    });
  });

  if (backToTopButton) {
    const syncBackToTopState = () => {
      backToTopButton.classList.toggle("is-visible", window.scrollY > 500);
    };

    syncBackToTopState();
    window.addEventListener("scroll", syncBackToTopState, { passive: true });

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const content = item.querySelector(".accordion-content");

    if (!trigger || !content) {
      return;
    }

    item.style.overflow = "hidden";

    trigger.addEventListener("click", (event) => {
      event.preventDefault();

      if (item.dataset.animating === "true") {
        return;
      }

      const wasOpen = item.open;
      const startHeight = `${item.offsetHeight}px`;
      let endHeight = `${trigger.offsetHeight}px`;

      if (!wasOpen) {
        item.open = true;
        endHeight = `${trigger.offsetHeight + content.offsetHeight}px`;
      }

      item.dataset.animating = "true";

      const animation = item.animate(
        [
          { height: startHeight },
          { height: endHeight }
        ],
        {
          duration: 280,
          easing: "ease"
        }
      );

      animation.onfinish = () => {
        item.open = !wasOpen;
        item.style.height = "";
        item.dataset.animating = "false";
      };

      animation.oncancel = () => {
        item.style.height = "";
        item.dataset.animating = "false";
      };
    });
  });

  collapseTriggers.forEach((trigger) => {
    const target = document.querySelector(trigger.dataset.collapseTarget);

    if (!target) {
      return;
    }

    trigger.addEventListener("click", () => {
      if (target.dataset.animating === "true") {
        return;
      }

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const startHeight = `${target.offsetHeight}px`;

      target.dataset.animating = "true";
      target.style.overflow = "hidden";

      if (!isExpanded) {
        target.hidden = false;
        const endHeight = `${target.scrollHeight}px`;
        const animation = target.animate(
          [
            { height: startHeight },
            { height: endHeight }
          ],
          {
            duration: 280,
            easing: "ease"
          }
        );

        trigger.setAttribute("aria-expanded", "true");

        animation.onfinish = () => {
          target.style.height = "";
          target.style.overflow = "";
          target.dataset.animating = "false";
        };

        animation.oncancel = () => {
          target.style.height = "";
          target.style.overflow = "";
          target.dataset.animating = "false";
        };

        return;
      }

      const animation = target.animate(
        [
          { height: startHeight },
          { height: "0px" }
        ],
        {
          duration: 280,
          easing: "ease"
        }
      );

      trigger.setAttribute("aria-expanded", "false");

      animation.onfinish = () => {
        target.hidden = true;
        target.style.height = "";
        target.style.overflow = "";
        target.dataset.animating = "false";
      };

      animation.oncancel = () => {
        target.style.height = "";
        target.style.overflow = "";
        target.dataset.animating = "false";
      };
    });
  });

  bannerBlocks.forEach((block) => {
    const sliderElement = block.querySelector(".swiper");
    const slides = block.querySelectorAll(".swiper-slide");
    const nextButton = block.querySelector(".js-banner-next");
    const prevButton = block.querySelector(".js-banner-prev");
    const pagination = block.querySelector(".js-banner-pagination");
    const autoplayEnabled = block.dataset.bannerAutoplay === "true";
    const autoplayDelay = Number(block.dataset.bannerDelay || 5000);

    if (!sliderElement || slides.length <= 1 || !window.Swiper) {
      block.classList.add("c-banner--static");
      return;
    }

    new window.Swiper(sliderElement, {
      slidesPerView: 1,
      spaceBetween: 0,
      speed: 800,
      loop: true,
      effect: "slide",
      autoplay: autoplayEnabled
        ? {
            delay: autoplayDelay,
            disableOnInteraction: false
          }
        : false,
      navigation: nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton
          }
        : undefined,
      pagination: pagination
        ? {
            el: pagination,
            clickable: true
          }
        : undefined
    });
  });

  sliderBlocks.forEach((block) => {
    if (block.classList.contains("js-banner-slider")) {
      return;
    }

    const sliderElement = block.querySelector(".swiper");
    const nextButton = block.querySelector(".js-swiper-next");
    const prevButton = block.querySelector(".js-swiper-prev");
    const pagination = block.querySelector(".js-swiper-pagination");

    if (!sliderElement || !window.Swiper) {
      return;
    }

    const slidesMobile = Number(block.dataset.slidesMobile || 1);
    const slidesTablet = Number(block.dataset.slidesTablet || 2);
    const slidesDesktop = Number(block.dataset.slidesDesktop || 3);
    const spaceBetween = Number(block.dataset.spaceBetween || 24);

    new window.Swiper(sliderElement, {
      slidesPerView: slidesMobile,
      spaceBetween,
      speed: 700,
      loop: false,
      watchOverflow: true,
      navigation: nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton
          }
        : undefined,
      pagination: pagination
        ? {
            el: pagination,
            clickable: true
          }
        : undefined,
      breakpoints: {
        768: {
          slidesPerView: slidesTablet
        },
        1200: {
          slidesPerView: slidesDesktop
        }
      }
    });
  });
});
