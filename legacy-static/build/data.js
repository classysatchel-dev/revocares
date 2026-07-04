/* All site content lives here so pages stay consistent.
   Text content mirrors revocares.com. */

const ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  invoice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0116 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19a4 4 0 01-4 4h-2"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 5l-2 14"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><path d="M8 16l3-4 3 2 4-6"/></svg>',
  cycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0114-5.3L20 8M20 12a8 8 0 01-14 5.3L4 16"/><path d="M20 4v4h-4M4 20v-4h4"/></svg>',
  tooth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-2-6-2-7 1-1 3 0 6 1 9 .6 1.8.7 5 2 5s1.2-3 2-3 0.7 3 2 3 1.4-3.2 2-5c1-3 2-6 1-9-1-3-5-3-7-1z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-9.3-9C1 7.5 3 4 6.5 4 9 4 12 7 12 7s3-3 5.5-3C21 4 23 7.5 21.3 11 19 15.4 12 20 12 20z"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>',
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4a3 3 0 00-3 3 3 3 0 00-1 5 3 3 0 002 5 3 3 0 003 1V4z"/><path d="M15 4a3 3 0 013 3 3 3 0 011 5 3 3 0 01-2 5 3 3 0 01-3 1V4z"/></svg>',
  baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M6 21c0-4 2.7-6 6-6s6 2 6 6"/></svg>',
  lungs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v8M8 9c-3 1-4 4-4 7 0 2 1 3 3 3s3-1 3-3V9zM16 9c3 1 4 4 4 7 0 2-1 3-3 3s-3-1-3-3V9z"/></svg>',
  bone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7a2 2 0 10-2 2l8 8a2 2 0 102 2 2 2 0 102-2 2 2 0 10-2-2L9 9a2 2 0 10-2-2z"/></svg>',
  stomach: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5a5 5 0 005 5 4 4 0 010 8H9a5 5 0 01-5-5"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 10.5A6 6 0 016 13.5C6 9.5 12 3 12 3z"/></svg>',
  microscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h10M9 18l-1-3M14 5l3 3-5 5-3-3z"/><path d="M12 18a6 6 0 006-6"/></svg>',
  kidney: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4c-3 0-5 3-5 7s2 7 5 7c2 0 3-2 4-2s2 2 4 2c3 0 3-4 3-7s-1-7-4-7c-2 0-3 2-4 2S10 4 8 4z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3v6l-5 8a2 2 0 002 3h10a2 2 0 002-3l-5-8V3"/><path d="M9 3h6"/></svg>',
  stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v6a4 4 0 008 0V3"/><path d="M6 3H4M8 3h2M10 17a4 4 0 008 0v-2"/><circle cx="18" cy="12" r="2"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 13h5M10 17h5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
};

