const body = document.body;
const transitionOverlay = document.getElementById("transitionOverlay");
const burger = document.getElementById("burgerBtn");

const ICONS = {
  "icon-brand": {
    viewBox: "0 0 24 24",
    body: `<path d="M6 15.6c0-4.6 3.6-8.2 8.1-8.2h3.9v3.9c0 4.6-3.6 8.2-8.1 8.2H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 18.8V9.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M12 13.3l4.2-4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
  },
  "icon-home": {
    viewBox: "0 0 24 24",
    body: `<path d="M3.8 11.2L12 4.3l8.2 6.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.7 10.4V19h10.6v-8.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19v-4.9h4V19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "icon-about": {
    viewBox: "0 0 24 24",
    body: `<circle cx="12" cy="8.2" r="3.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.4 19.2c.5-3.7 2.9-5.7 6.6-5.7s6 2 6.6 5.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
  },
  "icon-services": {
    viewBox: "0 0 24 24",
    body: `<rect x="4.1" y="4.3" width="15.8" height="15.4" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 9.1h8.1M8 12.1h8.1M8 15.1h4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
  },
  "icon-results": {
    viewBox: "0 0 24 24",
    body: `<path d="M4.5 18.4h15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M6.4 15.2l3.7-3.7 2.8 2.8 4.5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.4" cy="15.2" r="1.1" fill="currentColor"/><circle cx="10.1" cy="11.5" r="1.1" fill="currentColor"/><circle cx="12.9" cy="14.3" r="1.1" fill="currentColor"/><circle cx="17.4" cy="9.3" r="1.1" fill="currentColor"/>`,
  },
  "icon-prices": {
    viewBox: "0 0 24 24",
    body: `<path d="M6.2 8.1h11.6M7.3 12h9.4M9.1 15.9h5.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><rect x="4.2" y="5" width="15.6" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/>`,
  },
  "icon-contacts": {
    viewBox: "0 0 24 24",
    body: `<path d="M5.2 7.2A2.7 2.7 0 0 1 7.9 4.5h8.2a2.7 2.7 0 0 1 2.7 2.7v9.7a2.7 2.7 0 0 1-2.7 2.7H7.9a2.7 2.7 0 0 1-2.7-2.7V7.2z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.1 8.1l5.9 4.8 5.9-4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "icon-plus": {
    viewBox: "0 0 24 24",
    body: `<path d="M12 5.2v13.6M5.2 12h13.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`,
  },
  "icon-arrow-left": {
    viewBox: "0 0 24 24",
    body: `<path d="M15.7 5.7l-6.4 6.3 6.4 6.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "icon-arrow-right": {
    viewBox: "0 0 24 24",
    body: `<path d="M8.3 5.7l6.4 6.3-6.4 6.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "icon-close": {
    viewBox: "0 0 24 24",
    body: `<path d="M6.2 6.2l11.6 11.6M17.8 6.2L6.2 17.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`,
  },
  "icon-telegram": {
    viewBox: "0 0 24 24",
    body: `<path d="M20.2 4.7L3.7 11.2l4.8 1.9 1.9 5 2.9-2.8 4.8 3.5 2.1-14.1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.8 13.1l9.5-7.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  },
  "icon-instagram": {
    viewBox: "0 0 24 24",
    body: `<rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor"/>`,
  },
  "icon-youtube": {
    viewBox: "0 0 24 24",
    body: `<rect x="3.9" y="6.2" width="16.2" height="11.6" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10.3 9.5l5.2 2.5-5.2 2.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>`,
  },
  "icon-mail": {
    viewBox: "0 0 24 24",
    body: `<rect x="4.5" y="5.5" width="15" height="13" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.4 7.1l6.6 5.2 6.6-5.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "icon-chat": {
    viewBox: "0 0 24 24",
    body: `<path d="M5 6.9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6.2a3 3 0 0 1-3 3H10l-4.3 3 .7-3.1A3 3 0 0 1 5 13.1V6.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>`,
  },
  "icon-globe": {
    viewBox: "0 0 24 24",
    body: `<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.8 12h16.4M12 3.8c2.3 2.2 3.6 5 3.6 8.2S14.3 18 12 20.2M12 3.8c-2.3 2.2-3.6 5-3.6 8.2S9.7 18 12 20.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
  "icon-heart": {
    viewBox: "0 0 24 24",
    body: `<path d="M12 19.7l-6.8-6.3a4.2 4.2 0 0 1 5.9-6l.9.9.9-.9a4.2 4.2 0 0 1 5.9 6L12 19.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>`,
  },
};

