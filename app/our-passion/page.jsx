import { SERVICES } from "@/lib/data";
import { Icon } from "@/components/icons";
import { PageHero, SectionHead, ServiceCard } from "@/components/ui";
import { MediaFrame } from "@/components/blocks";

export const metadata = {
  title: "Our Passion",
  description: "Empowering healthcare providers to focus on what they do best — caring for patients.",
};

export default function PassionPage() {
  return (
    <>
      <PageHero
        title="Our Passion"
        sub="Empowering healthcare providers to focus on what they do best — caring for patients."
        crumbs={[{ href: "/leadership-team", label: "Company" }, { label: "Our Passion" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="split">
            <div data-animate="left">
              <span className="lead-tag">Our Vision</span>
              <h2>A future focused on patient care</h2>
              <p>At Revocare, we envision a future where healthcare providers can focus solely on delivering exceptional patient care, without the burden of administrative complexities.</p>
              <p>Our mission centers on streamlining revenue cycle management for medical practices through advanced billing solutions and expert support. We are also developing artificial intelligence-based tools for the healthcare sector.</p>
              <p>Through innovation and dedication, and by being a trusted advisor to our customers, we aim to empower healthcare professionals to thrive in a financially sustainable environment, ensuring optimal outcomes for both providers and patients alike.</p>
              <p>We invite you to participate in advancing toward a more efficient, productive, and patient-centric healthcare industry.</p>
            </div>
            <div className="media" data-animate="right"><MediaFrame icon="heart" label="Add mission image here" /></div>
          </div>
        </div>
      </section>
      <section className="sec sec--soft">
        <div className="container">
          <SectionHead kicker="Our Services" title="How we deliver on our mission" />
          <div className="grid grid-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} delay={(i % 3) + 1} />)}
          </div>
        </div>
      </section>
    </>
  );
}
