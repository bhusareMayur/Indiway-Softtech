import SectionHeading from '../components/SectionHeading';

const sections = [
  {
    heading: '1. Acceptance of Terms',
    body: [
      'By accessing or using the indiWAY (The Software Company) website (www.indiwaysofttech.com), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, please do not use the website.',
    ],
  },
  {
    heading: '2. Services Overview',
    body: [
      'indiWAY provides software development, website development, web and mobile application engineering, and customized software solutions under individually negotiated statements of work or agreements.',
      'Nothing on this website constitutes a binding offer. All project scopes, timelines and prices are established exclusively through written agreements signed by both parties.',
    ],
  },
  {
    heading: '3. Intellectual Property',
    body: [
      'All content on this website — including text, graphics, logos and design — is the property of indiWAY (The Software Company) or its licensors and is protected by applicable intellectual property laws.',
      'Unless otherwise agreed in a signed engagement agreement, upon full payment, clients receive full ownership of custom source code, designs and documentation produced for their specific project.',
    ],
  },
  {
    heading: '4. Acceptable Use',
    body: [
      'You agree not to use this website in any way that is unlawful, harmful, fraudulent or that could damage, disable or impair the site or interfere with other visitors’ use of it. Attempting to gain unauthorized access to any part of the website or its related systems is strictly prohibited.',
    ],
  },
  {
    heading: '5. Quotes, Payments & Engagements',
    body: [
      'Estimates shared through the website or during discussions are indicative and non-binding until a formal proposal is accepted. Payment terms, milestones and deliverables are governed by the applicable signed agreement or statement of work.',
    ],
  },
  {
    heading: '6. Limitation of Liability',
    body: [
      'The website and its content are provided “as is” without warranties of any kind. To the maximum extent permitted by law, indiWAY shall not be liable for any indirect, incidental or consequential damages arising from the use of, or inability to use, this website or its content.',
    ],
  },
  {
    heading: '7. Governing Law',
    body: [
      'These terms are governed by the laws of India, and the courts of Ahilyanagar / Pune, Maharashtra shall have jurisdiction over any disputes arising in connection with these terms or the use of this website.',
    ],
  },
  {
    heading: '8. Contact',
    body: ['Questions about these Terms of Service can be sent to info@indiwaysofttech.com or via our Contact page.'],
  },
];

export default function Terms() {
  return (
    <section className="bg-surface-pearl pb-20 pt-32 lg:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="Legal" title="Terms of Service" align="left" />
        <p className="mt-4 text-sm text-brand-steel">Last updated: December 2024</p>

        <div className="mt-10 flex flex-col gap-8 rounded-3xl border border-surface-border bg-surface-white p-8 shadow-sm sm:p-10">
          <p className="text-sm leading-relaxed text-surface-charcoal/80">
            These Terms of Service govern your use of the indiWAY (The Software Company) website
            (www.indiwaysofttech.com).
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
