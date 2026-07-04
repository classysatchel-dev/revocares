"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Enhancements() {
  const pathname = usePathname();
  const progRef = useRef(null);
  const topRef = useRef(null);

  // global scroll listeners (mount once)
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 20);
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      if (progRef.current) progRef.current.style.width = pct + "%";
      if (topRef.current) topRef.current.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // per-page: reveal, counters, hero bars, bubbles
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // scroll reveal
    const animated = Array.from(document.querySelectorAll("[data-animate]"));
    let io;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        }),
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      animated.forEach((el) => io.observe(el));
    } else {
      animated.forEach((el) => el.classList.add("in"));
    }

    // counters
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    const runCount = (el) => {
      const target = parseFloat(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      const dur = 1600, start = performance.now(), isInt = target % 1 === 0;
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const val = target * (1 - Math.pow(1 - p, 3));
        el.textContent = (isInt ? Math.round(val) : val.toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    let cio;
    if (!reduce && "IntersectionObserver" in window) {
      cio = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
        }),
        { threshold: 0.6 }
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach((el) => (el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "")));
    }

    // hero progress bars
    const bars = Array.from(document.querySelectorAll(".hero-bar > span"));
    const barTimer = setTimeout(() => bars.forEach((b) => (b.style.width = b.dataset.val || "90%")), 400);

    // bubbles
    const bubbleHosts = Array.from(document.querySelectorAll(".bubbles"));
    bubbleHosts.forEach((host) => {
      if (host.dataset.filled) return;
      host.dataset.filled = "1";
      for (let i = 0; i < 14; i++) {
        const s = document.createElement("span");
        const size = 8 + Math.random() * 34;
        s.style.width = s.style.height = size + "px";
        s.style.left = Math.random() * 100 + "%";
        s.style.animationDuration = 9 + Math.random() * 12 + "s";
        s.style.animationDelay = Math.random() * 8 + "s";
        host.appendChild(s);
      }
    });

    return () => {
      io && io.disconnect();
      cio && cio.disconnect();
      clearTimeout(barTimer);
    };
  }, [pathname]);

  return (
    <>
      <div ref={progRef} className="scroll-prog" />
      <button ref={topRef} className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  );
}
