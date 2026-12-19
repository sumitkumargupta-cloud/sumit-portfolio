/* ==========================================================
   Sumit Kumar Gupta - Portfolio
   1. Theme  2. Mobile menu  3. Active nav  4. Reveal
   5. Back to top  6. Contact form
   ========================================================== */

/* ---------- 1. Theme (runs immediately, before first paint) ---------- */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  root.classList.add("js");
})();

document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;

  /* Theme toggle */
  var themeBtn = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  syncThemeLabel();
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    syncThemeLabel();
  });

  /* ---------- 2. Mobile menu ---------- */
  var menuBtn = document.getElementById("menu-toggle");
  var links = document.getElementById("nav-links");
  function setMenu(open) {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- 3. Active nav indicator ---------- */
  var navAnchors = links.querySelectorAll("a");
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    /* ---------- 4. Scroll reveal ---------- */
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 5. Back to top ---------- */
  var toTop = document.getElementById("to-top");
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 6. Contact form ---------- */
  /* No backend yet: a valid form opens the visitor's email app with the message filled in.
     Replace CONTACT_EMAIL with your real address (or connect a form service later). */
  var CONTACT_EMAIL = "sumitgupta884823@gmail.com";
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Enter your name (at least 2 characters)."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, like name@example.com."; },
    subject: function (v) { return v.trim().length >= 3 ? "" : "Enter a subject (at least 3 characters)."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "Write a message of at least 10 characters."; }
  };

  function check(field) {
    var msg = rules[field.name](field.value);
    var err = document.getElementById(field.name + "-err");
    err.textContent = msg;
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) field.setAttribute("aria-describedby", err.id); else field.removeAttribute("aria-describedby");
    return !msg;
  }

  Object.keys(rules).forEach(function (n) {
    var f = form.elements[n];
    f.addEventListener("blur", function () { check(f); });
    f.addEventListener("input", function () { if (f.getAttribute("aria-invalid") === "true") check(f); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    var firstBad = null;
    Object.keys(rules).forEach(function (n) {
      var f = form.elements[n];
      if (!check(f) && !firstBad) firstBad = f;
    });
    if (firstBad) { firstBad.focus(); return; }

    var body = "From: " + form.elements.name.value.trim() + " (" + form.elements.email.value.trim() + ")\n\n" + form.elements.message.value.trim();
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(form.elements.subject.value.trim()) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open with the message ready to send.";
    form.reset();
  });
});
