import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, SpecLabel, Badge } from '../components/ui';
import { SITE_CONFIG } from '../data/site';
import './LegalPage.css';

const SECTIONS = [
  {
    id: 'overview',
    title: '1. Scope of This Privacy Notice',
    body: [
      'This Privacy Policy applies exclusively to the Snatcho Labs website (https://labs.snatchoindia.com) and business-to-business technology consulting, software engineering, and scoping enquiries submitted to Snatcho Labs.',
      'It does not govern separate consumer applications or unrelated websites.',
    ],
  },
  {
    id: 'collection',
    title: '2. Information We Collect',
    body: [
      'When you submit an enquiry through our Contact page or communicate via email, we collect only the details you voluntarily provide: full name, business email address, optional company name, service of interest, project description, and optional budget/timeline preferences.',
      'Our static edge infrastructure may record standard technical request metadata (such as IP address, browser user-agent, and request timestamps) required for security, DDoS mitigation, and rate limiting.',
    ],
  },
  {
    id: 'use',
    title: '3. How We Use Information',
    body: [
      'Submitted enquiry information is used strictly to evaluate your project requirements, respond to your request, prepare technical scoping proposals, and maintain security/abuse protections on our contact endpoint.',
      'We do not sell, rent, or trade prospect contact information to third-party data brokers or advertisers.',
    ],
  },
  {
    id: 'processors',
    title: '4. Infrastructure, Analytics & Service Providers',
    body: [
      'To deliver our website and process enquiry emails securely, limited technical and enquiry data may be processed by Cloudflare (static website hosting via Cloudflare Pages, edge proxy, Worker runtime, and rate limiting), Google Cloud Platform (ephemeral processing for the MIS Tool API, with uploaded files deleted after 30 minutes or immediately on request), and Resend (transactional enquiry email delivery).',
      'We use Microsoft Clarity to understand aggregated usability patterns across public pages (such as scroll depth and click interactions). Sensitive form inputs and the entire MIS Tool workspace (uploads, column mappings, and generated reports) are explicitly masked and are not recorded as session content.',
    ],
  },
  {
    id: 'retention',
    title: '5. Retention & Security Measures',
    body: [
      'We retain enquiry correspondence only for as long as reasonably necessary to handle your scoping request, maintain business records, or satisfy applicable legal obligations.',
      'All form submissions are validated server-side, transported over HTTPS, and transmitted without exposing sensitive credentials in client-side code.',
    ],
  },
  {
    id: 'rights',
    title: '6. Your Rights & Contact',
    body: [
      `You may request access, correction, or deletion of personal information you have submitted to Snatcho Labs by writing to ${SITE_CONFIG.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Layout>
      <PageMeta
        title="Privacy Policy"
        description="Snatcho Labs B2B website and enquiry privacy notice (draft pending formal legal review)."
        path="/privacy"
        noindex
      />

      <PageFrame>
        <Section surface="obsidian" spacing="default">
          <div className="sub-hero">
            <div className="legal-badge-row">
              <SpecLabel tone="accent">GOVERNANCE // PRIVACY</SpecLabel>
              <Badge variant="warning">Draft — Pending Legal Review</Badge>
            </div>
            <Heading level={1} size="display">
              Privacy Policy
            </Heading>
            <Text variant="lead">
              How Snatcho Labs handles business enquiry information submitted through{' '}
              {SITE_CONFIG.domain}.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default" container="narrow">
          <Surface variant="tinted" padding="md" className="legal-notice">
            <SpecLabel tone="accent">DOCUMENT STATUS</SpecLabel>
            <p>
              This document is a Snatcho Labs-specific draft prepared to replace legacy consumer-app
              text and requires formal review by qualified legal counsel prior to final compliance
              sign-off. Verified registered entity details should be confirmed by the business owner
              before publication.
            </p>
          </Surface>

          <nav className="legal-toc" aria-label="Privacy policy sections">
            <SpecLabel tone="muted">CONTENTS</SpecLabel>
            <ul>
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="legal-sections">
            {SECTIONS.map((sec) => (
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
