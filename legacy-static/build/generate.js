/* Static site generator for the Revocare clone.
   Run:  node build/generate.js
   Outputs .html files to the project root. */

const fs = require("fs");
const path = require("path");
const { ICONS, SERVICES, SPECIALTIES, TESTIMONIALS, SITE } = require("./data");

const ROOT = path.join(__dirname, "..");
const write = (file, html) => {
  fs.writeFileSync(path.join(ROOT, file), html.trim() + "\n", "utf8");
  console.log("✓ " + file);
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------------- Shared SVGs ---------------- */
const waveSVG = `<div class="waves"><svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,40 L1440,80 L0,80 Z"/></svg></div>`;
const arrowSVG = `<svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const tick = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 6"/></svg>`;
const logoMark = `<span class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0M12 3v6M9 6l3-3 3 3"/></svg></span>`;
const social = {
  linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.56-2.3 3.18V21H9z"/></svg>`,
  facebook: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3l.5-3.5H14V3.8c0-1 .3-1.7 1.8-1.7H17V-.0h-2.6C11.7-.0 11 1.6 11 3.6V5.5H8V9h3v12h3z" transform="translate(0 0.6)"/></svg>`,
  instagram: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
};

/* ---------------- Nav menus ---------------- */
const companyLinks = [
  ["leadership-team.html", "Leadership Team"],
  ["join-our-team.html", "Join Our Team"],
  ["our-passion.html", "Our Passion"],
  ["client-testimonials.html", "Client Testimonials"],
];
const policyLinks = [
  ["code-of-conduct.html", "Code of Conduct"],
  ["data-privacy-hipaa-compliance.html", "Data Privacy & HIPAA Compliance"],
];
const serviceLinks = SERVICES.map((s) => [s.slug + ".html", s.nav]);
const specialtyLinks = SPECIALTIES.map((s) => [s[0] + ".html", s[1]]);

/* ---------------- Header ---------------- */
function header(active) {
  const dd = (links, wide) =>
    `<ul class="dropdown${wide ? " dropdown--wide" : ""}">${links
      .map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`)
      .join("")}</ul>`;
  const is = (k) => (active === k ? " active" : "");
  return `
<header class="site-header">
  <nav class="nav">
    <a class="brand" href="index.html" aria-label="Revocare — Medical Billing Solutions"><img class="brand-logo" src="assets/images/logo.png" alt="Revocare" width="196" height="48"></a>
    <ul class="menu">
      <li class="${is("home").trim()}"><a href="index.html">Home</a></li>
      <li class="${is("company").trim()}"><a href="leadership-team.html">Company <i class="caret"></i></a>${dd(companyLinks)}</li>
      <li class="${is("services").trim()}"><a href="services.html">Services <i class="caret"></i></a>${dd(serviceLinks)}</li>
      <li class="${is("specialties").trim()}"><a href="specialties.html">Specialties <i class="caret"></i></a>${dd(specialtyLinks, true)}</li>
      <li class="${is("policies").trim()}"><a href="code-of-conduct.html">Policies <i class="caret"></i></a>${dd(policyLinks)}</li>
      <li class="nav-cta-mobile"><a href="book-appointment.html">Book an Appointment</a></li>
    </ul>
    <div class="nav-cta">
      <a class="btn" href="book-appointment.html">Book an Appointment ${arrowSVG}</a>
      <button class="nav-toggle" aria-label="Menu"><span></span><span></span><span></span></button>
    </div>
  </nav>
</header>`;
}

/* ---------------- Footer ---------------- */
function footer() {
  const half = Math.ceil(specialtyLinks.length / 2);
  const col = (arr) => arr.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join("");
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="fcol" data-animate>
        <a class="brand brand--footer" href="index.html" aria-label="Revocare"><img class="brand-logo" src="assets/images/logo.png" alt="Revocare" width="196" height="48"></a>
        <p>${esc(SITE.tagline)}</p>
        <div class="fsocial">
          <a href="#" aria-label="LinkedIn">${social.linkedin}</a>
          <a href="#" aria-label="Facebook">${social.facebook}</a>
          <a href="#" aria-label="Instagram">${social.instagram}</a>
        </div>
      </div>
      <div class="fcol" data-animate data-delay="1">
        <h5>Specialties</h5>
        <ul class="foot-2cols">${col(specialtyLinks.slice(0, half))}${col(specialtyLinks.slice(half))}</ul>
      </div>
      <div class="fcol" data-animate data-delay="2">
        <h5>Useful Links</h5>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="leadership-team.html">Company</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="specialties.html">Specialties</a></li>
          <li><a href="code-of-conduct.html">Policies</a></li>
          <li><a href="book-appointment.html">Contact Us</a></li>
        </ul>
      </div>
      <div class="fcol" data-animate data-delay="3">
        <h5>Contact</h5>
        <ul class="fcontact">
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.4-1.4a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        </ul>
        <h5 style="margin-top:22px">Get Started</h5>
        <a class="btn btn--outline" href="book-appointment.html" style="color:#cfe4f3;border-color:rgba(255,255,255,.4)">Book an Appointment ${arrowSVG}</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span id="year">2026</span> Revocare. All rights reserved.</span>
      <span><a href="code-of-conduct.html">Code of Conduct</a> &nbsp;·&nbsp; <a href="data-privacy-hipaa-compliance.html">Data Privacy &amp; HIPAA</a></span>
    </div>
  </div>
</footer>`;
}

