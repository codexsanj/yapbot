(function () {
  "use strict";

  var INVITE_HREF =
    "https://discord.com/oauth2/authorize?client_id=1500599477403390002";

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* All invite CTAs — update INVITE_HREF if the Discord OAuth URL changes */
  qsa("[data-invite]").forEach(function (el) {
    el.setAttribute("href", INVITE_HREF);
    if (!el.getAttribute("target") && INVITE_HREF.indexOf("http") === 0) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  /* Mobile navigation */
  var toggle = qs(".menu-toggle");
  var mobileNav = qs("#mobileNav");

  function setMenuOpen(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.classList.toggle("is-open", open);
    if (open) {
      mobileNav.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    } else {
      mobileNav.setAttribute("hidden", "");
      document.body.style.overflow = "";
    }
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  /* Scroll reveal */
  var revealEls = qsa("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          });
        },
        { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i * 0.06, 0.35) + "s";
        io.observe(el);
      });
    }
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Smooth in-page anchor scroll offset for sticky header */
  var header = qs(".site-header");
  var headerOffset = header ? header.offsetHeight : 0;

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href^="#"]');
    if (!a || a.getAttribute("href") === "#") return;
    var id = a.getAttribute("href").slice(1);
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 12;
    window.scrollTo({ top: top, behavior: "smooth" });
    setMenuOpen(false);
  });
})();
