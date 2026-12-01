(function () {
  "use strict";
  const WA = "918838489961";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  /* WhatsApp links carry a ready message */
  $$(".js-wa").forEach((a) => { if (a.dataset.msg) a.href = waLink(a.dataset.msg); });

  /* Image skeletons: hide once the image has loaded */
  $$(".skel img").forEach((img) => {
    const done = () => img.parentElement.classList.add("is-loaded");
    if (img.complete && img.naturalWidth) done(); else img.addEventListener("load", done, { once: true });
  });

  /* ---------- Mobile menu ---------- */
  const btn = $(".menu-btn"), menu = $("#mobileMenu");
  const setMenu = (open) => {
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Current section in nav ---------- */
  const navLinks = $$(".nav__links a, .mobile-menu a:not(.btn)");
  const sections = ["notebooks", "work", "products", "about", "faq"].map((id) => document.getElementById(id));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false"));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => s && spy.observe(s));
  }

  /* ---------- Scroll reveals: once, never replayed ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Tagline reveal: words light up one at a time ---------- */
  const motto = $("#motto");
  if (motto) {
    const words = [];
    $$(".line", motto).forEach((line) => {
      const gold = line.hasAttribute("data-gold");
      line.innerHTML = line.textContent.trim().split(/\s+/).map((w) => `<span class="word${gold ? " word--gold" : ""}">${w}</span>`).join(" ");
      words.push(...$$(".word", line));
    });

    if (reduced) {
      words.forEach((w) => w.classList.add("is-lit"));
    } else {
      let ticking = false;
      const update = () => {
        ticking = false;
        const r = motto.getBoundingClientRect();
        const vh = window.innerHeight;
        // Progress runs from the text entering at 85% of the viewport to reaching 35%.
        const start = vh * 0.85, end = vh * 0.35;
        const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.5)));
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
      };
      const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }
  }

  /* ---------- Quote form: validate, then open WhatsApp ---------- */
  const form = $("#quoteForm");
  if (form) {
    const rules = {
      name: { el: $("#fName"), err: $("#eName"), ok: (v) => v.trim().length >= 2 },
      school: { el: $("#fSchool"), err: $("#eSchool"), ok: (v) => v.trim().length >= 2 },
      phone: { el: $("#fPhone"), err: $("#ePhone"), ok: (v) => /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s()]/g, "")) },
    };
    const check = (r) => {
      const valid = r.ok(r.el.value);
      r.el.setAttribute("aria-invalid", !valid);
      r.err.hidden = valid;
      return valid;
    };
    Object.values(rules).forEach((r) => r.el.addEventListener("blur", () => { if (r.el.value) check(r); }));
    Object.values(rules).forEach((r) => r.el.addEventListener("input", () => { if (r.el.getAttribute("aria-invalid") === "true") check(r); }));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = Object.values(rules).map(check);
      const firstBad = Object.values(rules).find((r, i) => !results[i]);
      if (firstBad) { firstBad.el.focus(); return; }

      const items = $$('input[name="items"]:checked', form).map((i) => i.value).join(", ") || "Not selected";
      const details = form.details.value.trim();
      const msg = [
        "Hi Aara Classmate, I would like a quote.",
        `Name: ${rules.name.el.value.trim()}`,
        `School: ${rules.school.el.value.trim()}`,
        `Phone: ${rules.phone.el.value.trim()}`,
        `Interested in: ${items}`,
        details ? `Details: ${details}` : "",
      ].filter(Boolean).join("\n");
      window.open(waLink(msg), "_blank", "noopener");
      $("#formStatus").hidden = false;
    });
  }

  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
})();
