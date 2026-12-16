import SectionHeading from '../components/SectionHeading';

const sections = [
  {
    heading: '1. Information We Collect',
    body: [
      'indiWAY (The Software Company) collects information you provide directly through our website, such as your name, email address, phone number, company details and project descriptions submitted through our contact or enquiry forms.',
      'We also automatically collect limited technical information — such as browser type, device type, pages visited and approximate location derived from IP address — to help us understand how visitors use our site and improve its performance.',
    ],
  },
  {
    heading: '2. How We Use Your Information',
    body: [
      'We use the information we collect to respond to your enquiries, prepare proposals and estimates, deliver and improve our services, send occasional project-related communications, and comply with legal obligations.',
      'We do not sell, rent or trade your personal information to third parties. We share data only with trusted service providers who help us operate this website and communicate with you, under confidentiality obligations.',
    ],
  },
  {
    heading: '3. Cookies & Analytics',
    body: [
      'This website may use cookies and similar technologies to remember your preferences and to gather aggregated, anonymized analytics about site traffic. You can control or disable cookies through your browser settings; doing so will not prevent you from browsing the site.',
    ],
  },
  {
    heading: '4. Data Retention & Security',
    body: [
      'We retain enquiry information only as long as needed to fulfil the purposes described in this policy or as required by law. We apply industry-standard technical and organizational safeguards — including encrypted connections (HTTPS) and access controls — to protect your data against unauthorized access, alteration or disclosure.',
    ],
  },
  {
    heading: '5. Your Rights',
    body: [
      'You may request access to, correction of, or deletion of the personal information we hold about you at any time by writing to us. We will respond to verified requests within a reasonable timeframe and in accordance with applicable data protection laws.',
    ],
  },
  {
    heading: '6. Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time. Material changes will be posted on this page with a revised “last updated” date. Continued use of the website after changes are posted constitutes acceptance of the updated policy.',
    ],
  },
  {
    heading: '7. Contact Us',
    body: [
      'If you have questions about this Privacy Policy or how we handle your data, please contact us at info@indiwaysofttech.com or via our Contact page.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <section className="bg-surface-pearl pb-20 pt-32 lg:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="Legal" title="Privacy Policy" align="left" />
        <p className="mt-4 text-sm text-brand-steel">Last updated: December 2024</p>

        <div className="mt-10 flex flex-col gap-8 rounded-3xl border border-surface-border bg-surface-white p-8 shadow-sm sm:p-10">
          <p className="text-sm leading-relaxed text-surface-charcoal/80">
            This Privacy Policy explains how indiWAY (The Software Company) (“we”, “us”, “our”) collects, uses and
            protects information gathered through www.indiwaysofttech.com.
          </p>
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-lg font-bold text-surface-charcoal">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-3 text-sm leading-relaxed text-surface-charcoal/80">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