const PAGE_META = {
  home: { label: "Главная", href: "index.html", icon: "icon-home", order: "01" },
  about: { label: "О специалисте", href: "about.html", icon: "icon-about", order: "02" },
  services: { label: "Услуги", href: "services.html", icon: "icon-services", order: "03" },
  results: { label: "Результаты", href: "results.html", icon: "icon-results", order: "04" },
  prices: { label: "Цены", href: "prices.html", icon: "icon-prices", order: "05" },
  contacts: { label: "Контакты", href: "contacts.html", icon: "icon-contacts", order: "06" },
};

const icon = (name, className = "") => {
  const data = ICONS[name] || ICONS[`icon-${name}`];
  if (!data) return "";
  return `<svg class="${className}" aria-hidden="true" viewBox="${data.viewBox}">${data.body}</svg>`;
};

const inlineLegacySpriteUses = () => {
  document.querySelectorAll("svg use").forEach((use) => {
    const ref = use.getAttribute("href") || use.getAttribute("xlink:href");
    if (!ref || !ref.startsWith("icons.svg#")) return;

    const key = ref.split("#")[1];
    const data = ICONS[key];
    if (!data) return;

    const svg = use.closest("svg");
    if (!svg) return;
    svg.setAttribute("viewBox", data.viewBox);
    svg.innerHTML = data.body;
  });
};

const getPageByHref = (href = "") => {
  if (href.includes("about.html")) return "about";
  if (href.includes("services.html")) return "services";
  if (href.includes("results.html")) return "results";
  if (href.includes("prices.html")) return "prices";
  if (href.includes("contacts.html")) return "contacts";
  if (href.includes("index.html")) return "home";
  return "";
};

const markActiveNav = () => {
  const page = body.dataset.page;
  if (!page) return;
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.pageLink === page);
  });
};

const decorateNavigation = () => {
  const brandMark = document.querySelector(".brand-mark");
  if (brandMark) brandMark.innerHTML = icon("icon-brand", "brand-icon");

  document.querySelectorAll(".main-nav [data-page-link]").forEach((link) => {
    const key = link.dataset.pageLink;
    const meta = PAGE_META[key];
    if (!meta) return;
    link.innerHTML = `${icon(meta.icon, "nav-icon")}<span>${meta.label}</span>`;
  });

  document.querySelectorAll(".floating-rail [data-page-link]").forEach((link) => {
    const key = link.dataset.pageLink;
    const meta = PAGE_META[key];
    if (!meta) return;
    link.innerHTML = `${icon(meta.icon, "rail-icon")}<span class="sr-only">${meta.label}</span>`;
    link.setAttribute("aria-label", meta.label);
  });
};

const decorateCrossPageLinks = () => {
  document.querySelectorAll("a.btn[href], a.link-inline[href]").forEach((link) => {
    if (
      link.closest(".main-nav") ||
      link.closest(".floating-rail") ||
      link.closest(".menu-overlay-nav") ||
      link.querySelector(".route-icon")
    ) {
      return;
    }

    const page = getPageByHref(link.getAttribute("href") || "");
    if (!page) return;

    const label = link.textContent.trim();
    link.innerHTML = `${icon(PAGE_META[page].icon, "route-icon")}<span>${label}</span>`;
  });
};

const injectServiceIcons = () => {
  const iconSet = [
    "icon-heart",
    "icon-services",
    "icon-results",
    "icon-prices",
    "icon-chat",
    "icon-globe",
  ];

  document.querySelectorAll(".service-card").forEach((card, index) => {
    if (card.querySelector(".service-icon")) return;
    const title = card.querySelector("h3");
    if (!title) return;

    const head = document.createElement("div");
    head.className = "service-head";

    const iconNode = document.createElement("span");
    iconNode.className = "service-icon";
    iconNode.innerHTML = icon(iconSet[index % iconSet.length]);

    title.parentNode.insertBefore(head, title);
    head.append(iconNode, title);
  });
};