/* ---- Services (full content) ---- */
const SERVICES = [
  {
    slug: "credentialing-licensing", nav: "Credentialing & Licensing", icon: "shield",
    title: "Credentialing & Licensing",
    tagline: "Simplify Provider Credentialing with Revocare",
    excerpt: "Credentialing is a critical yet time-consuming process for healthcare providers. Without proper credentialing…",
    intro: [
      "Credentialing is a critical yet time-consuming process for healthcare providers. Without proper enrollment, practitioners face reimbursement delays and claim denials. Revocare manages the complete credentialing workflow so providers can concentrate on what matters most — patient care.",
      "Our experienced team handles every step, from initial setup through full activation, keeping you compliant and connected to the payers your practice depends on."
    ],
    sections: [
      { h: "Comprehensive Service Components", lead: "Our team assists with:", list: [
        ["Medicare & Medicaid Enrollment", "Expand patient reach and ensure timely reimbursements."],
        ["Commercial Insurance & Workers' Compensation", "Credentialing that maximizes practice visibility."],
        ["ACO & MCO Enrollment", "Participate in value-based care programs."],
        ["New Practice Credentialing", "From initial setup through full activation."],
        ["Continuous Monitoring", "Proactive re-credentialing to maintain compliance."],
        ["Provider Enrollment", "Paired with certifications, malpractice coverage, and state licensing."],
        ["EDI, ERA & EFT Enrollment", "Facilitating fast electronic transactions."],
        ["IPA Enrollment", "Enhanced network participation."],
        ["Contract Negotiation", "Rate optimization services that protect your revenue."],
        ["Specialized TMS Reimbursement", "Structuring for specialty reimbursement."],
      ]},
      { h: "Key Advantages", lead: "Revocare delivers five primary benefits:", list: [
        ["Expert Navigation", "Reducing errors and delays in complex processes."],
        ["Administrative Relief", "Allowing your staff to focus on patient services."],
        ["Proactive Deadline Tracking", "Preventing compliance lapses before they happen."],
        ["Negotiation Strategies", "That maximize contracted reimbursement amounts."],
        ["Streamlined Payer Transactions", "Enabling efficient claims processing."],
      ]},
    ],
  },
  {
    slug: "medical-billing", nav: "Medical Billing", icon: "invoice",
    title: "Medical Billing",
    tagline: "Affordable and Comprehensive Medical Billing Services",
    excerpt: "We understand how essential it is to optimize and streamline your practice's revenue cycle management…",
    intro: [
      "We understand how essential it is to optimize and streamline your practice's revenue cycle management so practitioners can prioritize patient care while administrative tasks are outsourced.",
      "Revocare is efficient in managing all aspects of revenue cycle operations, with a focus on accurate claim submissions and maximizing reimbursements while reducing denials. We maintain a 95%+ claim pass ratio and offer both institutional and professional billing services with certified professional billers and coders."
    ],
    sections: [
      { h: "Key Service Components", list: [
        ["Claims Submission", "Accurate, timely submission to every payer."],
        ["Follow-up on Claims", "Persistent tracking until claims are paid."],
        ["Payment Posting", "Precise reconciliation of every transaction."],
        ["Accounts Receivable Management", "Reducing outstanding balances."],
        ["Denial Management", "Root-cause analysis and rapid resubmission."],
        ["Reporting & Analytics", "Clear visibility into your financial performance."],
      ]},
      { h: "Stated Benefits", list: [
        ["Increased Revenue", "Through accurate billing and fewer denials."],
        ["Reduced Administrative Burden", "Free your staff to focus on patients."],
        ["Improved Cash Flow", "Faster, more reliable payments."],
        ["Enhanced Compliance", "Aligned with regulatory standards."],
        ["Data-Driven Insights", "Via comprehensive reporting tools."],
      ]},
    ],
    cta: "Partner with Revocare for a healthier bottom line! By outsourcing your medical billing to Revocare, you can improve your financial performance and focus more on what matters most: providing quality patient care.",
  },
  {
    slug: "front-office-support", nav: "Front Office Support", icon: "headset",
    title: "Front Office Support",
    tagline: "Streamline Your Front Office with Revocare's Virtual Assistant Services",
    excerpt: "In today's fast-paced healthcare environment, managing front-office tasks efficiently is essential for…",
    intro: [
      "In today's fast-paced healthcare environment, managing front-office tasks efficiently is essential for a seamless patient experience. Revocare's Front Office Virtual Assistant Services help medical practices optimize administrative workflows, reduce operational costs, and enhance patient satisfaction — all without the burden of additional in-house staffing.",
      "Our trained virtual assistants function as an extension of your medical practice, handling essential front-office tasks with precision and professionalism."
    ],
    sections: [
      { h: "Comprehensive Virtual Assistant Services", list: [
        ["Inbound & Outbound Patient Calls", "Professional, friendly patient communication."],
        ["Appointment Scheduling & Management", "Keeping your calendar full and organized."],
        ["Referral Management", "Coordinated, timely referral handling."],
        ["Insurance Verification & Eligibility Checks", "Confirm coverage before the visit."],
        ["Billing Support & Payment Collection", "Smooth, courteous payment assistance."],
        ["Patient Reminders & Follow-ups", "Reduce no-shows and improve outcomes."],
        ["Data Entry & EMR Management", "Accurate, up-to-date patient records."],
      ]},
      { h: "Why Choose Revocare?", list: [
        ["Cost Savings", "Reduce expenses related to in-house staffing, training, and infrastructure."],
        ["Increased Efficiency", "Free up on-site staff to focus on patient care."],
        ["Enhanced Patient Experience", "Timely communication and billing assistance improve satisfaction."],
        ["Scalability & Flexibility", "Customized solutions for peak hours or full-time support."],
        ["Compliance & Security", "HIPAA-compliant handling of patient information."],
      ]},
    ],
    cta: "Eliminate front-office bottlenecks and improve operational efficiency with Revocare's Front Office Virtual Assistant Services.",
  },
  {
    slug: "coding", nav: "Coding", icon: "code",
    title: "Coding",
    tagline: "Medical Coding and Auditing Services",
    excerpt: "We understand how crucial it is to report the correct diagnosis and procedural codes for clean claim…",
    intro: [
      "We understand how crucial it is to report the correct diagnosis and procedural codes for clean claim submission. Our team performs accurate coding in compliance with federal and state regulations designed to achieve high reimbursement while maintaining a low denial ratio.",
      "Through coding audits and educational webinars, our team of certified professional coders give healthcare providers regular insights into the constantly evolving medical coding landscape. Revocare maintains a proactive approach of knowledge transfer regarding new developments in coding nomenclature and helps providers remain current with regulatory changes."
    ],
    sections: [
      { h: "Our Medical Coding Services", list: [
        ["Ensuring Clean Claim Submission", "Our expert medical coding team scrubs each claim before submission to ensure that the claim has been coded properly."],
        ["Accurate and Timely Coding", "Our coders are well-versed in CPT, ICD-10-CM, and HCPCS codes."],
        ["Compliance Adherence", "We strictly adhere to HIPAA regulations and other industry standards."],
        ["Enhanced Revenue Cycle", "Accurate coding minimizes denials and accelerates payment processing."],
        ["Coding Expertise for a Vast Range of Specializations", "Covering Internal Medicine, Neurology, Orthopedics, Emergency Medicine, Cardiology, Pediatrics, Surgery, Radiology, and many others."],
      ]},
    ],
  },
  {
    slug: "analytics-reporting", nav: "Analytics & Reporting", icon: "chart",
    title: "Analytics & Reporting",
    tagline: "Leverage the power of data analytics and custom dashboards to assess your practice's performance and identify growth opportunities",
    excerpt: "In the fast-evolving landscape of healthcare, efficient and accurate medical billing holds the key to…",
    intro: [
      "In the fast-evolving landscape of healthcare, efficient and accurate medical billing holds the key to financial stability and operational success. Revocare positions analytics and custom dashboards as essential tools for medical practices seeking financial stability.",
      "Weekly, monthly, and quarterly customized reports help clients identify improvement areas and track business growth strategies."
    ],
    sections: [
      { h: "Core Components & Benefits", list: [
        ["Streamlined Data Visualization", "Custom dashboards condense complex metrics — from revenue breakdowns by procedure to claims denial reporting — into easy-to-understand visualizations."],
        ["Data-Driven Decision Making", "Real-time analytics enable providers to monitor revenue by healthcare provider and track claims denial trends."],
        ["Enhanced Revenue Optimization", "Granular tracking of revenue streams helps practices minimize revenue leakage and maximize financial returns."],
        ["Proactive Risk Management", "Comprehensive claims denial overviews enable near real-time performance monitoring to strengthen cash flow and compliance."],
        ["Client-Centric Approach", "We collaborate with clients to design personalized dashboards aligned with specific business objectives and reporting preferences."],
      ]},
    ],
  },
  {
    slug: "revenue-cycle-management", nav: "Revenue Cycle Management (RCM)", icon: "cycle",
    title: "Revenue Cycle Management (RCM)",
    tagline: "Optimize your revenue cycle with Revocare",
    excerpt: "At Revocare, we offer comprehensive revenue cycle management (RCM) services to streamline your practice's…",
    intro: [
      "Revocare delivers comprehensive revenue cycle management services designed to enhance financial operations and practice efficiency. Our expert team employs advanced technology and industry standards to optimize revenue cycles, improve cash flow, boost operational efficiency, and strengthen patient satisfaction.",
      "Revocare's management possesses over 50 years of executive experience from Fortune 20 companies including Meta, Microsoft, Verizon, and IBM. We provide customized weekly dashboards tracking financial performance, receivables status, provider efficiency metrics, improvement areas, and growth opportunities to support data-driven practice management."
    ],
    sections: [
      { h: "Services Offered", list: [
        ["Patient Registration", "Accurate intake from the very first touchpoint."],
        ["Insurance Verification", "Confirm eligibility and benefits up front."],
        ["Charge Capture", "Ensure every service rendered is billed."],
        ["Coding and Billing", "Compliant, accurate, and timely."],
        ["Payment Posting", "Reconciled with precision."],
        ["Denial Management", "Resolve and recover denied claims."],
        ["Follow-up", "Persistent pursuit of every dollar."],
        ["Account Receivable Management", "Keep aging balances under control."],
        ["Reporting and Analytics", "Full transparency into performance."],
      ]},
      { h: "Key Benefits", list: [
        ["Increased Revenue", "Capture more of what you earn."],
        ["Reduced Administrative Burden", "Lighten the load on your team."],
        ["Enhanced Cash Flow", "Predictable, faster payments."],
        ["Improved Patient Satisfaction", "A smoother financial experience for patients."],
        ["Enhanced Compliance", "Stay aligned with industry regulations."],
      ]},
    ],
  },
  {
    slug: "dental-billing", nav: "Dental Billing", icon: "tooth",
    title: "Dental Billing",
    tagline: "Premier Dental Billing Services",
    excerpt: "Revocare is a premier provider of dental billing services, offering a comprehensive range of solutions…",
    intro: [
      "Revocare is a premier provider of dental billing services, offering comprehensive solutions tailored to dental practice needs. We employ experienced billers and certified coders focused on optimizing revenue cycle management while allowing practices to concentrate on patient care."
    ],
    sections: [
      { h: "Our Dental Billing Services", list: [
        ["Claims Submission and Management", "Expert billers handle complete claims processing, ensuring accuracy and timely submission to insurers while tracking claims to minimize denials and maximize reimbursements."],
        ["Revenue Cycle Management", "We manage the entire cycle from insurance verification through payment posting and claim follow-up, providing regular reports and analysis for financial performance monitoring."],
        ["Coding Compliance", "Certified coders ensure procedures are accurately coded per industry standards, helping practices avoid compliance issues and revenue loss."],
        ["Accounts Receivable Management", "We monitor and manage receivables to reduce outstanding balances and improve cash flow, with detailed aging reports and collection recommendations."],
        ["Customized Reporting", "Custom dashboards and reports provide insights into key metrics including revenue by procedure type, provider performance, claims submissions, denials, and receivables aging."],
      ]},
      { h: "Benefits of Revocare's Dental Billing Services", list: [
        ["Increased Revenue", "Optimized processes lead to faster payments, reduced denials, and improved collections."],
        ["Time and Cost Savings", "Outsourcing enables practices to focus on patient care and growth."],
        ["Compliance Assurance", "Accurate coding reduces audit and penalty risk."],
        ["Enhanced Reporting and Analysis", "Data-driven insights support profitability improvements."],
        ["Dedicated Support", "Personalized assistance with dedicated account managers ensures prompt issue resolution."],
      ]},
    ],
  },
];

