import { SERVICES } from "@/lib/data";
import { PageHero, ServiceCard, CtaBand } from "@/components/ui";

export const metadata = {
  title: "Services",
  description: "End-to-end revenue cycle solutions tailored to your practice — from credentialing through collections and analytics.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        sub="End-to-end revenue cycle solutions tailored to your practice — from credentialing through collections and analytics."
        crumbs={[{ label: "Services" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="grid grid-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} delay={(i % 3) + 1} />)}
          </div>
        </div>
      </section>
      <section className="sec sec--soft">
        <div className="container">
          <CtaBand title="Not sure which service you need?" label="Talk to Our Team">
            Tell us about your practice and we&apos;ll recommend the right mix of services for your goals.
          </CtaBand>
        </div>
      </section>
    </>
  );
}
