import { Tick } from "@/components/icons";
import { PageHero } from "@/components/ui";

export const metadata = {
  title: "Data Privacy & HIPAA Compliance",
  description: "Protecting patient information and ensuring full HIPAA compliance.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Data Privacy & HIPAA Compliance"
        sub="Protecting patient information and ensuring full HIPAA compliance."
        crumbs={[{ href: "/code-of-conduct", label: "Policies" }, { label: "Data Privacy & HIPAA" }]}
      />
      <section className="sec">
        <div className="container">
          <div className="prose" data-animate style={{ maxWidth: 880, margin: "0 auto" }}>
            <p>Revocare prioritizes protecting patient information and ensures full compliance with the Health Insurance Portability and Accountability Act (HIPAA). The organization maintains a comprehensive data privacy policy designed to safeguard confidential electronic Protected Health Information (ePHI).</p>
            <ul className="bullets">
              <li><span className="tick"><Tick /></span><span><b>Employee Training</b> — All Revocare employees receive rigorous HIPAA training during onboarding, with continuous education on regulatory changes and security best practices.</span></li>
              <li><span className="tick"><Tick /></span><span><b>Technical Safeguards</b> — We employ encryption technologies, enforce strict access controls limiting data to authorized personnel, and conduct regular security audits.</span></li>
              <li><span className="tick"><Tick /></span><span><b>Disaster Recovery</b> — We implement robust contingency plans and business continuity protocols to maintain service provision and HIPAA compliance during emergencies.</span></li>
              <li><span className="tick"><Tick /></span><span><b>Compliance Team</b> — A dedicated compliance team monitors adherence through regular audits, risk assessments, and internal reviews.</span></li>
            </ul>
            <h2>Mobile Messaging (SMS) Privacy Policy</h2>
            <p><b>Information Collection:</b> Phone numbers and message history are collected when users opt into SMS services.</p>
            <p><b>Usage:</b> Information is used exclusively for appointment reminders, updates, and requested communications.</p>
            <p><b>Third-Party Sharing:</b> Mobile Opt-in, SMS Consent, and phone numbers collected for SMS communication purposes will not be shared with any third party or affiliates for marketing purposes.</p>
            <h3>Types of Communications</h3>
            <ul className="bullets">
              <li><span className="tick"><Tick /></span><span>Day-to-day business updates</span></li>
              <li><span className="tick"><Tick /></span><span>Follow-up messages</span></li>
              <li><span className="tick"><Tick /></span><span>Customer inquiries and support</span></li>
              <li><span className="tick"><Tick /></span><span>Medical revenue cycle management updates</span></li>
            </ul>
            <p><b>Message Frequency:</b> Up to 2 SMS messages weekly, varying by communication type.</p>
            <p><b>Opt-In Methods:</b> Online form submission.</p>
            <p><b>Opt-Out Methods:</b> Reply &quot;STOP&quot; to any message or contact Revocare directly.</p>
            <p><b>Help:</b> Reply &quot;HELP&quot; or visit www.revocares.com.</p>
            <p><b>Standard Disclosures:</b> Message and data rates may apply; opt-out available anytime.</p>
          </div>
        </div>
      </section>
    </>
  );
}