const injectContactIcons = () => {
  document.querySelectorAll(".contact-item").forEach((item) => {
    if (item.querySelector(".contact-item-head")) return;
    const label = item.querySelector("small");
    if (!label) return;

    const text = label.textContent.toLowerCase();
    let iconName = "icon-chat";
    if (text.includes("соц")) iconName = "icon-instagram";
    if (text.includes("email")) iconName = "icon-mail";
    if (text.includes("формат")) iconName = "icon-globe";

    const wrap = document.createElement("div");
    wrap.className = "contact-item-head";

    const iconNode = document.createElement("span");
    iconNode.className = "contact-card-icon";
    iconNode.innerHTML = icon(iconName);

    label.parentNode.insertBefore(wrap, label);
    wrap.append(iconNode, label);
  });
};

const renderFooter = () => {
  const footer = document.querySelector(".site-footer");
  if (!footer) return;

  const page = body.dataset.page || "";
  const navLinks = Object.entries(PAGE_META)
    .map(([key, meta]) => {
      const active = page === key ? " is-active" : "";
      return `<a class="footer-nav-link${active}" href="${meta.href}" data-page-link="${key}">${meta.label}</a>`;
    })
    .join("");

  footer.innerHTML = `
    <div class="footer-inner glass-card">
      <div class="footer-col">
        <a class="brand footer-brand" href="index.html">
          <span class="brand-mark">${icon("icon-brand", "brand-icon")}</span>
          <span class="brand-text">
            <span class="brand-title">Светлана Пирожкова</span>
            <span class="brand-subtitle">Консультант по питанию</span>
          </span>
        </a>
        <p>Личный результат -23 кг и более 5 лет практики. Помогаю менять пищевые привычки без жестких диет.</p>
      </div>
      <nav class="footer-col" aria-label="Навигация в футере">
        <h3>Страницы</h3>
        ${navLinks}
      </nav>
      <div class="footer-col">
        <h3>Контакты</h3>
        <a class="footer-contact-link" href="https://t.me/" target="_blank" rel="noopener">${icon("icon-telegram", "footer-icon")}<span>Telegram</span></a>
        <a class="footer-contact-link" href="mailto:hello@sveta-nutri.ru">${icon("icon-mail", "footer-icon")}<span>hello@sveta-nutri.ru</span></a>
        <a class="footer-contact-link" href="contacts.html">${icon("icon-globe", "footer-icon")}<span>Онлайн по всему миру</span></a>
      </div>
      <div class="footer-col">
        <h3>Соцсети</h3>
        <a class="footer-contact-link" href="https://instagram.com/" target="_blank" rel="noopener">${icon("icon-instagram", "footer-icon")}<span>Instagram</span></a>
        <a class="footer-contact-link" href="https://youtube.com/" target="_blank" rel="noopener">${icon("icon-youtube", "footer-icon")}<span>YouTube</span></a>
        <a class="btn btn-primary footer-book-btn" href="contacts.html#booking-form">${icon("icon-contacts", "route-icon")}<span>Записаться</span></a>
      </div>
    </div>
    <div class="footer-bottom container">
      <span>© 2026 Светлана Пирожкова. Все права защищены.</span>
      <span>г. Краснодар · консультации онлайн</span>
    </div>
  `;
};

