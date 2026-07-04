import { SITE } from "@/lib/data";
import { Social } from "@/components/icons";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="tb-extra">Medical Billing &amp; Revenue Cycle Management</div>
        <div className="tb-contact">
          <a href={SITE.phoneHref}>📞 {SITE.phone}</a>
          <a className="tb-extra" href={`mailto:${SITE.email}`}>✉ {SITE.email}</a>
          <span className="tb-social">
            <a href="#" aria-label="LinkedIn">{Social.linkedin}</a>
            <a href="#" aria-label="Facebook">{Social.facebook}</a>
            <a href="#" aria-label="Instagram">{Social.instagram}</a>
          </span>
        </div>
      </div>
    </div>
  );
}
