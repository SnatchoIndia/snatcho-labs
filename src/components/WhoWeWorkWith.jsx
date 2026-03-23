import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Calculator, Store, TrendingUp, Users, GraduationCap } from 'lucide-react';
import './WhoWeWorkWith.css';

const categories = [
  {
    icon: Rocket,
    title: 'Founders & Startups',
    colorClass: 'www-bg-green',
    items: ['Student founders', 'Early stage startups', 'Incubated startups', 'Bootstrap founders', 'SaaS founders', 'Non-technical founders'],
  },
  {
    icon: Calculator,
    title: 'Professional Firms',
    colorClass: 'www-bg-blue',
    items: ['CA firms', 'Financial consultants', 'Law firms', 'Business consultants', 'Asset managers'],
  },
  {
    icon: Store,
    title: 'Businesses',
    colorClass: 'www-bg-orange',
    items: ['Service businesses', 'E-commerce brands', 'Retail businesses', 'Logistics companies', 'D2C brands', 'Manufacturing'],
  },
  {
    icon: TrendingUp,
    title: 'Growth Companies',
    colorClass: 'www-bg-violet',
    items: ['Scaling startups', 'Tech-enabled businesses', 'Companies digitizing operations', 'Businesses needing automation'],
  },
  {
    icon: Users,
    title: 'Partners & Agencies',
    colorClass: 'www-bg-pink',
    items: ['Agencies needing tech execution', 'Hardware solution providers', 'IT service companies', 'Marketing agencies', 'Consultants needing tech partners'],
  },
  {
    icon: GraduationCap,
    title: 'Organisations',
    colorClass: 'www-bg-cyan',
    items: ['Educational institutions', 'Startup communities', 'Incubators', 'Student organisations'],
  },
];

export default function WhoWeWorkWith() {
  return (
    <section className="www-section">
      <div className="www-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="www-header"
        >
          <p className="www-overline">Who we work with</p>
          <h2 className="www-title">
            Built for founders, businesses and organisations.
          </h2>
          <p className="www-subtitle">
            We work with founders, businesses and organisations that want reliable technology partners.
          </p>
        </motion.div>

        <div className="www-grid">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="www-card"
            >
              <div className={`www-icon-box ${cat.colorClass}`}>
                <cat.icon size={20} className="text-white" />
              </div>
              <h3 className="www-card-title">{cat.title}</h3>
              <div className="www-items-list">
                {cat.items.map((item, i) => (
                  <div key={i} className="www-item-row">
                    <span className="www-dot" />
                    <span className="www-item-text">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}