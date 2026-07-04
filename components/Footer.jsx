import Link from "next/link";
import Image from "next/image";
import { SITE, SPECIALTIES, specialtyHref } from "@/lib/data";
import { Arrow, Social, PhoneIcon, MailIcon } from "@/components/icons";

const specialtyLinks = SPECIALTIES.map((s) => [specialtyHref(s), s[1]]);

export default function Footer() {
  const half = Math.ceil(specialtyLinks.length / 2);
  const Col = ({ arr }) => arr.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="fcol" data-animate>
            <Link className="brand brand--footer" href="/" aria-label="Revocare">
              <Image className="brand-logo" src="/logo.png" alt="Revocare" width={196} height={48} />
            </Link>
            <p style={{ marginTop: 16 }}>{SITE.tagline}</p>
            <div className="fsocial">
              <a href="#" aria-label="LinkedIn">{Social.linkedin}</a>
              <a href="#" aria-label="Facebook">{Social.facebook}</a>
              <a href="#" aria-label="Instagram">{Social.instagram}</a>
            </div>
          </div>

          <div className="fcol" data-animate data-delay="1">
            <h5>Specialties</h5>
            <ul className="foot-2cols"><Col arr={specialtyLinks.slice(0, half)} /><Col arr={specialtyLinks.slice(half)} /></ul>
          </div>

          <div className="fcol" data-animate data-delay="2">
            <h5>Useful Links</h5>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/leadership-team">Company</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/specialties">Specialties</Link></li>
              <li><Link href="/code-of-conduct">Policies</Link></li>
              <li><Link href="/book-appointment">Contact Us</Link></li>
            </ul>
          </div>

          <div className="fcol" data-animate data-delay="3">
            <h5>Contact</h5>
            <ul className="fcontact">
              <li><PhoneIcon /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><MailIcon /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <h5 style={{ marginTop: 22 }}>Get Started</h5>
            <Link className="btn btn--outline" href="/book-appointment" style={{ color: "#cfe4f3", borderColor: "rgba(255,255,255,.4)" }}>
              Book an Appointment <Arrow />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Revocare. All rights reserved.</span>
          <span><Link href="/code-of-conduct">Code of Conduct</Link> &nbsp;·&nbsp; <Link href="/data-privacy-hipaa-compliance">Data Privacy &amp; HIPAA</Link></span>
        </div>
      </div>
    </footer>
  );
}
