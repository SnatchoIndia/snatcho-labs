import { motion } from 'framer-motion';
import { Heart, Target, Eye, Lightbulb, Users, Shield } from 'lucide-react';
import './About.css';

const blocks = [
  {
    icon: Heart,
    label: 'Our Mission',
    title: 'Make high-quality technology accessible.',
    description: 'To make high-quality technology execution accessible to startups and businesses without enterprise-level costs. Practical solutions. Cost-efficient architecture. Long-term scalability. Founder-first thinking.',
    bgClass: 'bg-rose',
    borderClass: 'border-rose',
  },
  {
    icon: Eye,
    label: 'Our Vision',
    title: 'The intelligence layer for commerce.',
    description: 'Snatcho Labs is part of the Snatcho ecosystem, where we aim to build the intelligence layer for commerce and support the next generation of technology startups.',
    bgClass: 'bg-blue',
    borderClass: 'border-blue',
  },
  {
    icon: Target,
    label: 'Our Philosophy',
    title: 'Technology should be practical.',
    description: 'Reliable. Scalable. Cost-efficient. Founder-friendly. Not complicated. Not overpriced. Not confusing. We build systems with clarity and purpose — not buzzwords.',
    bgClass: 'bg-green',
    borderClass: 'border-green',
  },
  {
    icon: Users,
    label: 'Founder Mindset',
    title: 'Builders first. Consultants second.',
    description: 'Unlike traditional agencies, we think like operators. We don\'t just build software. We help you decide what to build, avoid expensive mistakes, choose the right technology, and build scalable systems.',
    bgClass: 'bg-violet',
    borderClass: 'border-violet',
  },
];

const promises = [
  'Clear communication',
  'Transparent pricing',
  'Realistic timelines',
  'Practical solutions',
  'No buzzwords',
  'No unnecessary complexity',
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-header"
        >
          <p className="about-label">About Snatcho Labs</p>
          <h2 className="about-title">
            Building the technology behind tomorrow's startups.
          </h2>
        </motion.div>

        {/* Origin story */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="origin-story"
        >
          <p className="origin-text">
            Snatcho Labs was created with a simple belief: <strong>great ideas should not fail because of bad technology decisions.</strong>
          </p>
          <p className="origin-subtext">
            Many founders struggle because they cannot afford experienced technical leadership early. Businesses struggle because agencies focus on billing hours instead of building scalable systems. Snatcho Labs was built to change that — born while building Snatcho, our own technology product.
          </p>
        </motion.div>

        {/* Blocks grid */}
        <div className="blocks-grid">
          {blocks.map((block, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`block-card ${block.bgClass} ${block.borderClass}`}
            >
              <div className="block-icon-wrapper">
                <block.icon className="block-icon" />
              </div>
              <p className="block-label">{block.label}</p>
              <h3 className="block-title">{block.title}</h3>
              <p className="block-description">{block.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Promise + What makes us different */}
        <div className="promise-section">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="promise-card"
          >
            <div className="promise-header">
              <div className="promise-icon-wrapper">
                <Shield className="promise-icon" />
              </div>
              <h3 className="promise-title">Our Promise</h3>
            </div>
            <div className="promise-list">
              {promises.map((promise, i) => (
                <div key={i} className="promise-item">
                  <div className="promise-dot" />
                  <span className="promise-text">{promise}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="difference-card"
          >
            <div className="difference-bg" />
            <div className="difference-content">
              <div className="difference-header">
                <div className="difference-icon-wrapper">
                  <Lightbulb className="difference-icon" />
                </div>
                <h3 className="difference-title">What Makes Us Different</h3>
              </div>
              <p className="difference-description">
                Snatcho Labs combines startup thinking, technology expertise, cost efficiency, and a long-term partnership mindset.
              </p>
              <div className="difference-lines">
                {['We don\'t chase projects.', 'We build relationships.', 'We are builders first.', 'Consultants second.'].map((line, i) => (
                  <p key={i} className={`difference-line ${i % 2 === 0 ? 'line-neutral' : 'line-accent'}`}>{line}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}