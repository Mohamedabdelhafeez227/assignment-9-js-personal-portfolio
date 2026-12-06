document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const navbar = document.getElementById("navbar");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const themeToggle = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuBtn");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  // عناصر قايمة تخصيص المظهر
  const settingsDrawer = document.getElementById("settingsDrawer");
  const settingsTrigger = document.getElementById("settingsTrigger");
  const drawerClose = document.getElementById("drawerClose");
  const fontCards = document.querySelectorAll(".font-card");
  const colorDots = document.querySelectorAll(".color-dot");
  const resetSettingsBtn = document.getElementById("resetSettings");

  // عناصر فلترة معرض المشاريع
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  // عناصر سلايدر التوصيات
  const testimonialsTrack = document.getElementById("testimonialsTrack");
  const testimonialPrev = document.getElementById("testimonialPrev");
  const testimonialNext = document.getElementById("testimonialNext");
  const testimonialDotsWrap = document.getElementById("testimonialDots");

  // عناصر القوايم المنسدلة وفورم التواصل
  const customSelects = document.querySelectorAll(".custom-select");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  /* ================= 1. الوضع الليلي والنهاري (إضافة/إزالة class="dark" من html) ================= */
  const applyTheme = (theme) => {
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("portfolio-theme", theme);
  };

  applyTheme(localStorage.getItem("portfolio-theme") || "dark");

  themeToggle.addEventListener("click", () => {
    const isDark = html.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  });

  /* ================= 2. ثبات الناف بار + تتبع السكشن النشط + إظهار زرار الصاروخ ================= */
  const handleScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 25);

    // إظهار أو إخفاء زرار الصاروخ
    scrollTopBtn.classList.toggle("visible", scrollY > 260);

    // تحديث الرابط النشط في الناف بار
    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.dataset.nav || section.getAttribute("id");
      }
    });

    if (window.innerHeight + scrollY >= document.body.offsetHeight - 10) {
      const lastSection = sections[sections.length - 1];
      currentId = lastSection.dataset.nav || lastSection.getAttribute("id");
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ================= 3. زرار الصاروخ للرجوع لأول الصفحة ================= */
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  /* ================= 4. قائمة الموبايل ================= */
  menuBtn.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
    });
  });

  /* ================= 5. قايمة تخصيص المظهر ================= */
  const toggleDrawer = (forceState) => {
    if (typeof forceState === "boolean") {
      settingsDrawer.classList.toggle("open", forceState);
    } else {
      settingsDrawer.classList.toggle("open");
    }
  };

  settingsTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDrawer();
  });

  drawerClose.addEventListener("click", () => toggleDrawer(false));

  document.addEventListener("click", (e) => {
    if (!settingsDrawer.contains(e.target)) {
      toggleDrawer(false);
    }
  });

  const applyFont = (fontName) => {
    html.style.setProperty("--font-main", `"${fontName}", sans-serif`);
    fontCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.font === fontName);
    });
    localStorage.setItem("portfolio-font", fontName);
  };

  applyFont(localStorage.getItem("portfolio-font") || "Tajawal");

  fontCards.forEach((card) => {
    card.addEventListener("click", () => {
      applyFont(card.dataset.font);
    });
  });

  const applyAccent = (accent) => {
    if (accent === "purple") {
      html.removeAttribute("data-accent-theme");
    } else {
      html.setAttribute("data-accent-theme", accent);
    }
    colorDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.accent === accent);
    });
    localStorage.setItem("portfolio-accent", accent);
  };

  applyAccent(localStorage.getItem("portfolio-accent") || "purple");

  colorDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      applyAccent(dot.dataset.accent);
    });
  });

  resetSettingsBtn.addEventListener("click", () => {
    applyTheme("dark");
    applyFont("Tajawal");
    applyAccent("purple");
  });

  /* ================= 6. فلترة معرض المشاريع ================= */
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const matches =
          selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.classList.toggle("hidden", !matches);
      });

      handleScroll();
    });
  });

  /* ================= 7. سلايدر التوصيات (كارت واحد في كل تكة) ================= */
  if (testimonialsTrack && testimonialPrev && testimonialNext && testimonialDotsWrap) {
    const cards = testimonialsTrack.querySelectorAll(".testimonial-card");
    let currentIndex = 0;

    const getVisibleCount = () => {
      if (window.innerWidth <= 680) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    const buildDots = () => {
      const totalSteps = getMaxIndex() + 1;
      testimonialDotsWrap.innerHTML = "";
      for (let i = 0; i < totalSteps; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot" + (i === currentIndex ? " active" : "");
        dot.setAttribute("aria-label", `الانتقال للشريحة ${i + 1}`);
        dot.addEventListener("click", () => {
          currentIndex = i;
          updateSlider();
        });
        testimonialDotsWrap.appendChild(dot);
      }
    };

    const updateSlider = () => {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const trackStyle = window.getComputedStyle(testimonialsTrack);
      const gap = parseFloat(trackStyle.gap) || 24;
      const step = cardWidth + gap;

      testimonialsTrack.style.transform = `translateX(${currentIndex * step}px)`;

      const dots = testimonialDotsWrap.querySelectorAll(".slider-dot");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    };

    testimonialNext.addEventListener("click", () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateSlider();
    });

    testimonialPrev.addEventListener("click", () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
      updateSlider();
    });

    let lastVisibleCount = getVisibleCount();
    buildDots();
    updateSlider();

    window.addEventListener("resize", () => {
      const newVisibleCount = getVisibleCount();
      if (newVisibleCount !== lastVisibleCount) {
        lastVisibleCount = newVisibleCount;
        currentIndex = Math.min(currentIndex, getMaxIndex());
        buildDots();
      }
      updateSlider();
    });
  }

  /* ================= 8. القوايم المنسدلة المخصصة (نوع المشروع والميزانية) ================= */
  const closeAllSelects = (exceptSelect = null) => {
    customSelects.forEach((select) => {
      if (select !== exceptSelect) {
        select.classList.remove("open");
        const trigger = select.querySelector(".select-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  };

  customSelects.forEach((select) => {
    const trigger = select.querySelector(".select-trigger");
    const valueEl = select.querySelector(".select-value");
    const hiddenInput = select.querySelector("input[type='hidden']");
    const options = select.querySelectorAll(".select-option");

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !select.classList.contains("open");
      closeAllSelects(select);
      select.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    options.forEach((option) => {
      option.addEventListener("click", (e) => {
        e.stopPropagation();
        const val = option.dataset.value;
        hiddenInput.value = val;
        valueEl.textContent = val;
        valueEl.classList.remove("is-placeholder");

        options.forEach((opt) => opt.classList.remove("selected"));
        option.classList.add("selected");

        select.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.addEventListener("click", () => closeAllSelects());

  /* ================= 9. إرسال فورم التواصل ================= */
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const projectDetails = document.getElementById("projectDetails").value.trim();

      if (!fullName || !email || !projectDetails) {
        formStatus.classList.add("error");
        formStatus.textContent = "من فضلك املأ الاسم والبريد الإلكتروني وتفاصيل المشروع.";
        return;
      }

      formStatus.classList.remove("error");
      formStatus.textContent = "تم إرسال رسالتك بنجاح! هرد عليك في أقرب وقت.";

      contactForm.reset();

      customSelects.forEach((select) => {
        const valueEl = select.querySelector(".select-value");
        const hiddenInput = select.querySelector("input[type='hidden']");
        const options = select.querySelectorAll(".select-option");
        hiddenInput.value = "";
        valueEl.textContent =
          select.dataset.select === "projectType"
            ? "اختر نوع المشروع"
            : "اختر الميزانية";
        valueEl.classList.add("is-placeholder");
        options.forEach((opt) => opt.classList.remove("selected"));
      });
    });
  }
});