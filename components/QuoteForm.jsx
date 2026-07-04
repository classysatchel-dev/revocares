"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";

function formatRevenue(v) {
  v = +v;
  if (v >= 1000) return "USD " + (v / 1000).toFixed(v % 1000 ? 1 : 0) + "M";
  return "USD " + v + "K";
}

export default function QuoteForm() {
  const [rev, setRev] = useState(50);
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setRev(50);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <form className="quote-form" onSubmit={onSubmit}>
      <div className={`form-success${sent ? " show" : ""}`}>
        ✅ Thank you! Your request has been received. Our team will reach out shortly with your estimate.
      </div>
      <div className="field">
        <label>Estimate Your Practice Revenue — Annual Collection</label>
        <div className="range-wrap">
          <input type="range" min="50" max="5000" step="50" value={rev} onChange={(e) => setRev(e.target.value)} />
          <span className="range-val">{formatRevenue(rev)}</span>
        </div>
      </div>
      <div className="form-row">
        <div className="field"><label>Name <span className="req">*</span></label><input type="text" required placeholder="Your full name" /></div>
        <div className="field"><label>Phone Number</label><input type="tel" placeholder="(555) 000-0000" /></div>
      </div>
      <div className="form-row">
        <div className="field"><label>Email <span className="req">*</span></label><input type="email" required placeholder="you@practice.com" /></div>
        <div className="field"><label>Practice Name</label><input type="text" placeholder="Your practice" /></div>
      </div>
      <label className="consent">
        <input type="checkbox" required /> By providing your phone number and clicking submit, you agree to receive text messages from Revocare. Message frequency may vary. Message and data rates may apply. Reply STOP to opt-out at any time. Reply HELP for more information. View our <Link href="/data-privacy-hipaa-compliance">Privacy Policy</Link> and <Link href="/code-of-conduct">Code of Conduct</Link>.
      </label>
      <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center" }}>Get a Quote <Arrow /></button>
      <p className="form-note">This is a front-end demo form — submissions are not sent anywhere yet.</p>
    </form>
  );
}