/* ---- Specialties (21) ---- */
const SPECIALTIES = [
  ["internal-medicine", "Internal Medicine", "stethoscope", "complex, multi-system internal medicine cases with precise E/M and chronic-care coding"],
  ["cardiology", "Cardiology", "heart", "high-volume cardiology procedures, diagnostics, and interventional coding"],
  ["assisted-living-facility", "Assisted Living Facility", "home", "long-term and assisted-living care with recurring service and care-plan billing"],
  ["emergency-medicine", "Emergency Medicine", "cross", "fast-paced emergency department encounters and critical-care coding"],
  ["ob-gyn", "OB/GYN", "baby", "obstetric global packages, gynecological procedures, and maternity billing"],
  ["hematology", "Hematology", "drop", "hematology infusions, lab diagnostics, and treatment-cycle billing"],
  ["oncology", "Oncology", "spark", "oncology drug administration, chemotherapy, and complex authorization workflows"],
  ["pulmonology", "Pulmonology", "lungs", "pulmonary function testing, sleep studies, and respiratory treatment billing"],
  ["mental-health", "Mental Health", "brain", "behavioral health, therapy time-based codes, and telehealth billing"],
  ["neurology", "Neurology", "brain", "neurology diagnostics, EEG/EMG studies, and chronic-condition management"],
  ["dental-healthcare", "Dental Healthcare", "tooth", "dental procedures, CDT coding, and dual medical-dental claims"],
  ["pediatrics", "Pediatrics", "baby", "pediatric wellness visits, immunizations, and developmental screenings"],
  ["urgent-care", "Urgent Care", "cross", "high-throughput urgent care visits and same-day procedure billing"],
  ["gastroenterology", "Gastroenterology", "stomach", "endoscopy, colonoscopy, and GI procedure coding"],
  ["physical-therapy", "Physical Therapy", "bone", "time-based therapy units, plan-of-care documentation, and rehab billing"],
  ["endocrinology", "Endocrinology", "pulse", "diabetes management, thyroid care, and hormone-therapy billing"],
  ["infectious-disease", "Infectious Disease", "microscope", "infectious disease consults, infusion therapy, and complex care coding"],
  ["nephrology", "Nephrology", "kidney", "dialysis billing, CKD management, and monthly capitation coding"],
  ["hepatology", "Hepatology", "flask", "liver-disease management, procedures, and specialty drug billing"],
  ["allergy-immunology", "Allergy & Immunology", "flask", "allergy testing, immunotherapy series, and serial-injection billing"],
  ["family-medicine", "Family Medicine", "user", "comprehensive family care, preventive visits, and chronic-care management"],
];

