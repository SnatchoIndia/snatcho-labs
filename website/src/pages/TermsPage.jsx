import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, SpecLabel, Badge } from '../components/ui';
import { SITE_CONFIG } from '../data/site';
import './LegalPage.css';

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Website Scope & Acceptance',
    body: [
      'By accessing https://labs.snatchoindia.com, you agree to use this website solely for lawful informational and business enquiry purposes related to Snatcho Labs technology services.',
    ],
  },
  {
    id: 'proposals',
    title: '2. Enquiries, Scoping & Master Agreements',
    body: [
      'Information published on this website describes Snatcho Labs engineering capabilities and does not constitute a binding commercial offer, fixed-price quote, or SLA guarantee.',
      'All paid software engineering, consulting, maintenance, or advisory engagements are governed exclusively by separately executed written proposals, Statements of Work (SOW), and Non-Disclosure Agreements (NDA).',
    ],
  },
  {
    id: 'ip',
    title: '3. Intellectual Property',
    body: [
      'Unless otherwise agreed in a signed client contract, website content, architectural diagrams, branding, and source materials published on this site belong to Snatcho Labs.',
      'Ownership and licensing of custom software deliverables built for clients are defined explicitly in each engagement agreement.',
    ],
  },
  {
    id: 'acceptable-use',
    title: '4. Acceptable Use',
    body: [
      'You agree not to submit automated spam, malicious payloads, or unauthorized scraping/stress traffic against this website or its /api/contact endpoint.',
    ],
  },
  {
    id: 'liability',
    title: '5. Disclaimers & Limitation of Liability',
    body: [
      'Website materials are provided on an "as-is" informational basis without implied warranties. To the fullest extent permitted by applicable law, Snatcho Labs shall not be liable for indirect or consequential damages arising from website availability or informational reliance.',
    ],
  },
  {
    id: 'contact',
    title: '6. Contact & Governing Law',
    body: [
      `Questions regarding these Terms may be directed to ${SITE_CONFIG.email}. Applicable governing law and registered entity details should be finalized following formal legal review.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <Layout>
      <PageMeta
        title="Terms of Service"
        description="Snatcho Labs website terms of service (draft pending formal legal review)."
        path="/terms"
        noindex
      />

      <PageFrame>
        <Section surface="obsidian" spacing="default">
          <div className="sub-hero">
            <div className="legal-badge-row">
              <SpecLabel tone="accent">GOVERNANCE // TERMS</SpecLabel>
              <Badge variant="warning">Draft — Pending Legal Review</Badge>
            </div>
            <Heading level={1} size="display">
              Terms of Service
            </Heading>
            <Text variant="lead">
              Website usage terms and engagement boundaries for Snatcho Labs.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default" container="narrow">
          <Surface variant="tinted" padding="md" className="legal-notice">
            <SpecLabel tone="accent">DOCUMENT STATUS</SpecLabel>
            <p>
              This Terms of Service document is a Snatcho Labs-specific draft pending formal review
              by legal counsel. Registered legal entity details are intentionally omitted until
              confirmed by the business owner.
            </p>
          </Surface>

          <nav className="legal-toc" aria-label="Terms of service sections">
            <SpecLabel tone="muted">CONTENTS</SpecLabel>
            <ul>
              {TERMS_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="legal-sections">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="legal-section">
                <Heading level={2} size="h3">
                  {sec.title}
                </Heading>
                {sec.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </section>
            ))}
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
