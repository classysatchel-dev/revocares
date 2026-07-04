import Link from "next/link";
import { SERVICES, SPECIALTIES, specialtyHref } from "@/lib/data";
import { Icon, Arrow, Tick, Wave, Bubbles } from "@/components/icons";
import { ServiceCard, SectionHead, CtaBand } from "@/components/ui";
import { MediaFrame, FeatureItem } from "@/components/blocks";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Bubbles />
        <div className="container">
          <div className="hero-copy">
            <span className="hero-eyebrow" data-animate><span className="dot" /> Revenue Cycle Management &amp; Medical Billing</span>
            <h1 data-animate data-delay="1">Streamline Your <span className="grad">Medical Billing</span> &amp; Maximize Revenue</h1>
            <p className="lead" data-animate data-delay="2">Revocare effortlessly manages your medical billing with our experienced team and state-of-the-art technology. Streamline your processes and increase revenue with our customizable solutions.</p>
            <p className="tagline" data-animate data-delay="3">Efficient and reliable billing; timely and seamless payments.</p>
            <div className="hero-actions" data-animate data-delay="4">
              <Link className="btn" href="/book-appointment">Book an Appointment <Arrow /></Link>
              <Link className="btn btn--ghost" href="/services">Explore Services</Link>
            </div>
          </div>
          <div className="hero-visual" data-animate="right" data-delay="2">
            <div className="hero-card">
              <h4><Icon name="chart" style={{ color: "#34d6e2" }} /> Practice Performance</h4>
              <div className="row"><span>Clean-Claim Ratio</span><span>95%</span></div>
              <div className="hero-bar"><span data-val="95%" /></div>
              <div className="row"><span>Collections Recovered</span><span>88%</span></div>
              <div className="hero-bar"><span data-val="88%" /></div>
              <div className="row"><span>Denials Reduced</span><span>72%</span></div>
              <div className="hero-bar"><span data-val="72%" /></div>
            </div>
            <div className="float-badge fb1"><span className="ic" style={{ color: "#fff" }}><Icon name="shield" /></span> HIPAA Compliant</div>
            <div className="float-badge fb2"><span className="ic" style={{ color: "#fff" }}><Icon name="cycle" /></span> Faster Payments</div>
          </div>
        </div>
        <Wave />
      </section>

      {/* Why Revocare */}
      <section className="sec">
        <div className="container">
          <div className="split">
            <div className="media" data-animate="left">
              <MediaFrame icon="pulse" src="/images/office-team.jpg" alt="Medical billing team collaborating in modern office" />
            </div>
            <div data-animate="right">
              <span className="lead-tag">Why Revocare?</span>
              <h2>Skilled experts dedicated to your financial success</h2>
              <p>Revocare is composed of skilled and proficient medical billing experts who are dedicated to delivering exceptional service to our customers. Our goal is to assist your company in achieving maximum financial success through improved revenue collection and reduced claim rejections.</p>
              <p>We employ state-of-the-art tools and streamlined methods to provide unparalleled service to our clients in the realm of billing.</p>
              <ul className="feature-list">
                <FeatureItem title="Maximum financial success">Improved revenue collection and fewer rejections.</FeatureItem>
                <FeatureItem title="State-of-the-art technology">Streamlined methods and advanced tooling.</FeatureItem>
                <FeatureItem title="Dedicated support">A responsive team that feels like an extension of yours.</FeatureItem>
              </ul>
              <Link className="btn btn--outline" href="/our-passion" style={{ marginTop: 26 }}>Our Passion <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sec sec--soft">
        <div className="container">
          <SectionHead kicker="What We Do" title="Our Services">
            End-to-end revenue cycle solutions tailored to your practice — from credentialing to collections.
          </SectionHead>
          <div className="grid grid-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} delay={(i % 3) + 1} />)}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section className="sec">
        <div className="container">
          <div className="split">
            <div data-animate="left">
              <span className="lead-tag">Estimate Your Practice Revenue</span>
              <h2>Get a Quote</h2>
              <p>See how much more your practice could collect. Tell us a little about your practice and our team will prepare a tailored revenue estimate.</p>
              <ul className="feature-list">
                <FeatureItem title="No obligation">A free, customized assessment.</FeatureItem>
                <FeatureItem title="Fast response">A dedicated rep reaches out quickly.</FeatureItem>
                <FeatureItem title="HIPAA-compliant">Your information stays protected.</FeatureItem>
              </ul>
            </div>
            <div className="media" data-animate="right">
              <div className="form-wrap"><QuoteFormLazy /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="sec">
        <div className="container">
          <div className="split">
            <div className="media" data-animate="left">
              <MediaFrame icon="user" src="/images/executive-portrait.jpg" alt="Revocare leadership" />
            </div>
            <div data-animate="right">
              <span className="lead-tag">Our Leadership</span>
              <h2>World-class experience behind your revenue cycle</h2>
              <p>Revocare&apos;s management possesses over 50 years of executive experience from Fortune 20 companies including Meta, Microsoft, Verizon, and IBM — bringing world-class operational discipline to healthcare revenue cycle management.</p>
              <Link className="btn btn--outline" href="/leadership-team" style={{ marginTop: 14 }}>Meet the Team <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties marquee */}
      <section className="sec sec--navy">
        <div className="container">
          <SectionHead kicker="Specialty Medical Billing" title="Tailored billing for your specialty">
            Our tailored medical billing services boost reimbursements through specialty-focused billing teams adept at ICD-10 coding rules and protocols unique to your medical niche. And we customize your EHR to match your specialty&apos;s workflows.
          </SectionHead>
          <div className="marquee" data-animate>
            <div className="marquee-track">
              {SPECIALTIES.concat(SPECIALTIES).map((s, i) => (
                <Link key={i} className="chip" href={specialtyHref(s)}>{s[1]}</Link>
              ))}
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }} data-animate>
            <Link className="btn" href="/specialties">View All Specialties <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="container">
          <CtaBand title="Ready to maximize your revenue?">
            Partner with Revocare and focus on what matters most — providing quality patient care while we handle the billing.
          </CtaBand>
        </div>
      </section>
    </>
  );
}

// QuoteForm is a client component; import here keeps the page a server component otherwise.
import QuoteForm from "@/components/QuoteForm";
function QuoteFormLazy() { return <QuoteForm />; }