const TESTIMONIALS = [
  {
    quote: "Revocare made the credentialing process as easy and painless as it possibly could be. They now handle all of my insurance billing quickly, efficiently, and seamlessly through my EHR. On the rare occasion that I need to ask a question, I just e-mail my dedicated rep and he is always incredibly responsive and never hesitates to jump on a video call with me to walk me through anything that can't be explained easily through e-mail. I was so nervous about selecting a company to do my credentialing and billing, but Revocare makes me glad every day that I chose them as my service provider!",
    name: "Heili Lehr", role: "MA, LPC, NCC – Navigating Life and Loss PLLC", initials: "HL",
  },
  {
    quote: "Working with Revocare Services has been a total game-changer. They're always fast, reliable, and willing to go the extra mile to support both me and the providers I work with. Their professionalism, attention to detail, and clear communication make the billing process seamless and stress-free. I always feel supported and confident knowing they're handling things behind the scenes. Highly recommend!",
    name: "Jenna Vo", role: "Practice Partner", initials: "JV",
  },
];

const SITE = {
  name: "Revocare",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "info@revocares.com",
  tagline: "Streamline your medical billing processes with Revocare's experienced team and advanced technology, maximizing revenue through customizable solutions.",
};

module.exports = { ICONS, SERVICES, SPECIALTIES, TESTIMONIALS, SITE };
