import Link from "next/link";
import { notFound } from "next/navigation";
import { SPECIALTIES } from "@/lib/data";
import { Icon, Arrow, Tick } from "@/components/icons";
import { PageHero } from "@/components/ui";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: s[0] }));
}

export function generateMetadata({ params }) {
  const s = SPECIALTIES.find((x) => x[0] === params.slug);
  if (!s) return {};
  return { title: `${s[1]} Billing`, description: `Specialty medical billing for ${s[1]} practices.` };
}

export default function SpecialtyDetail({ params }) {
  const s = SPECIALTIES.find((x) => x[0] === params.slug);
  if (!s) notFound();
  const [slug, name, icon, blurb] = s;
  const others = SPECIALTIES.filter((x) => x[0] !== slug).slice(0, 8);

  return (
    <>
      <PageHero
        title={`${name} Billing`}
        sub={`Specialty-focused medical billing and coding for ${name} practices.`}
        crumbs={[{ href: "/specialties", label: "Specialties" }, { label: name }]}
      />
      <section className="sec">
        <div className="container">
          <div className="content-grid">
            <div className="prose" data-animate>
              <div className="ic-wrap" style={{ width: 70, height: 70, borderRadius: 18, background: "var(--grad-accent)", display: "grid", placeItems: "center", marginBottom: 22, color: "#fff" }}>
                <Icon name={icon} />
              </div>
              <p>
                Revocare delivers specialty medical billing for <b>{name}</b> practices — handling {blurb}.
                Our billing teams understand the ICD-10 coding rules and reimbursement protocols unique to your
                medical niche, and we customize your EHR to match your specialty&apos;s workflows.
              </p>
              <h3>Why {name} practices choose Revocare</h3>
              <ul className="bullets">
                <li><span className="tick"><Tick /></span><span><b>Specialty-focused coders</b> — certified professionals fluent in {name} CPT, ICD-10-CM, and HCPCS coding.</span></li>
                <li><span className="tick"><Tick /></span><span><b>Higher reimbursements</b> — accurate, clean claims that minimize denials and accelerate payment.</span></li>
                <li><span className="tick"><Tick /></span><span><b>EHR customization</b> — workflows configured to the way your specialty actually works.</span></li>
                <li><span className="tick"><Tick /></span><span><b>Full revenue cycle</b> — from eligibility and credentialing through denial management and analytics.</span></li>
                <li><span className="tick"><Tick /></span><span><b>HIPAA compliance</b> — your patients&apos; data is protected at every step.</span></li>
              </ul>
              <h3>Complete support for your {name} practice</h3>
              <p>
                From patient registration and insurance verification to charge capture, coding, payment posting,
                and reporting, our team manages every stage of your revenue cycle so your providers can focus on
                patient care.
              </p>
              <div className="cta-band" data-animate="zoom" style={{ marginTop: 30 }}>
                <h2>Boost your {name} reimbursements</h2>
                <p>Get a tailored revenue estimate for your practice.</p>
                <Link className="btn btn--ghost" href="/book-appointment" style={{ borderColor: "#fff" }}>Book an Appointment <Arrow /></Link>
              </div>
            </div>
            <aside className="sidebar">
              <div className="sb-card">
                <h4>Other Specialties</h4>
                <div className="sb-links">
                  {others.map((o) => (
                    <Link key={o[0]} href={`/specialties/${o[0]}`}>{o[1]} <Arrow /></Link>
                  ))}
                  <Link href="/specialties" style={{ color: "var(--blue-500)" }}>View all <Arrow /></Link>
                </div>
              </div>
              <div className="sb-card sb-cta">
                <h4>Talk to an expert</h4>
                <p>Specialty billing tailored to {name}.</p>
                <Link className="btn" href="/book-appointment" style={{ width: "100%", justifyContent: "center" }}>Get Started <Arrow /></Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
