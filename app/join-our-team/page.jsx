import Link from "next/link";
import { SITE } from "@/lib/data";
import { Arrow, Tick } from "@/components/icons";
import { PageHero } from "@/components/ui";

export const metadata = {
  title: "Join Our Team",
  description: "Join Revocare — where innovation meets excellence in medical billing.",
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        title="Join Our Team"
        sub="Where Innovation Meets Excellence in Medical Billing"
        crumbs={[{ href: "/leadership-team", label: "Company" }, { label: "Join Our Team" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="content-grid">
            <div className="prose" data-animate>
              <h2>Join Revocare — Where Innovation Meets Excellence in Medical Billing</h2>
              <p>Revocare is not just another medical billing company — we&apos;re a team focused on redefining healthcare revenue cycle management through innovation and problem-solving.</p>
              <h3>Who We&apos;re Looking For</h3>
              <p>We seek professionals who are:</p>
              <ul className="bullets">
                <li><span className="tick"><Tick /></span><span>Experts in medical billing and revenue cycle management.</span></li>
                <li><span className="tick"><Tick /></span><span>Passionate about delivering exceptional client experiences.</span></li>
                <li><span className="tick"><Tick /></span><span>Fearless experimenters willing to learn from failures.</span></li>
                <li><span className="tick"><Tick /></span><span>Problem-solvers seeking efficient solutions.</span></li>
              </ul>
              <h3>Our Culture</h3>
              <p>You&apos;ll work in a dynamic environment that values creativity, collaboration, and continuous learning — where employees can take ownership and drive meaningful change.</p>
              <h3>Apply Today</h3>
              <p>Send us your resume at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and tell us how you&apos;d help redefine medical billing.</p>
              <a className="btn" href={`mailto:${SITE.email}`} style={{ marginTop: 8 }}>Email Your Resume <Arrow /></a>
            </div>
            <aside className="sidebar">
              <div className="sb-card sb-cta">
                <h4>Get a Quote Now!</h4>
                <p>Are you a practice instead? Estimate your revenue.</p>
                <Link className="btn" href="/book-appointment" style={{ width: "100%", justifyContent: "center" }}>Book an Appointment <Arrow /></Link>
              </div>
              <div className="sb-card">
                <h4>Contact</h4>
                <div className="sb-links">
                  <a href={SITE.phoneHref}>{SITE.phone} <Arrow /></a>
                  <a href={`mailto:${SITE.email}`}>{SITE.email} <Arrow /></a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
