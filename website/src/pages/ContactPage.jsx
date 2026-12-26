import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame } from '../components/motion/MotionPrimitives';
import {
  Section,
  Surface,
  Heading,
  Text,
  SpecLabel,
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
} from '../components/ui';
import { SITE_CONFIG } from '../data/site';
import './ContactPage.css';

const SERVICE_OPTIONS = [
  { value: 'custom-software-mvp', label: 'Custom Software & Product Engineering' },
  { value: 'web-saas', label: 'Websites, Web Apps & SaaS' },
  { value: 'erp-crm-integrations', label: 'Enterprise Systems, ERP, CRM & APIs' },
  { value: 'ai-automation', label: 'AI & Workflow Automation' },
  { value: 'cloud-devops', label: 'Cloud Infrastructure & Architecture' },
  { value: 'fractional-cto', label: 'Fractional CTO & Tech Consulting' },
];

const BUDGET_OPTIONS = [
  { value: '', label: 'Prefer to discuss during scoping (Optional)' },
  { value: 'early-mvp', label: 'Early-stage / MVP scoping' },
  { value: 'growth-build', label: 'Mid-scale web or operational system' },
  { value: 'enterprise-scope', label: 'Multi-module enterprise / integration build' },
  { value: 'advisory', label: 'Ongoing advisory / fractional CTO' },
];

