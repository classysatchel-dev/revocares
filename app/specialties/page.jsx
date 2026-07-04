import Link from "next/link";
import { SPECIALTIES, specialtyHref } from "@/lib/data";
import { Icon } from "@/components/icons";
import { PageHero, CtaBand } from "@/components/ui";

export const metadata = {
  title: "Specialties",
  description: "Specialty-focused medical billing teams adept at ICD-10 coding rules and protocols unique to your medical niche.",
};

export default function SpecialtiesPage() {
  return (
    <>
      <PageHero
        title="Specialties"
        sub="Our tailored medical billing services boost reimbursements through specialty-focused billing teams adept at ICD-10 coding rules and protocols unique to your medical niche. And we customize your EHR to match your specialty's workflows."
        crumbs={[{ label: "Specialties" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="spec-grid">
            {SPECIALTIES.map((s, i) => (
              <Link key={s[0]} className="spec-pill" href={specialtyHref(s)} data-animate data-delay={(i % 4) + 1}>
                <span className="ic"><Icon name={s[2]} /></span>{s[1]}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec--soft">
        <div className="container">
          <CtaBand title="Don't see your specialty?" label="Contact Us">
            We serve a wide range of medical and dental specialties. Reach out and we&apos;ll tailor a solution to your workflows.
          </CtaBand>
        </div>
      </section>
    </>
  );
}
