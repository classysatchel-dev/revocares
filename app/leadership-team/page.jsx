import { Icon } from "@/components/icons";
import { PageHero, SectionHead } from "@/components/ui";
import { MediaFrame } from "@/components/blocks";

export const metadata = {
  title: "Leadership Team",
  description: "Seasoned executives bringing Fortune 20 operational discipline to healthcare revenue cycle management.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        title="Leadership Team"
        sub="Seasoned executives bringing Fortune 20 operational discipline to healthcare revenue cycle management."
        crumbs={[{ href: "/leadership-team", label: "Company" }, { label: "Leadership Team" }]}
      />
      <section className="sec">
        <div className="container">
          <div style={{ maxWidth: 680, margin: "0 auto" }} data-animate>
            <MediaFrame icon="user" src="/images/executive-portrait.jpg" alt="Revocare leadership" />
          </div>
        </div>
      </section>
      <section className="sec sec--soft">
        <div className="container">
          <SectionHead kicker="Our Pedigree" title="Experience that delivers results" />
          <div className="grid grid-4">
            {["Meta", "Microsoft", "Verizon", "IBM"].map((c, i) => (
              <div key={c} className="card" data-animate data-delay={i + 1} style={{ textAlign: "center" }}>
                <span className="ic-wrap" style={{ margin: "0 auto 16px" }}><Icon name="spark" /></span>
                <h3 style={{ fontSize: "1.1rem" }}>{c}</h3>
                <p>Fortune 20 leadership experience.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
