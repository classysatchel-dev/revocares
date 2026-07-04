import Link from "next/link";
import { Icon, Arrow, Tick, Wave, Bubbles } from "@/components/icons";
import { serviceHref } from "@/lib/data";

export function PageHero({ title, sub, crumbs }) {
  return (
    <section className="page-hero">
      <Bubbles />
      <div className="container">
        {crumbs && (
          <div className="crumbs">
            <Link href="/">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i}>
                {" / "}
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </div>
        )}
        <h1 data-animate>{title}</h1>
        {sub && <p data-animate data-delay="1">{sub}</p>}
      </div>
      <Wave />
    </section>
  );
}

export function SectionHead({ kicker, title, children, navy }) {
  return (
    <div className="sec-head" data-animate>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function ServiceCard({ s, delay }) {
  return (
    <Link className="card" href={serviceHref(s)} data-animate data-delay={delay}>
      <span className="ic-wrap"><Icon name={s.icon} /></span>
      <h3>{s.nav.replace(" (RCM)", "")}</h3>
      <p>{s.excerpt}</p>
      <span className="more">Read More <Arrow /></span>
    </Link>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="bullets">
      {items.map((it, i) => (
        <li key={i}>
          <span className="tick"><Tick /></span>
          <span><b>{it[0]}</b> — {it[1]}</span>
        </li>
      ))}
    </ul>
  );
}

export function ListBlock({ section }) {
  return (
    <>
      {section.h && <h3>{section.h}</h3>}
      {section.lead && <p>{section.lead}</p>}
      <Bullets items={section.list} />
    </>
  );
}

export function CtaBand({ title, children, href = "/book-appointment", label = "Book an Appointment" }) {
  return (
    <div className="cta-band" data-animate="zoom">
      <h2>{title}</h2>
      <p>{children}</p>
      <Link className="btn btn--ghost" href={href} style={{ borderColor: "#fff" }}>
        {label} <Arrow />
      </Link>
    </div>
  );
}