/* ---------------- Page shell ---------------- */
function shell({ title, desc, active, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | Revocare</title>
<meta name="description" content="${esc(desc || SITE.tagline)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
<link rel="icon" type="image/png" href="assets/images/favi.png">
<link rel="apple-touch-icon" href="assets/images/favi.png">
</head>
<body>
<div class="topbar">
  <div class="container">
    <div class="tb-extra">Trusted by 100+ verified practices · 95%+ clean-claim ratio</div>
    <div class="tb-contact">
      <a href="${SITE.phoneHref}">📞 ${SITE.phone}</a>
      <a class="tb-extra" href="mailto:${SITE.email}">✉ ${SITE.email}</a>
      <span class="tb-social">
        <a href="#" aria-label="LinkedIn">${social.linkedin}</a>
        <a href="#" aria-label="Facebook">${social.facebook}</a>
        <a href="#" aria-label="Instagram">${social.instagram}</a>
      </span>
    </div>
  </div>
</div>
${header(active)}
<main>
${body}
</main>
${footer()}
<script src="assets/js/main.js"></script>
</body>
</html>`;
}

/* ---------------- Reusable blocks ---------------- */
function pageHero(title, sub, crumbs) {
  const cr = crumbs
    ? `<div class="crumbs"><a href="index.html">Home</a> / ${crumbs}</div>`
    : "";
  return `<section class="page-hero">
  <div class="bubbles"></div>
  <div class="container">${cr}
    <h1 data-animate>${title}</h1>
    ${sub ? `<p data-animate data-delay="1">${sub}</p>` : ""}
  </div>
  ${waveSVG}
</section>`;
}

function quoteForm(id) {
  return `<form class="quote-form" data-quote>
  <div class="form-success">✅ Thank you! Your request has been received. Our team will reach out shortly with your estimate.</div>
  <div class="field">
    <label>Estimate Your Practice Revenue — Annual Collection</label>
    <div class="range-wrap">
      <input type="range" id="revRange" min="50" max="5000" step="50" value="50">
      <span class="range-val" id="revVal">USD 50K</span>
    </div>
  </div>
  <div class="form-row">
    <div class="field"><label>Name <span class="req">*</span></label><input type="text" required placeholder="Your full name"></div>
    <div class="field"><label>Phone Number</label><input type="tel" placeholder="(555) 000-0000"></div>
  </div>
  <div class="form-row">
    <div class="field"><label>Email <span class="req">*</span></label><input type="email" required placeholder="you@practice.com"></div>
    <div class="field"><label>Practice Name</label><input type="text" placeholder="Your practice"></div>
  </div>
  <label class="consent"><input type="checkbox" required> By providing your phone number and clicking submit, you agree to receive text messages from Revocare. Message frequency may vary. Message and data rates may apply. Reply STOP to opt-out at any time. Reply HELP for more information. View our <a href="data-privacy-hipaa-compliance.html">Privacy Policy</a> and <a href="code-of-conduct.html">Code of Conduct</a>.</label>
  <button type="submit" class="btn" style="width:100%;justify-content:center">Get a Quote ${arrowSVG}</button>
  <p class="form-note">This is a front-end demo form — submissions are not sent anywhere yet.</p>
</form>`;
}

function serviceCard(s, delay) {
  return `<a class="card" href="${s.slug}.html" data-animate data-delay="${delay}">
  <span class="ic-wrap">${ICONS[s.icon]}</span>
  <h3>${s.nav.replace(" (RCM)", "")}</h3>
  <p>${esc(s.excerpt)}</p>
  <span class="more">Read More ${arrowSVG}</span>
</a>`;
}

function listBlock(section) {
  const items = section.list
    .map(
      (it) => `<li><span class="tick">${tick}</span><span><b>${esc(it[0])}</b> — ${esc(it[1])}</span></li>`
    )
    .join("");
  return `${section.h ? `<h3>${esc(section.h)}</h3>` : ""}${section.lead ? `<p>${esc(section.lead)}</p>` : ""}<ul class="bullets">${items}</ul>`;
}

function serviceSidebar(activeSlug) {
  const links = SERVICES.map(
    (s) =>
      `<a href="${s.slug}.html" class="${s.slug === activeSlug ? "active" : ""}">${s.nav.replace(" (RCM)", "")} ${arrowSVG}</a>`
  ).join("");
  return `<aside class="sidebar">
  <div class="sb-card"><h4>Our Services</h4><div class="sb-links">${links}</div></div>
  <div class="sb-card sb-cta">
    <h4>Ready to get started?</h4>
    <p>Talk to our team about a tailored solution for your practice.</p>
    <a class="btn" href="book-appointment.html" style="width:100%;justify-content:center">Book an Appointment ${arrowSVG}</a>
  </div>
</aside>`;
}

/* ---------------- HOME ---------------- */
function buildHome() {
  const body = `
<section class="hero">
  <div class="bubbles"></div>
  <div class="container">
    <div class="hero-copy">
      <span class="hero-eyebrow" data-animate><span class="dot"></span> Revenue Cycle Management &amp; Medical Billing</span>
      <h1 data-animate data-delay="1">Streamline Your <span class="grad">Medical Billing</span> &amp; Maximize Revenue</h1>
      <p class="lead" data-animate data-delay="2">Revocare effortlessly manages your medical billing with our experienced team and state-of-the-art technology. Streamline your processes and increase revenue with our customizable solutions.</p>
      <p class="tagline" data-animate data-delay="3">Efficient and reliable billing; timely and seamless payments.</p>
      <div class="hero-actions" data-animate data-delay="4">
        <a class="btn" href="book-appointment.html">Book an Appointment ${arrowSVG}</a>
        <a class="btn btn--ghost" href="services.html">Explore Services</a>
      </div>
      <div class="hero-stats" data-animate data-delay="5">
        <div><div class="num"><span data-count="100" data-suffix="+">0</span></div><div class="lbl">Verified Practices</div></div>
        <div><div class="num"><span data-count="95" data-suffix="%+">0</span></div><div class="lbl">Clean-Claim Ratio</div></div>
        <div><div class="num"><span data-count="20" data-suffix="+">0</span></div><div class="lbl">Specialties Served</div></div>
      </div>
    </div>
    <div class="hero-visual" data-animate="right" data-delay="2">
      <div class="hero-card">
        <h4>${ICONS.chart.replace('stroke="currentColor"','stroke="#34d6e2"')} Practice Performance</h4>
        <div class="row"><span>Clean-Claim Ratio</span><span>95%</span></div>
        <div class="hero-bar"><span data-val="95%"></span></div>
        <div class="row"><span>Collections Recovered</span><span>88%</span></div>
        <div class="hero-bar"><span data-val="88%"></span></div>
        <div class="row"><span>Denials Reduced</span><span>72%</span></div>
        <div class="hero-bar"><span data-val="72%"></span></div>
      </div>
      <div class="float-badge fb1"><span class="ic">${ICONS.shield.replace('stroke="currentColor"','stroke="#fff"')}</span> HIPAA Compliant</div>
      <div class="float-badge fb2"><span class="ic">${ICONS.cycle.replace('stroke="currentColor"','stroke="#fff"')}</span> Faster Payments</div>
    </div>
  </div>
  ${waveSVG}
</section>

<section class="sec">
  <div class="container">
    <div class="split">
      <div class="media" data-animate="left">
        <div class="media-frame"><div class="ph">${ICONS.pulse.replace('stroke="currentColor"','stroke="rgba(255,255,255,.6)"')}<div>Add team / office image here</div></div></div>
      </div>
      <div data-animate="right">
        <span class="lead-tag">Why Revocare?</span>
        <h2>Skilled experts dedicated to your financial success</h2>
        <p>Revocare is composed of skilled and proficient medical billing experts who are dedicated to delivering exceptional service to our customers. Our goal is to assist your company in achieving maximum financial success through improved revenue collection and reduced claim rejections.</p>
        <p>We employ state-of-the-art tools and streamlined methods to provide unparalleled service to our clients in the realm of billing.</p>
        <ul class="feature-list">
          <li><span class="tick">${tick}</span><div><b>Maximum financial success</b><span>Improved revenue collection and fewer rejections.</span></div></li>
          <li><span class="tick">${tick}</span><div><b>State-of-the-art technology</b><span>Streamlined methods and advanced tooling.</span></div></li>
          <li><span class="tick">${tick}</span><div><b>Dedicated support</b><span>A responsive team that feels like an extension of yours.</span></div></li>
        </ul>
        <a class="btn btn--outline" href="our-passion.html" style="margin-top:26px">Our Passion ${arrowSVG}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--soft">
  <div class="container">
    <div class="sec-head" data-animate>
      <span class="kicker">What We Do</span>
      <h2>Our Services</h2>
      <p>End-to-end revenue cycle solutions tailored to your practice — from credentialing to collections.</p>
    </div>
    <div class="grid grid-3">
      ${SERVICES.map((s, i) => serviceCard(s, (i % 3) + 1)).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--navy">
  <div class="container">
    <div class="sec-head" data-animate>
      <span class="kicker">Proven Results</span>
      <h2>Built for performance &amp; trust</h2>
    </div>
    <div class="stats-band">
      <div class="stat" data-animate data-delay="1"><div class="num"><span data-count="100" data-suffix="+">0</span></div><div class="lbl">Verified Practices</div></div>
      <div class="stat" data-animate data-delay="2"><div class="num"><span data-count="95" data-suffix="%+">0</span></div><div class="lbl">Clean-Claim Ratio</div></div>
      <div class="stat" data-animate data-delay="3"><div class="num"><span data-count="50" data-suffix="+">0</span></div><div class="lbl">Years of Executive Experience</div></div>
      <div class="stat" data-animate data-delay="4"><div class="num"><span data-count="20" data-suffix="+">0</span></div><div class="lbl">Specialties Served</div></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="container">
    <div class="split">
      <div data-animate="left">
        <span class="lead-tag">Estimate Your Practice Revenue</span>
        <h2>Get a Quote</h2>
        <p>See how much more your practice could collect. Tell us a little about your practice and our team will prepare a tailored revenue estimate.</p>
        <ul class="feature-list">
          <li><span class="tick">${tick}</span><div><b>No obligation</b><span>A free, customized assessment.</span></div></li>
          <li><span class="tick">${tick}</span><div><b>Fast response</b><span>A dedicated rep reaches out quickly.</span></div></li>
          <li><span class="tick">${tick}</span><div><b>HIPAA-compliant</b><span>Your information stays protected.</span></div></li>
        </ul>
      </div>
      <div class="media" data-animate="right">
        <div class="form-wrap">${quoteForm()}</div>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--soft">
  <div class="container">
    <div class="sec-head" data-animate>
      <span class="kicker">Testimonials</span>
      <h2>Trusted by 100+ Verified Practices</h2>
    </div>
    <div class="grid grid-2">
      ${TESTIMONIALS.map(
        (t, i) => `<div class="tcard" data-animate data-delay="${i + 1}">
        <div class="stars">★★★★★</div>
        <div class="quote">“</div>
        <p>${esc(t.quote)}</p>
        <div class="who"><span class="avatar">${t.initials}</span><div><b>${esc(t.name)}</b><span>${esc(t.role)}</span></div></div>
      </div>`
      ).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="container">
    <div class="split">
      <div class="media" data-animate="left">
        <div class="media-frame"><div class="ph">${ICONS.user.replace('stroke="currentColor"','stroke="rgba(255,255,255,.6)"')}<div>Add leadership photo here</div></div></div>
      </div>
      <div data-animate="right">
        <span class="lead-tag">Meet</span>
        <h2>Hasan R. Ahmed</h2>
        <p style="font-family:var(--font-head);color:var(--blue-500);font-weight:600;margin-top:-6px">Co-founder &amp; CEO</p>
        <p>Revocare's management possesses over 50 years of executive experience from Fortune 20 companies including Meta, Microsoft, Verizon, and IBM — bringing world-class operational discipline to healthcare revenue cycle management.</p>
        <a class="btn btn--outline" href="leadership-team.html" style="margin-top:14px">Meet the Team ${arrowSVG}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--navy">
  <div class="container">
    <div class="sec-head" data-animate>
      <span class="kicker">Specialty Medical Billing</span>
      <h2>Tailored billing for your specialty</h2>
      <p>Our tailored medical billing services boost reimbursements through specialty-focused billing teams adept at ICD-10 coding rules and protocols unique to your medical niche. And we customize your EHR to match your specialty's workflows.</p>
    </div>
    <div class="marquee" data-animate>
      <div class="marquee-track">
        ${SPECIALTIES.concat(SPECIALTIES).map((s) => `<a class="chip" href="${s[0]}.html">${esc(s[1])}</a>`).join("")}
      </div>
    </div>
    <div style="text-align:center;margin-top:40px" data-animate><a class="btn" href="specialties.html">View All Specialties ${arrowSVG}</a></div>
  </div>
</section>

<section class="sec">
  <div class="container">
    <div class="cta-band" data-animate="zoom">
      <h2>Ready to maximize your revenue?</h2>
      <p>Partner with Revocare and focus on what matters most — providing quality patient care while we handle the billing.</p>
      <a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff">Book an Appointment ${arrowSVG}</a>
    </div>
  </div>
</section>`;
  write("index.html", shell({ title: "Medical Billing & Revenue Cycle Management", desc: SITE.tagline, active: "home", body }));
}

/* ---------------- SERVICE DETAIL ---------------- */
function buildServices() {
  // overview page
  const overview = `
${pageHero("Our Services", "End-to-end revenue cycle solutions tailored to your practice — from credentialing through collections and analytics.", "Services")}
<section class="sec">
  <div class="container">
    <div class="grid grid-3">
      ${SERVICES.map((s, i) => serviceCard(s, (i % 3) + 1)).join("\n      ")}
    </div>
  </div>
</section>
<section class="sec sec--soft">
  <div class="container"><div class="cta-band" data-animate="zoom">
    <h2>Not sure which service you need?</h2>
    <p>Tell us about your practice and we'll recommend the right mix of services for your goals.</p>
    <a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff">Talk to Our Team ${arrowSVG}</a>
  </div></div>
</section>`;
  write("services.html", shell({ title: "Services", active: "services", body: overview }));

  SERVICES.forEach((s) => {
    const sections = s.sections.map(listBlock).join("\n");
    const cta = s.cta
      ? `<div class="cta-band" data-animate="zoom" style="margin-top:34px"><p style="color:#fff;font-size:1.1rem;margin:0">${esc(s.cta)}</p><a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff;margin-top:20px">Get Started ${arrowSVG}</a></div>`
      : "";
    const body = `
${pageHero(s.title, esc(s.tagline), `<a href="services.html">Services</a> / ${esc(s.nav.replace(" (RCM)",""))}`)}
<section class="sec">
  <div class="container">
    <div class="content-grid">
      <div class="prose" data-animate>
        <div class="ic-wrap" style="width:70px;height:70px;border-radius:18px;background:var(--grad-accent);display:grid;place-items:center;margin-bottom:22px">${ICONS[s.icon].replace('stroke="currentColor"','stroke="#fff"')}</div>
        ${s.intro.map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
        ${sections}
        ${cta}
      </div>
      ${serviceSidebar(s.slug)}
    </div>
  </div>
</section>`;
    write(s.slug + ".html", shell({ title: s.title, desc: s.tagline, active: "services", body }));
  });
}

/* ---------------- SPECIALTIES ---------------- */
function buildSpecialties() {
  const grid = SPECIALTIES.map(
    (s, i) => `<a class="spec-pill" href="${s[0]}.html" data-animate data-delay="${(i % 4) + 1}"><span class="ic">${ICONS[s[2]]}</span>${esc(s[1])}</a>`
  ).join("\n      ");
  const overview = `
${pageHero("Specialties", "Our tailored medical billing services boost reimbursements through specialty-focused billing teams adept at ICD-10 coding rules and protocols unique to your medical niche. And we customize your EHR to match your specialty's workflows.", "Specialties")}
<section class="sec">
  <div class="container">
    <div class="spec-grid">
      ${grid}
    </div>
  </div>
</section>
<section class="sec sec--soft">
  <div class="container"><div class="cta-band" data-animate="zoom">
    <h2>Don't see your specialty?</h2>
    <p>We serve a wide range of medical and dental specialties. Reach out and we'll tailor a solution to your workflows.</p>
    <a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff">Contact Us ${arrowSVG}</a>
  </div></div>
</section>`;
  write("specialties.html", shell({ title: "Specialties", active: "specialties", body: overview }));

  SPECIALTIES.forEach(([slug, name, icon, blurb]) => {
    const others = SPECIALTIES.filter((x) => x[0] !== slug).slice(0, 8);
    const body = `
${pageHero(name + " Billing", `Specialty-focused medical billing and coding for ${esc(name)} practices.`, `<a href="specialties.html">Specialties</a> / ${esc(name)}`)}
<section class="sec">
  <div class="container">
    <div class="content-grid">
      <div class="prose" data-animate>
        <div class="ic-wrap" style="width:70px;height:70px;border-radius:18px;background:var(--grad-accent);display:grid;place-items:center;margin-bottom:22px">${ICONS[icon].replace('stroke="currentColor"','stroke="#fff"')}</div>
        <p>Revocare delivers specialty medical billing for <b>${esc(name)}</b> practices — handling ${esc(blurb)}. Our billing teams understand the ICD-10 coding rules and reimbursement protocols unique to your medical niche, and we customize your EHR to match your specialty's workflows.</p>
        <h3>Why ${esc(name)} practices choose Revocare</h3>
        <ul class="bullets">
          <li><span class="tick">${tick}</span><span><b>Specialty-focused coders</b> — certified professionals fluent in ${esc(name)} CPT, ICD-10-CM, and HCPCS coding.</span></li>
          <li><span class="tick">${tick}</span><span><b>Higher reimbursements</b> — accurate, clean claims that minimize denials and accelerate payment.</span></li>
          <li><span class="tick">${tick}</span><span><b>EHR customization</b> — workflows configured to the way your specialty actually works.</span></li>
          <li><span class="tick">${tick}</span><span><b>Full revenue cycle</b> — from eligibility and credentialing through denial management and analytics.</span></li>
          <li><span class="tick">${tick}</span><span><b>HIPAA compliance</b> — your patients' data is protected at every step.</span></li>
        </ul>
        <h3>Complete support for your ${esc(name)} practice</h3>
        <p>From patient registration and insurance verification to charge capture, coding, payment posting, and reporting, our team manages every stage of your revenue cycle so your providers can focus on patient care.</p>
        <div class="cta-band" data-animate="zoom" style="margin-top:30px">
          <h2>Boost your ${esc(name)} reimbursements</h2>
          <p>Get a tailored revenue estimate for your practice.</p>
          <a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff">Book an Appointment ${arrowSVG}</a>
        </div>
      </div>
      <aside class="sidebar">
        <div class="sb-card"><h4>Other Specialties</h4><div class="sb-links">
          ${others.map((o) => `<a href="${o[0]}.html">${esc(o[1])} ${arrowSVG}</a>`).join("\n          ")}
          <a href="specialties.html" style="color:var(--blue-500)">View all ${arrowSVG}</a>
        </div></div>
        <div class="sb-card sb-cta">
          <h4>Talk to an expert</h4>
          <p>Specialty billing tailored to ${esc(name)}.</p>
          <a class="btn" href="book-appointment.html" style="width:100%;justify-content:center">Get Started ${arrowSVG}</a>
        </div>
      </aside>
    </div>
  </div>
</section>`;
    write(slug + ".html", shell({ title: name + " Billing", desc: `Specialty medical billing for ${name} practices.`, active: "specialties", body }));
  });
}

/* ---------------- COMPANY PAGES ---------------- */
function buildCompany() {
  // Leadership
  const leadership = `
${pageHero("Leadership Team", "Seasoned executives bringing Fortune 20 operational discipline to healthcare revenue cycle management.", `<a href="leadership-team.html">Company</a> / Leadership Team`)}
<section class="sec">
  <div class="container">
    <div class="split">
      <div class="media" data-animate="left"><div class="media-frame"><div class="ph">${ICONS.user.replace('stroke="currentColor"','stroke="rgba(255,255,255,.6)"')}<div>Add CEO photo here</div></div></div></div>
      <div data-animate="right">
        <span class="lead-tag">Co-founder &amp; CEO</span>
        <h2>Hasan R. Ahmed</h2>
        <p>Hasan leads Revocare with a vision of empowering healthcare providers to focus on patient care while we handle the complexities of medical billing. Under his leadership, Revocare combines deep healthcare expertise with technology-driven processes.</p>
        <p>Revocare's management possesses over 50 years of combined executive experience from Fortune 20 companies including Meta, Microsoft, Verizon, and IBM — bringing world-class operational discipline and innovation to the healthcare revenue cycle.</p>
      </div>
    </div>
  </div>
</section>
<section class="sec sec--soft">
  <div class="container">
    <div class="sec-head" data-animate><span class="kicker">Our Pedigree</span><h2>Experience that delivers results</h2></div>
    <div class="grid grid-4">
      ${["Meta","Microsoft","Verizon","IBM"].map((c,i)=>`<div class="card" data-animate data-delay="${i+1}" style="text-align:center"><span class="ic-wrap" style="margin:0 auto 16px">${ICONS.spark}</span><h3 style="font-size:1.1rem">${c}</h3><p>Fortune 20 leadership experience.</p></div>`).join("\n      ")}
    </div>
  </div>
</section>`;
  write("leadership-team.html", shell({ title: "Leadership Team", active: "company", body: leadership }));

  // Join our team
  const join = `
${pageHero("Join Our Team", "Where Innovation Meets Excellence in Medical Billing", `<a href="leadership-team.html">Company</a> / Join Our Team`)}
<section class="sec">
  <div class="container">
    <div class="content-grid">
      <div class="prose" data-animate>
        <h2>Join Revocare — Where Innovation Meets Excellence in Medical Billing</h2>
        <p>Revocare is not just another medical billing company — we're a team focused on redefining healthcare revenue cycle management through innovation and problem-solving.</p>
        <h3>Who We're Looking For</h3>
        <p>We seek professionals who are:</p>
        <ul class="bullets">
          <li><span class="tick">${tick}</span><span>Experts in medical billing and revenue cycle management.</span></li>
          <li><span class="tick">${tick}</span><span>Passionate about delivering exceptional client experiences.</span></li>
          <li><span class="tick">${tick}</span><span>Fearless experimenters willing to learn from failures.</span></li>
          <li><span class="tick">${tick}</span><span>Problem-solvers seeking efficient solutions.</span></li>
        </ul>
        <h3>Our Culture</h3>
        <p>You'll work in a dynamic environment that values creativity, collaboration, and continuous learning — where employees can take ownership and drive meaningful change.</p>
        <h3>Apply Today</h3>
        <p>Send us your resume at <a href="mailto:${SITE.email}">${SITE.email}</a> and tell us how you'd help redefine medical billing.</p>
        <a class="btn" href="mailto:${SITE.email}" style="margin-top:8px">Email Your Resume ${arrowSVG}</a>
      </div>
      <aside class="sidebar">
        <div class="sb-card sb-cta"><h4>Get a Quote Now!</h4><p>Are you a practice instead? Estimate your revenue.</p><a class="btn" href="book-appointment.html" style="width:100%;justify-content:center">Book an Appointment ${arrowSVG}</a></div>
        <div class="sb-card"><h4>Contact</h4><div class="sb-links"><a href="${SITE.phoneHref}">${SITE.phone} ${arrowSVG}</a><a href="mailto:${SITE.email}">${SITE.email} ${arrowSVG}</a></div></div>
      </aside>
    </div>
  </div>
</section>`;
  write("join-our-team.html", shell({ title: "Join Our Team", active: "company", body: join }));

  // Our passion
  const passion = `
${pageHero("Our Passion", "Empowering healthcare providers to focus on what they do best — caring for patients.", `<a href="leadership-team.html">Company</a> / Our Passion`)}
<section class="sec">
  <div class="container">
    <div class="split">
      <div data-animate="left">
        <span class="lead-tag">Our Vision</span>
        <h2>A future focused on patient care</h2>
        <p>At Revocare, we envision a future where healthcare providers can focus solely on delivering exceptional patient care, without the burden of administrative complexities.</p>
        <p>Our mission centers on streamlining revenue cycle management for medical practices through advanced billing solutions and expert support. We are also developing artificial intelligence-based tools for the healthcare sector.</p>
        <p>Through innovation and dedication, and by being a trusted advisor to our customers, we aim to empower healthcare professionals to thrive in a financially sustainable environment, ensuring optimal outcomes for both providers and patients alike.</p>
        <p>We invite you to participate in advancing toward a more efficient, productive, and patient-centric healthcare industry.</p>
      </div>
      <div class="media" data-animate="right"><div class="media-frame"><div class="ph">${ICONS.heart.replace('stroke="currentColor"','stroke="rgba(255,255,255,.6)"')}<div>Add mission image here</div></div></div></div>
    </div>
  </div>
</section>
<section class="sec sec--soft">
  <div class="container">
    <div class="sec-head" data-animate><span class="kicker">Our Services</span><h2>How we deliver on our mission</h2></div>
    <div class="grid grid-3">${SERVICES.map((s,i)=>serviceCard(s,(i%3)+1)).join("\n      ")}</div>
  </div>
</section>`;
  write("our-passion.html", shell({ title: "Our Passion", active: "company", body: passion }));

  // Client testimonials
  const testi = `
${pageHero("Client Testimonials", "Hear from the practices who trust Revocare with their revenue cycle.", `<a href="leadership-team.html">Company</a> / Client Testimonials`)}
<section class="sec">
  <div class="container">
    <div class="grid grid-2">
      ${TESTIMONIALS.map((t,i)=>`<div class="tcard" data-animate data-delay="${i+1}"><div class="stars">★★★★★</div><div class="quote">“</div><p>${esc(t.quote)}</p><div class="who"><span class="avatar">${t.initials}</span><div><b>${esc(t.name)}</b><span>${esc(t.role)}</span></div></div></div>`).join("\n      ")}
    </div>
  </div>
</section>
<section class="sec sec--soft">
  <div class="container"><div class="cta-band" data-animate="zoom"><h2>Join 100+ verified practices</h2><p>Experience the Revocare difference for your own practice.</p><a class="btn btn--ghost" href="book-appointment.html" style="border-color:#fff">Get Started ${arrowSVG}</a></div></div>
</section>`;
  write("client-testimonials.html", shell({ title: "Client Testimonials", active: "company", body: testi }));
}

/* ---------------- POLICIES ---------------- */
function buildPolicies() {
  const conduct = `
${pageHero("Code of Conduct", "The values and behaviors that define how we work.", `<a href="code-of-conduct.html">Policies</a> / Code of Conduct`)}
<section class="sec">
  <div class="container"><div class="prose" data-animate style="max-width:880px;margin:0 auto">
    <p>Revocare's code of conduct is a set of guidelines that outlines specific behaviors that our employees are required to uphold, demonstrate and apply in their way of work. Our code of conduct is the bedrock that defines us, identifies what we value and how we conduct ourselves.</p>
    <h3>Revocare's code of conduct is based on the following pillars:</h3>
    <ul class="bullets">
      <li><span class="tick">${tick}</span><span>We act with integrity and respect towards others.</span></li>
      <li><span class="tick">${tick}</span><span>We uphold the highest standards of professionalism in our workplace.</span></li>
      <li><span class="tick">${tick}</span><span>We interface with customers and the external world with the objective of achieving customer delight.</span></li>
      <li><span class="tick">${tick}</span><span>We assign high priority to privacy and confidentiality of information and data.</span></li>
    </ul>
    <h3>Our code of conduct comprises the following conduct behaviors:</h3>
    <h3>1. Treat others with respect and humility</h3>
    <p>It is imperative that every employee extends professional and personal respect to fellow colleagues at all times and under all circumstances. This does not imply that you cannot professionally disagree with a colleague, or challenge a colleague or suggest an alternate solution. Rather in any of these situations, you are required to conduct yourself in an appropriate respectful manner and express your opinion professionally.</p>
    <p>Be humble and practice the art of listening to your fellow colleagues and taking feedback. Reflect on what others tell you, and when required act proactively on the feedback in a positive manner.</p>
    <h3>2. Dare to think out-of-the-box</h3>
    <p>Leading organizations and high-performance teams have a non-linear thought process. In other words, don't be afraid to explore new ideas and practice creativity. Challenge the status quo to further improve the organization — it's a continuous journey. Be self-aware and self-critical to further improve individually — this also is a lifelong journey.</p>
    <p>A critical behavioral attribute for the non-linear thought process to succeed is teamwork and inclusiveness. Leverage the exponential power of teamwork when excelling at something, finding solutions to a problem, or identifying areas of improvement. Solo flight will not take you far in Revocare, and always walking in the footsteps of others will prevent you from excelling.</p>
    <h3>3. Always maintain focus on the Purpose</h3>
    <p>It is imperative that you always remain cognizant of what Revocare is all about. We are committed to achieving customer delight by serving our customers in the best possible manner and becoming trusted advisors to them. You can only become a trusted advisor if you are sincere to the customer, competent at what you do, and proactive in your thought process and work.</p>
    <p>This can only be achieved if we uphold the highest standards of integrity and ethics in all our professional dealings, always acting in the best interest of the customer, and constantly striving for professional excellence.</p>
    <h3>4. Be the voice of truth &amp; integrity</h3>
    <p>Revocare takes inappropriate, unethical and/or unprofessional conduct very seriously and has zero tolerance for violation of ethics and integrity. Therefore, don't indulge in any wrongdoing, and if you see a colleague indulging in unprofessional or unethical conduct or behavior, immediately report it to <a href="mailto:whistleblower@revocares.com">whistleblower@revocares.com</a>.</p>
    <p>All reported incidents are thoroughly investigated. And confidentiality of the whistleblower is ensured and protected.</p>
    <h3>5. Ensuring adequate privacy and confidentiality</h3>
    <p>As an Revocare employee you will have access to sensitive company and customer information and data. It is your responsibility to ensure that there is no data breach or leak of customer or company sensitive information or data.</p>
    <p>As an employee working in a medical billing company, you play a crucial role in upholding HIPAA's information and data privacy requirements. Your obligations include strictly adhering to the law's privacy and security regulations, which entail safeguarding patient health information (PHI) at all times. This involves maintaining confidentiality, ensuring the secure transmission of PHI, and only accessing patient data on a "need-to-know" basis. You must also follow your organization's policies and procedures for PHI protection, undergo training on HIPAA compliance, and report any potential breaches or security incidents promptly.</p>
    <p>Refrain from sharing information and data with non-assignment-essential colleagues or people. If in doubt on what can be shared or with whom it can be shared, seek guidance from your manager.</p>
    <p>It is the responsibility of every employee to abide by this code of conduct. Any violation of the code of conduct will be acted upon appropriately. And it is the responsibility of management to lead by example and create an organizational culture that is fully aligned with the code of conduct and provides psychological safety.</p>
  </div></div>
</section>`;
  write("code-of-conduct.html", shell({ title: "Code of Conduct", active: "policies", body: conduct }));

  const privacy = `
${pageHero("Data Privacy & HIPAA Compliance", "Protecting patient information and ensuring full HIPAA compliance.", `<a href="code-of-conduct.html">Policies</a> / Data Privacy & HIPAA`)}
<section class="sec">
  <div class="container"><div class="prose" data-animate style="max-width:880px;margin:0 auto">
    <p>Revocare prioritizes protecting patient information and ensures full compliance with the Health Insurance Portability and Accountability Act (HIPAA). The organization maintains a comprehensive data privacy policy designed to safeguard confidential electronic Protected Health Information (ePHI).</p>
    <ul class="bullets">
      <li><span class="tick">${tick}</span><span><b>Employee Training</b> — All Revocare employees receive rigorous HIPAA training during onboarding, with continuous education on regulatory changes and security best practices.</span></li>
      <li><span class="tick">${tick}</span><span><b>Technical Safeguards</b> — We employ encryption technologies, enforce strict access controls limiting data to authorized personnel, and conduct regular security audits.</span></li>
      <li><span class="tick">${tick}</span><span><b>Disaster Recovery</b> — We implement robust contingency plans and business continuity protocols to maintain service provision and HIPAA compliance during emergencies.</span></li>
      <li><span class="tick">${tick}</span><span><b>Compliance Team</b> — A dedicated compliance team monitors adherence through regular audits, risk assessments, and internal reviews.</span></li>
    </ul>
    <h2>Mobile Messaging (SMS) Privacy Policy</h2>
    <p><b>Information Collection:</b> Phone numbers and message history are collected when users opt into SMS services.</p>
    <p><b>Usage:</b> Information is used exclusively for appointment reminders, updates, and requested communications.</p>
    <p><b>Third-Party Sharing:</b> Mobile Opt-in, SMS Consent, and phone numbers collected for SMS communication purposes will not be shared with any third party or affiliates for marketing purposes.</p>
    <h3>Types of Communications</h3>
    <ul class="bullets">
      <li><span class="tick">${tick}</span><span>Day-to-day business updates</span></li>
      <li><span class="tick">${tick}</span><span>Follow-up messages</span></li>
      <li><span class="tick">${tick}</span><span>Customer inquiries and support</span></li>
      <li><span class="tick">${tick}</span><span>Medical revenue cycle management updates</span></li>
    </ul>
    <p><b>Message Frequency:</b> Up to 2 SMS messages weekly, varying by communication type.</p>
    <p><b>Opt-In Methods:</b> Online form submission.</p>
    <p><b>Opt-Out Methods:</b> Reply "STOP" to any message or contact Revocare directly.</p>
    <p><b>Help:</b> Reply "HELP" or visit www.revocares.com.</p>
    <p><b>Standard Disclosures:</b> Message and data rates may apply; opt-out available anytime.</p>
  </div></div>
</section>`;
  write("data-privacy-hipaa-compliance.html", shell({ title: "Data Privacy & HIPAA Compliance", active: "policies", body: privacy }));
}

/* ---------------- BOOK APPOINTMENT ---------------- */
function buildContact() {
  const body = `
${pageHero("Book an Appointment", "Tell us about your practice and get a tailored revenue estimate. A dedicated representative will reach out shortly.", "Contact")}
<section class="sec">
  <div class="container">
    <div class="split">
      <div data-animate="left">
        <span class="lead-tag">Get in touch</span>
        <h2>Let's grow your revenue together</h2>
        <p>Whether you're launching a new practice or looking to optimize an established one, our team is ready to help you collect more and stress less.</p>
        <ul class="feature-list">
          <li><span class="tick">${ICONS.headset.replace('stroke="currentColor"','stroke="#1191d1"')}</span><div><b>Call us</b><span><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></li>
          <li><span class="tick">${ICONS.invoice.replace('stroke="currentColor"','stroke="#1191d1"')}</span><div><b>Email us</b><span><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></li>
          <li><span class="tick">${ICONS.shield.replace('stroke="currentColor"','stroke="#1191d1"')}</span><div><b>HIPAA-compliant</b><span>Your information is always protected.</span></div></li>
        </ul>
        <div class="sb-card" style="margin-top:28px">
          <h4>Why book a call?</h4>
          <div class="sb-links">
            <a>Free, no-obligation revenue estimate ${arrowSVG}</a>
            <a>Tailored recommendations for your specialty ${arrowSVG}</a>
            <a>Fast response from a dedicated rep ${arrowSVG}</a>
          </div>
        </div>
      </div>
      <div class="media" data-animate="right"><div class="form-wrap">${quoteForm()}</div></div>
    </div>
  </div>
</section>`;
  write("book-appointment.html", shell({ title: "Book an Appointment", active: "contact", body }));
}

/* ---------------- RUN ---------------- */
buildHome();
buildServices();
buildSpecialties();
buildCompany();
buildPolicies();
buildContact();
console.log("\nDone. Generated all pages.");
