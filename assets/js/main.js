/* =========================================================
   Revocare — interactions & animations
   ========================================================= */
(function () {
  "use strict";

  /* ---- Sticky header shrink ---- */
  const header = document.querySelector(".site-header");
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---- Mobile nav ---- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".menu");
  let backdrop = document.querySelector(".nav-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    document.body.appendChild(backdrop);
  }
  const closeMenu = () => {
    menu && menu.classList.remove("open");
    toggle && toggle.classList.remove("open");
    backdrop.classList.remove("show");
    document.body.style.overflow = "";
  };
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      backdrop.classList.toggle("show", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    backdrop.addEventListener("click", closeMenu);
    // mobile: tap a parent with dropdown toggles submenu
    menu.querySelectorAll("li").forEach((li) => {
      const sub = li.querySelector(".dropdown");
      const link = li.querySelector(":scope > a");
      if (sub && link) {
        link.addEventListener("click", (e) => {
          if (window.innerWidth <= 860) {
            e.preventDefault();
            li.classList.toggle("open-sub");
          }
        });
      }
    });
    menu.querySelectorAll(".dropdown a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );
  }
  window.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  /* ---- Scroll reveal ---- */
  const animated = document.querySelectorAll("[data-animate]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    animated.forEach((el) => io.observe(el));
  } else {
    animated.forEach((el) => el.classList.add("in"));
  }

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll("[data-count]");
  const runCount = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const prefix = el.getAttribute("data-prefix") || "";
    const dur = 1600;
    const start = performance.now();
    const isInt = target % 1 === 0;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + (isInt ? Math.round(val) : val.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            runCount(en.target);
            cio.unobserve(en.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(runCount);
  }

  /* ---- Hero progress bars ---- */
  const bars = document.querySelectorAll(".hero-bar > span");
  setTimeout(() => bars.forEach((b) => (b.style.width = b.dataset.val || "90%")), 400);

  /* ---- Bubbles ---- */
  const bubbleHost = document.querySelector(".bubbles");
  if (bubbleHost) {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      const size = 8 + Math.random() * 34;
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.animationDuration = 9 + Math.random() * 12 + "s";
      s.style.animationDelay = Math.random() * 8 + "s";
      bubbleHost.appendChild(s);
    }
  }

  /* ---- Scroll progress bar ---- */
  let prog = document.querySelector(".scroll-prog");
  if (!prog) {
    prog = document.createElement("div");
    prog.className = "scroll-prog";
    document.body.appendChild(prog);
  }
  const updateProg = () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    prog.style.width = scrolled + "%";
  };
  window.addEventListener("scroll", updateProg, { passive: true });
  updateProg();

  /* ---- Back to top ---- */
  let toTop = document.querySelector(".to-top");
  if (!toTop) {
    toTop = document.createElement("button");
    toTop.className = "to-top";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(toTop);
  }
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
  window.addEventListener(
    "scroll",
    () => toTop.classList.toggle("show", window.scrollY > 600),
    { passive: true }
  );

  /* ---- Revenue range slider ---- */
  const range = document.querySelector("#revRange");
  const rangeVal = document.querySelector("#revVal");
  if (range && rangeVal) {
    const fmt = (v) => {
      v = +v;
      if (v >= 1000) return "USD " + (v / 1000).toFixed(v % 1000 ? 1 : 0) + "M";
      return "USD " + v + "K";
    };
    const sync = () => (rangeVal.textContent = fmt(range.value));
    range.addEventListener("input", sync);
    sync();
  }

  /* ---- Quote form (front-end only) ---- */
  document.querySelectorAll("form[data-quote]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = form.querySelector(".form-success");
      if (ok) ok.classList.add("show");
      form.reset();
      const r = form.querySelector("#revRange");
      if (r) r.dispatchEvent(new Event("input"));
      if (ok) ok.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => ok && ok.classList.remove("show"), 6000);
    });
  });

  /* ---- Footer year ---- */
  const yr = document.querySelector("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
