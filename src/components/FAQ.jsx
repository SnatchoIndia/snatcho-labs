import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import './FAQ.css';

const faqCategories = [
  {
    category: 'General',
    questions: [
      { q: 'What exactly does Snatcho Labs do?', a: 'Snatcho Labs helps startups and businesses design, build and scale technology systems — from websites and ERPs to AI solutions and CTO guidance.' },
      { q: 'Are you a development agency?', a: 'No. We position ourselves as a technology partner. We focus on long-term scalable solutions rather than just project delivery.' },
      { q: 'Who should work with Snatcho Labs?', a: 'Anyone building a startup, scaling a business or needing reliable technology execution.' },
      { q: 'Do you build custom solutions?', a: 'Yes. All enterprise solutions are custom designed based on business requirements.' },
      { q: 'Can you work remotely?', a: 'Yes. Most of our work is remote and location independent. We also work internationally, depending on project scope and feasibility.' },
    ],
  },
  {
    category: 'Founder Program',
    questions: [
      { q: 'Is the ₹999 plan really enough?', a: 'Yes. It gives early founders access to professional tech guidance at a startup-friendly cost. Custom development is quoted separately.' },
      { q: 'Who is eligible for Founder Program?', a: 'Student founders, early startups, bootstrap founders, and pre-revenue startups. If you are building something, you are eligible.' },
      { q: 'Can I cancel anytime?', a: 'Yes. Founder plans have no lock-in contracts and can be cancelled anytime. We earn your business every month.' },
      { q: 'Do you build products in the founder plan?', a: 'Founder plans include guidance, consulting and setup assistance. Full product builds are separate projects quoted based on scope.' },
      { q: 'Why is the Founder Program priced affordably?', a: 'Because early founders need access to the right technical direction to avoid expensive mistakes later. We subsidise pricing for early-stage founders.' },
    ],
  },
  {
    category: 'Enterprise Services',
    questions: [
      { q: 'Do you work with corporates?', a: 'Yes. We work with startups, SMEs and corporates needing scalable technology systems.' },
      { q: 'How do you price enterprise projects?', a: 'Pricing depends on scope, complexity, timeline and integrations. We always suggest the most cost-efficient architecture.' },
      { q: 'Do you sign NDAs?', a: 'Yes. Confidentiality and data protection are taken seriously. NDAs are signed before any detailed discussions.' },
      { q: 'Do you provide long-term support?', a: 'Yes. Maintenance and support plans are available after project completion.' },
    ],
  },
  {
    category: 'Pricing & Process',
    questions: [
      { q: 'Why are your prices lower than many agencies?', a: 'Because we optimise architecture and avoid unnecessary development instead of inflating scope.' },
      { q: 'Do you provide free consultation?', a: 'Yes. First consultation is 100% free to understand your requirements and recommend the best approach.' },
      { q: 'How do we start working with you?', a: 'Simple: Consultation → Requirement discussion → Proposal → Execution. Book a free consultation to get started.' },
    ],
  },
];

export default function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        className="faq-question-btn"
        onClick={() => setOpen(!open)}
      >
        <span className="faq-question-text">{q}</span>
        <ChevronDown size={16} className={`faq-chevron ${open ? 'is-open' : ''}`} />
      </button>
      {open && (
        <div className="faq-answer">
          {a}
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState('General');
  const active = faqCategories.find((c) => c.category === activeCategory);

  const scrollToBooking = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="faq-header"
        >
          <p className="faq-overline">FAQ</p>
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-subtitle">Everything you need to know about working with Snatcho Labs.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Category Tabs */}
          <div className="faq-tabs">
            {faqCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                className={`faq-tab-btn ${activeCategory === cat.category ? 'active' : ''}`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Question List */}
          <div className="faq-list">
            {active.questions.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="faq-cta"
        >
          <h3 className="faq-cta-title">Still have questions?</h3>
          <p className="faq-cta-desc">
            Book a free consultation and we'll help you understand the best tech approach for your startup or business.
          </p>
          <button onClick={scrollToBooking} className="faq-cta-btn">
            Book Free Consultation
            <ArrowRight size={16} className="faq-cta-arrow" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}