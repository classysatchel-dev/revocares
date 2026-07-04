import { SITE } from "@/lib/data";
import { Icon, Arrow, PhoneIcon, MailIcon } from "@/components/icons";
import { PageHero } from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";

export const metadata = {
  title: "Book an Appointment",
  description: "Tell us about your practice and get a tailored revenue estimate.",
};

export default function BookAppointment() {
  return (
    <>
      <PageHero
        title="Book an Appointment"
        sub="Tell us about your practice and get a tailored revenue estimate. A dedicated representative will reach out shortly."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="split">
            <div data-animate="left">
              <span className="lead-tag">Get in touch</span>
              <h2>Let&apos;s grow your revenue together</h2>
              <p>Whether you&apos;re launching a new practice or looking to optimize an established one, our team is ready to help you collect more and stress less.</p>
              <div className="hero-actions" style={{ margin: "24px 0 8px" }}>
                <a className="btn" href={SITE.phoneHref}><PhoneIcon /> Call {SITE.phone}</a>
                <a className="btn btn--outline" href={`mailto:${SITE.email}`}><MailIcon /> Email Us</a>
              </div>
              <ul className="feature-list">
                <li><span className="tick" style={{ color: "var(--blue-500)" }}><Icon name="headset" /></span><div><b>Call us</b><span><a href={SITE.phoneHref}>{SITE.phone}</a></span></div></li>
                <li><span className="tick" style={{ color: "var(--blue-500)" }}><Icon name="invoice" /></span><div><b>Email us</b><span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></span></div></li>
                <li><span className="tick" style={{ color: "var(--blue-500)" }}><Icon name="shield" /></span><div><b>HIPAA-compliant</b><span>Your information is always protected.</span></div></li>
              </ul>
              <div className="sb-card" style={{ marginTop: 28 }}>
                <h4>Why book a call?</h4>
                <div className="sb-links">
                  <a>Free, no-obligation revenue estimate <Arrow /></a>
                  <a>Tailored recommendations for your specialty <Arrow /></a>
                  <a>Fast response from a dedicated rep <Arrow /></a>
                </div>
              </div>
            </div>
            <div className="media" data-animate="right">
              <div className="form-wrap"><QuoteForm /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
