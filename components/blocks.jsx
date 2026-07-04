import Link from "next/link";
import { SERVICES, serviceHref } from "@/lib/data";
import { Icon, Arrow, Tick } from "@/components/icons";

// Image placeholder frame — pass `src` to show a real image, otherwise shows a styled placeholder.
export function MediaFrame({ icon = "pulse", label = "Add image here", src, alt = "" }) {
  return (
    <div className="media-frame">
      {src ? (
        <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <div className="ph">
          <Icon name={icon} style={{ color: "rgba(255,255,255,.6)" }} />
          <div>{label}</div>
        </div>
      )}
    </div>
  );
}

export function ServiceSidebar({ activeSlug }) {
  return (
    <aside className="sidebar">
      <div className="sb-card">
        <h4>Our Services</h4>
        <div className="sb-links">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={serviceHref(s)} className={s.slug === activeSlug ? "active" : ""}>
              {s.nav.replace(" (RCM)", "")} <Arrow />
            </Link>
          ))}
        </div>
      </div>
      <div className="sb-card sb-cta">
        <h4>Ready to get started?</h4>
        <p>Talk to our team about a tailored solution for your practice.</p>
        <Link className="btn" href="/book-appointment" style={{ width: "100%", justifyContent: "center" }}>
          Book an Appointment <Arrow />
        </Link>
      </div>
    </aside>
  );
}

export function TCard({ t, delay }) {
  return (
    <div className="tcard" data-animate data-delay={delay}>
      <div className="stars">★★★★★</div>
      <div className="quote">“</div>
      <p>{t.quote}</p>
      <div className="who">
        <span className="avatar">{t.initials}</span>
        <div><b>{t.name}</b><span>{t.role}</span></div>
      </div>
    </div>
  );
}

export function FeatureItem({ children, title }) {
  return (
    <li>
      <span className="tick"><Tick /></span>
      <div><b>{title}</b><span>{children}</span></div>
    </li>
  );
}
