"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SERVICES, SPECIALTIES, COMPANY_LINKS, POLICY_LINKS, serviceHref, specialtyHref } from "@/lib/data";
import { Arrow } from "@/components/icons";

const serviceLinks = SERVICES.map((s) => [serviceHref(s), s.nav]);
const specialtyLinks = SPECIALTIES.map((s) => [specialtyHref(s), s[1]]);

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // close menu on route change
  useEffect(() => { setMenuOpen(false); setOpenSub(null); }, [pathname]);

  const close = () => { setMenuOpen(false); setOpenSub(null); };

  const isActive = (key) => {
    if (key === "home") return pathname === "/";
    if (key === "services") return pathname.startsWith("/services");
    if (key === "specialties") return pathname.startsWith("/specialties");
    if (key === "company") return COMPANY_LINKS.some(([h]) => h === pathname);
    if (key === "policies") return POLICY_LINKS.some(([h]) => h === pathname);
    return false;
  };

  const onParentClick = (e, idx) => {
    if (typeof window !== "undefined" && window.innerWidth <= 860) {
      e.preventDefault();
      setOpenSub(openSub === idx ? null : idx);
    }
  };

  const Dropdown = ({ links, wide }) => (
    <ul className={`dropdown${wide ? " dropdown--wide" : ""}`}>
      {links.map(([h, t]) => (
        <li key={h}><Link href={h} onClick={close}>{t}</Link></li>
      ))}
    </ul>
  );

  return (
    <header className="site-header">
      <nav className="nav">
        <Link className="brand" href="/" aria-label="Revocare — Medical Billing Solutions" onClick={close}>
          <Image className="brand-logo" src="/logo.png" alt="Revocare" width={196} height={48} priority />
        </Link>

        <ul className={`menu${menuOpen ? " open" : ""}`}>
          <li className={isActive("home") ? "active" : ""}>
            <Link href="/" onClick={close}>Home</Link>
          </li>
          <li className={`${isActive("company") ? "active" : ""}${openSub === 0 ? " open-sub" : ""}`}>
            <Link href="/leadership-team" onClick={(e) => onParentClick(e, 0)}>Company <i className="caret" /></Link>
            <Dropdown links={COMPANY_LINKS} />
          </li>
          <li className={`${isActive("services") ? "active" : ""}${openSub === 1 ? " open-sub" : ""}`}>
            <Link href="/services" onClick={(e) => onParentClick(e, 1)}>Services <i className="caret" /></Link>
            <Dropdown links={serviceLinks} />
          </li>
          <li className={`${isActive("specialties") ? "active" : ""}${openSub === 2 ? " open-sub" : ""}`}>
            <Link href="/specialties" onClick={(e) => onParentClick(e, 2)}>Specialties <i className="caret" /></Link>
            <Dropdown links={specialtyLinks} wide />
          </li>
          <li className={`${isActive("policies") ? "active" : ""}${openSub === 3 ? " open-sub" : ""}`}>
            <Link href="/code-of-conduct" onClick={(e) => onParentClick(e, 3)}>Policies <i className="caret" /></Link>
            <Dropdown links={POLICY_LINKS} />
          </li>
          <li className="nav-cta-mobile"><Link href="/book-appointment" onClick={close}>Book an Appointment</Link></li>
        </ul>

        <div className="nav-cta">
          <Link className="btn" href="/book-appointment">Book an Appointment <Arrow /></Link>
          <button className={`nav-toggle${menuOpen ? " open" : ""}`} aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div className={`nav-backdrop${menuOpen ? " show" : ""}`} onClick={close} />
    </header>
  );
}