const TIMELINE_OPTIONS = [
  { value: '', label: 'Flexible / Exploring options (Optional)' },
  { value: 'immediate', label: 'Immediate (within 2-4 weeks)' },
  { value: 'this-quarter', label: 'This quarter (1-3 months)' },
  { value: 'next-quarter', label: 'Planning ahead (3+ months)' },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  company: '',
  service: 'custom-software-mvp',
  description: '',
  budget: '',
  timeline: '',
  consent: false,
  companyWebsite: '', // Honeypot field (must stay empty)
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (!values.service) {
    errors.service = 'Please select the primary capability you are enquiring about.';
  }
  if (!values.description.trim() || values.description.trim().length < 20) {
    errors.description = 'Please describe your requirements in at least 20 characters.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm consent so Snatcho Labs can respond to your enquiry.';
  }
  return errors;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const track = searchParams.get('track');
    if (!track) return;

    if (track === 'enterprise' || track === 'erp-crm-integrations') {
      setForm((prev) => ({ ...prev, service: 'erp-crm-integrations' }));
    } else if (track === 'startup' || track === 'custom-software-mvp') {
      setForm((prev) => ({ ...prev, service: 'custom-software-mvp' }));
    } else if (track === 'web-saas') {
      setForm((prev) => ({ ...prev, service: 'web-saas' }));
    } else if (track === 'ai-automation') {
      setForm((prev) => ({ ...prev, service: 'ai-automation' }));
    } else if (track === 'cloud-devops') {
      setForm((prev) => ({ ...prev, service: 'cloud-devops' }));
    } else if (
      track === 'fractional-cto' ||
      track === 'founder-basic' ||
      track === 'founder-standard' ||
      track === 'founder-premium'
    ) {
      setForm((prev) => ({ ...prev, service: 'fractional-cto', budget: 'advisory' }));
    }
  }, [searchParams]);

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          service: form.service,
          description: form.description.trim(),
          budget: form.budget,
          timeline: form.timeline,
          consent: form.consent,
          companyWebsite: form.companyWebsite,
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setErrors(payload.fieldErrors);
        }
        setStatus({
          type: 'error',
          message:
            payload?.message ||
            `We could not deliver your enquiry automatically right now. Please email ${SITE_CONFIG.email} directly.`,
        });
        return;
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message:
          payload.message ||
          "Thank you for reaching out. Your enquiry has been received and our team will reply shortly.",
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to reach the enquiry service right now. Please email ${SITE_CONFIG.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageMeta
        title="Contact & Technical Scoping"
        description="Start a project or request a technical scoping conversation with Snatcho Labs."
        path="/contact"
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="sub-hero">
            <SpecLabel tone="accent">Free 20-Minute Consultation</SpecLabel>
            <Heading level={1} size="display">
              Tell us what you are building or trying to solve.
            </Heading>
            <Text variant="lead">
              No technical jargon required. Share your idea, website need, or operational
              bottleneck—and we will reply with practical options and clear pricing steps.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="contact-layout">
            <Surface variant="outlined" padding="lg" className="contact-form-card">
              <form className="contact-form" data-clarity-mask="true" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__honeypot" aria-hidden="true">
                  <label htmlFor="companyWebsite">Leave this field empty</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={handleChange('companyWebsite')}
                  />
                </div>

                <div className="contact-form__row">
                  <Input
                    label="Full name"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Aarav Mehta…"
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                    error={errors.fullName}
                    required
                  />
                  <Input
                    label="Business email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="name@company.com…"
                    value={form.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    required
                  />
                </div>

                <div className="contact-form__row">
                  <Input
                    label="Company or organization (Optional)"
                    name="company"
                    autoComplete="organization"
                    placeholder="Acme Technologies…"
                    value={form.company}
                    onChange={handleChange('company')}
                  />
                  <Select
                    label="Service of interest"
                    name="service"
                    value={form.service}
                    onChange={handleChange('service')}
                    options={SERVICE_OPTIONS}
                    error={errors.service}
                    required
                  />
                </div>

                <Textarea
                  label="Project description"
                  name="description"
                  rows={5}
                  placeholder="Briefly describe what you are building, your current system context, and key technical priorities…"
                  value={form.description}
                  onChange={handleChange('description')}
                  error={errors.description}
                  hint="Minimum 20 characters. Please avoid sharing passwords or confidential credentials here."
                  required
                />

                <div className="contact-form__row">
                  <Select
                    label="Project scope / budget context (Optional)"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange('budget')}
                    options={BUDGET_OPTIONS}
                  />
                  <Select
                    label="Target timeline (Optional)"
                    name="timeline"
                    value={form.timeline}
                    onChange={handleChange('timeline')}
                    options={TIMELINE_OPTIONS}
                  />
                </div>

                <Checkbox
                  label={
                    <>
                      I consent to Snatcho Labs processing this enquiry to respond to my request, as
                      described in the <Link to="/privacy">Privacy Policy</Link>.
                    </>
                  }
                  checked={form.consent}
                  onChange={handleChange('consent')}
                  error={errors.consent}
                  required
                />

                {status.type !== 'idle' && (
                  <div
                    role={status.type === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`contact-status contact-status--${status.type}`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={18} aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="contact-form__actions">
                  <Button
                    type="submit"
                    variant="emerald"
                    size="lg"
                    loading={isSubmitting}
                    rightIcon={<ArrowRight size={16} />}
                  >
                    {isSubmitting ? 'Sending Enquiry…' : 'Send Technical Enquiry'}
                  </Button>
                </div>
              </form>
            </Surface>

            <aside className="contact-aside">
              <Surface variant="dark" padding="lg" className="contact-aside__card">
                <SpecLabel tone="accent">DIRECT CHANNELS</SpecLabel>
                <Heading level={2} size="h3">
                  Prefer direct email?
                </Heading>
                <Text variant="small">
                  If you already have an architecture brief or NDA ready, reach our engineering desk
                  directly.
                </Text>
                <div className="contact-aside__items">
                  <a href={`mailto:${SITE_CONFIG.email}`} className="contact-aside__item">
                    <Mail size={16} aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <div className="contact-aside__item">
                    <MapPin size={16} aria-hidden="true" />
                    <span>{SITE_CONFIG.location} (Remote-first globally)</span>
                  </div>
                </div>
              </Surface>

              <Surface variant="tinted" padding="lg" className="contact-aside__card">
                <div className="contact-aside__shield">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <SpecLabel tone="accent">CONFIDENTIALITY</SpecLabel>
                </div>
                <Heading level={3} size="h4">
                  NDA &amp; Scoping Discipline
                </Heading>
                <Text variant="small">
                  Your enquiry is routed privately to {SITE_CONFIG.email}. Mutual NDAs can be
                  executed prior to sharing proprietary codebase or workflow details.
                </Text>
              </Surface>
            </aside>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
