import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/data";
import { Icon, Arrow } from "@/components/icons";
import { PageHero, ListBlock } from "@/components/ui";
import { ServiceSidebar } from "@/components/blocks";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) return {};
  return { title: s.title, description: s.tagline };
}

export default function ServiceDetail({ params }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const navLabel = s.nav.replace(" (RCM)", "");

  return (
    <>
      <PageHero
        title={s.title}
        sub={s.tagline}
        crumbs={[{ href: "/services", label: "Services" }, { label: navLabel }]}
      />
      <section className="sec">
        <div className="container">
          <div className="content-grid">
            <div className="prose" data-animate>
              <div className="ic-wrap" style={{ width: 70, height: 70, borderRadius: 18, background: "var(--grad-accent)", display: "grid", placeItems: "center", marginBottom: 22, color: "#fff" }}>
                <Icon name={s.icon} />
              </div>
              {s.intro.map((p, i) => <p key={i}>{p}</p>)}
              {s.sections.map((sec, i) => <ListBlock key={i} section={sec} />)}
              {s.cta && (
                <div className="cta-band" data-animate="zoom" style={{ marginTop: 34 }}>
                  <p style={{ color: "#fff", fontSize: "1.1rem", margin: 0 }}>{s.cta}</p>
                  <Link className="btn btn--ghost" href="/book-appointment" style={{ borderColor: "#fff", marginTop: 20 }}>
                    Get Started <Arrow />
                  </Link>
                </div>
              )}
            </div>
            <ServiceSidebar activeSlug={s.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