const buildMenuOverlay = () => {
  if (document.getElementById("menuOverlay")) return document.getElementById("menuOverlay");

  const page = body.dataset.page || "";
  const menuLinks = Object.entries(PAGE_META)
    .map(([key, meta]) => {
      const active = page === key ? " is-active" : "";
      return `
        <a class="menu-link${active}" href="${meta.href}" data-page-link="${key}">
          <span class="menu-link-main">
            ${icon(meta.icon, "menu-link-icon")}
            <span>${meta.label}</span>
          </span>
          <span class="menu-link-num">${meta.order}</span>
        </a>
      `;
    })
    .join("");

  const overlay = document.createElement("div");
  overlay.className = "menu-overlay";
  overlay.id = "menuOverlay";
  overlay.innerHTML = `
    <div class="menu-overlay-panel">
      <div class="menu-overlay-head">
        <p class="menu-overlay-kicker">Навигация по сайту</p>
        <button class="menu-close" id="menuCloseBtn" type="button" aria-label="Закрыть меню">
          ${icon("icon-close")}
        </button>
      </div>
      <div class="menu-overlay-grid">
        <nav class="menu-overlay-nav">${menuLinks}</nav>
        <aside class="menu-overlay-side">
          <article class="menu-side-card">
            <small>Запись на консультацию</small>
            <p>Выберите формат, который подходит вашему ритму, и получите персональный план без перегруза.</p>
          </article>
          <article class="menu-side-card">
            <small>Быстрые контакты</small>
            <p><a href="https://t.me/" target="_blank" rel="noopener">@sveta.nutri</a><br /><a href="mailto:hello@sveta-nutri.ru">hello@sveta-nutri.ru</a></p>
          </article>
          <div class="menu-side-actions">
            <a class="btn btn-primary" href="contacts.html#booking-form">Записаться</a>
            <a class="btn btn-ghost" href="prices.html">Смотреть цены</a>
          </div>
        </aside>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  return overlay;
};

const initBurger = () => {
  if (!burger) return;

  const overlay = buildMenuOverlay();
  const closeBtn = overlay.querySelector("#menuCloseBtn");
  burger.setAttribute("aria-controls", "menuOverlay");

  const closeMenu = () => {
    body.classList.remove("menu-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    body.classList.add("menu-open");
    burger.classList.add("is-active");
    burger.setAttribute("aria-expanded", "true");
  };

  burger.addEventListener("click", () => {
    if (body.classList.contains("menu-open")) closeMenu();
    else openMenu();
  });

  closeBtn?.addEventListener("click", closeMenu);
  overlay.addEventListener("click", (event) => {
    if (!event.target.closest(".menu-overlay-panel")) closeMenu();
  });

  overlay.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
};

const initReveal = () => {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  nodes.forEach((node) => observer.observe(node));
};

const initFaq = () => {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const answer = item.querySelector(".faq-answer");
    const inner = item.querySelector(".faq-answer-inner");
    if (!trigger || !answer || !inner) return;

    const isOpen = item.classList.contains("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    answer.style.height = isOpen ? "auto" : "0px";

    const open = () => {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      answer.style.height = `${inner.scrollHeight}px`;
    };

    const close = () => {
      answer.style.height = `${inner.scrollHeight}px`;
      window.requestAnimationFrame(() => {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        answer.style.height = "0px";
      });
    };

    trigger.addEventListener("click", () => {
      if (item.classList.contains("is-open")) close();
      else open();
    });

    answer.addEventListener("transitionend", () => {
      if (item.classList.contains("is-open")) {
        answer.style.height = "auto";
      }
    });
  });
};

const createCarouselButton = (direction, label) => {
  const button = document.createElement("button");
  button.className = `carousel-btn ${direction}`;
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.innerHTML = icon(direction === "prev" ? "icon-arrow-left" : "icon-arrow-right");
  return button;
};

const prepareCarousels = () => {
  const beforeAfter = document.querySelector("[data-home-carousel]");
  if (beforeAfter) {
    beforeAfter.classList.add("carousel", "before-after-carousel");
    beforeAfter.dataset.carousel = "before-after";
    beforeAfter.dataset.mobileOnly = "true";

    const track = beforeAfter.querySelector(".before-after-grid");
    if (track) {
      track.classList.add("carousel-track");
      track.classList.remove("is-home-carousel-track");
      track.querySelectorAll(".ba-card").forEach((card) => card.classList.add("carousel-slide"));
    }

    if (!beforeAfter.querySelector(".carousel-btn.prev")) {
      beforeAfter.prepend(createCarouselButton("prev", "Предыдущий слайд"));
    }
    if (!beforeAfter.querySelector(".carousel-btn.next")) {
      beforeAfter.append(createCarouselButton("next", "Следующий слайд"));
    }
    if (!beforeAfter.querySelector(".carousel-dots")) {
      const dots = document.createElement("div");
      dots.className = "carousel-dots";
      beforeAfter.append(dots);
    }
  }

  const reviewsGrid = document.querySelector(".testimonial-grid");
  if (reviewsGrid && !reviewsGrid.closest(".carousel")) {
    const wrapper = document.createElement("div");
    wrapper.className = "testimonial-carousel carousel";
    wrapper.dataset.carousel = "reviews";
    wrapper.dataset.mobileOnly = "true";

    const prev = createCarouselButton("prev", "Предыдущий отзыв");
    const next = createCarouselButton("next", "Следующий отзыв");
    const dots = document.createElement("div");
    dots.className = "carousel-dots";

    reviewsGrid.classList.remove("testimonial-grid");
    reviewsGrid.classList.add("testimonial-track", "carousel-track");
    reviewsGrid.querySelectorAll(".testimonial").forEach((card) => card.classList.add("carousel-slide"));

    reviewsGrid.parentNode.insertBefore(wrapper, reviewsGrid);
    wrapper.append(prev, reviewsGrid, next, dots);
  }
};

const initCarousels = () => {
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const prev = carousel.querySelector(".carousel-btn.prev");
    const next = carousel.querySelector(".carousel-btn.next");
    const dotsWrap = carousel.querySelector(".carousel-dots");
    if (!track || !slides.length || !prev || !next || !dotsWrap) return;

    const mobileOnly = carousel.dataset.mobileOnly === "true";
    let currentIndex = 0;
    let enabled = false;

    const shouldEnable = () => !mobileOnly || window.matchMedia("(max-width: 640px)").matches;

    const buildDots = () => {
      dotsWrap.innerHTML = "";
      slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = "carousel-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `Перейти к слайду ${index + 1}`);
        dot.addEventListener("click", () => scrollTo(index));
        dotsWrap.append(dot);
      });
    };

    const updateDots = () => {
      [...dotsWrap.querySelectorAll(".carousel-dot")].forEach((dot, index) => {
        dot.classList.toggle("is-active", index === currentIndex);
      });
      prev.disabled = currentIndex === 0;
      next.disabled = currentIndex === slides.length - 1;
    };

    const scrollTo = (index) => {
      currentIndex = Math.max(0, Math.min(index, slides.length - 1));
      slides[currentIndex].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      updateDots();
    };

    const getClosestIndex = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDistance = Number.POSITIVE_INFINITY;
      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(slideCenter - center);
        if (distance < minDistance) {
          minDistance = distance;
          closest = index;
        }
      });
      return closest;
    };

    const syncMode = () => {
      enabled = shouldEnable();
      carousel.classList.toggle("is-carousel-enabled", enabled);

      if (!enabled) {
        currentIndex = 0;
        track.scrollLeft = 0;
      }

      updateDots();
    };

    buildDots();
    syncMode();

    prev.addEventListener("click", () => {
      if (!enabled) return;
      scrollTo(currentIndex - 1);
    });

    next.addEventListener("click", () => {
      if (!enabled) return;
      scrollTo(currentIndex + 1);
    });

    let ticking = false;
    track.addEventListener("scroll", () => {
      if (!enabled || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        currentIndex = getClosestIndex();
        updateDots();
        ticking = false;
      });
    });

    window.addEventListener("resize", syncMode);
  });
};

const initPageTransitions = () => {
  body.classList.add("is-loading");
  window.requestAnimationFrame(() => {
    body.classList.add("is-ready");
    window.setTimeout(() => body.classList.remove("is-loading", "is-ready"), 520);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    if (url.href === window.location.href) return;

    event.preventDefault();
    body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = url.href;
    }, 360);
  });
};

const initParallax = () => {
  const target = document.querySelector("[data-parallax]");
  if (!target || window.matchMedia("(max-width: 900px)").matches) return;

  const move = (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 9;
    target.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.04)`;
  };

  window.addEventListener("mousemove", move);
};

inlineLegacySpriteUses();
renderFooter();
decorateNavigation();
buildMenuOverlay();
markActiveNav();
decorateCrossPageLinks();
injectServiceIcons();
injectContactIcons();
prepareCarousels();
initReveal();
initFaq();
initCarousels();
initBurger();
initPageTransitions();
initParallax();

if (transitionOverlay) {
  transitionOverlay.addEventListener("transitionend", () => {
    if (!body.classList.contains("is-leaving")) {
      transitionOverlay.style.pointerEvents = "none";
    }
  });
}
