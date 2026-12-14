/* =========================================================
   IPengGe — Portfolio interactions
   Vanilla JS, progressive enhancement, no dependencies.
   ========================================================= */

(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Theme ---------- */

  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    var isDark = root.dataset.theme === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "切换浅色模式" : "切换深色模式");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#121310" : "#f4f1e8");
    }
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  /* ---------- Mobile menu ---------- */

  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("primary-nav");

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!body.classList.contains("menu-open"));
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("click", function (event) {
    if (!body.classList.contains("menu-open")) return;
    if ((nav && nav.contains(event.target)) || (menuToggle && menuToggle.contains(event.target))) return;
    setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && body.classList.contains("menu-open")) {
      setMenu(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  /* ---------- Header state & active section ---------- */

  var header = document.getElementById("site-header");
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 16);

      var marker = y + window.innerHeight * 0.34;
      var current = "";
      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = "#" + section.id;
      });

      navLinks.forEach(function (link) {
        var active = link.getAttribute("href") === current;
        link.classList.toggle("active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  // A small cascade for items that share a group.
  ["hero", "skills-grid", "project-list"].forEach(function (groupClass) {
    var group = document.querySelector("." + groupClass);
    if (!group) return;
    group.querySelectorAll(".reveal").forEach(function (item, index) {
      item.style.setProperty("--delay", (index * 0.08).toFixed(2) + "s");
    });
  });

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* ---------- Copy email ---------- */

  var copyButton = document.getElementById("copy-email");

  function legacyCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    body.removeChild(textarea);
    return ok;
  }

  if (copyButton) {
    var copyLabel = copyButton.querySelector("span");
    var copyTimer;

    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";

      function done(ok) {
        if (copyLabel) copyLabel.textContent = ok ? "已复制" : "复制失败";
        copyButton.classList.toggle("copied", ok);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          if (copyLabel) copyLabel.textContent = "复制邮箱";
          copyButton.classList.remove("copied");
        }, 1800);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          done(true);
        }).catch(function () {
          done(legacyCopy(email));
        });
      } else {
        done(legacyCopy(email));
      }
    });
  }

  /* ---------- Footer year ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
