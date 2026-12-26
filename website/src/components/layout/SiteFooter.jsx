import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import { SpecLabel } from '../ui';
import './SiteFooter.css';

export function SiteFooter() {
  return (
    <footer className="sl-footer" data-surface="dark">
      <div className="sl-footer__inner">
        <div className="sl-footer__grid">
          <div className="sl-footer__brand">
            <Link to="/" aria-label="Snatcho Labs home" className="sl-footer__logo-link">
              <img
                src="/assets/snatcho-labs-dark.png"
                alt="Snatcho Labs"
                width="165"
                height="36"
                className="sl-footer__logo"
              />
            </Link>
            <p className="sl-footer__summary">
              Engineering-led technology partner helping startups and established businesses architect,
              build, automate, and scale reliable digital systems.
            </p>
            <div className="sl-footer__meta">
              <a href={`mailto:${SITE_CONFIG.email}`} className="sl-footer__contact">
                <Mail size={16} aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <div className="sl-footer__contact">
                <MapPin size={16} aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          <div className="sl-footer__columns">
            <div className="sl-footer__col">
              <SpecLabel as="h3" tone="accent" className="sl-footer__col-title">
                CAPABILITIES
              </SpecLabel>
              <ul>
                <li>
                  <Link to="/services#product-engineering">Product Engineering</Link>
                </li>
                <li>
                  <Link to="/services#web-saas">Web Apps &amp; SaaS</Link>
                </li>
                <li>
                  <Link to="/services#enterprise-systems">ERP, CRM &amp; Integrations</Link>
                </li>
                <li>
                  <Link to="/services#ai-automation">AI &amp; Automation</Link>
                </li>
                <li>
                  <Link to="/services#cloud-devops">Cloud &amp; DevOps</Link>
                </li>
                <li>
                  <Link to="/services#fractional-cto">Fractional CTO</Link>
                </li>
              </ul>
            </div>

            <div className="sl-footer__col">
              <SpecLabel as="h3" tone="accent" className="sl-footer__col-title">
                COMPANY
              </SpecLabel>
              <ul>
                <li>
                  <Link to="/pricing">Pricing &amp; Plans</Link>
                </li>
                <li>
                  <Link to="/insights">Snatcho Labs Insights</Link>
                </li>
                <li>
                  <Link to="/approach">Engineering Approach</Link>
                </li>
                <li>
                  <Link to="/work">Work &amp; Architecture</Link>
                </li>
                <li>
                  <Link to="/products/analytics">MIS Tool</Link>
                </li>
                <li>
                  <Link to="/about">About Snatcho Labs</Link>
                </li>
                <li>
                  <Link to="/contact">Book Consultation</Link>
                </li>
              </ul>
            </div>

            <div className="sl-footer__col">
              <SpecLabel as="h3" tone="accent" className="sl-footer__col-title">
                GOVERNANCE
              </SpecLabel>
              <ul>
                <li>
                  <Link to="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms of Service</Link>
                </li>
                <li>
                  <a href="/sitemap.xml">XML Sitemap</a>
                </li>
                <li>
                  <a href="/llms.txt">llms.txt</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="sl-footer__bottom">
          <p className="sl-footer__copyright">
            © 2026 Snatcho Labs. Independent technology engineering &amp; advisory studio.
          </p>
          <div className="sl-footer__legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
