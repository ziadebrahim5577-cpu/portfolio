/**
 * Ziad Ebrahim Portfolio — Interactive Behavior
 * Features:
 *  - Dark / Light theme toggle (Dark mode default)
 *  - Mobile navigation drawer
 *  - Scroll-triggered fade-in animations
 *  - Active navigation link highlighting
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "ziad-portfolio-theme";
  const rootElement = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const navToggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  /* --------------------------------------------------------------------------
     Theme Management (Default: dark)
     -------------------------------------------------------------------------- */

  function getCurrentTheme() {
    return rootElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "light" ? "#f4ece0" : "#15120e");
    }

    if (themeToggleBtn) {
      const isLight = theme === "light";
      themeToggleBtn.setAttribute("aria-pressed", String(isLight));
      themeToggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      /* Ignore storage access errors in restricted environments */
    }
  }

  applyTheme(getCurrentTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Menu
     -------------------------------------------------------------------------- */

  function setMenuOpen(isOpen) {
    if (!navMenu || !navToggleBtn) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
    navToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (navToggleBtn && navMenu) {
    navToggleBtn.addEventListener("click", function () {
      const isCurrentlyOpen = navMenu.classList.contains("is-open");
      setMenuOpen(!isCurrentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations
     -------------------------------------------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach(function (el, index) {
      /* Subtle stagger for elements appearing together */
      const staggerDelay = (index % 4) * 60;
      el.style.transitionDelay = staggerDelay + "ms";
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* --------------------------------------------------------------------------
     Active Navigation Link Highlighting on Scroll
     -------------------------------------------------------------------------- */

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === "#" + activeId);
          });
        });
      },
      {
        rootMargin: "-38% 0px -52% 0px",
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
