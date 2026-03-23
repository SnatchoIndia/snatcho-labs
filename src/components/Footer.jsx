import React from 'react';
import './Footer.css';
import TwitterIcon from '/assets/brand-x.svg';
import LinkedInIcon from '/assets/linkedin.svg';
import GitHubIcon from '/assets/github.svg';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Left Section */}
                <div className="footer-left">
                    <img src="/assets/snatcho-labs-dark.png" alt="Snatcho Labs" className="footer-logo" />
                    <p className="footer-description">
                        Your startup's tech team without hiring one. Technology partner for the next generation of startups. We help founders and businesses design, build and scale technology from idea to infrastructure.
                    </p>
                    <div className="footer-contact">
                        <div className="contact-item">
                            <svg className="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                            </svg>
                            <a href="mailto:hello@snatcholabs.com">hello@snatcholabs.com</a>
                        </div>
                        <div className="contact-item">
                            <svg className="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>India</span>
                        </div>
                    </div>
                </div>

                {/* Middle Sections */}
                <div className="footer-links">
                    <div className="footer-column">
                        <h3>Services</h3>
                        <ul>
                            <li><a href="#cto">CTO as a Service</a></li>
                            <li><a href="#erp">ERP Development</a></li>
                            <li><a href="#web">Web Development</a></li>
                            <li><a href="#ai">AI Integration</a></li>
                            <li><a href="#hosting">Hosting & Infra</a></li>
                            <li><a href="#software">Custom Software</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#founder">Founder Program</a></li>
                            <li><a href="#enterprise">Enterprise</a></li>
                            <li><a href="#pricing">Pricing</a></li>
                            <li><a href="#faq">FAQ</a></li>
                            <li><a href="#about">About</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <div className="footer-copyright">
                        <p>© 2026 Snatcho Labs. All rights reserved.</p>
                        <span className="separator">·</span>
                        <p>Technology partner for the next generation of startups.</p>
                    </div>

                    <div className="footer-legal">
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms">Terms</a>
                    </div>

                    <div className="footer-social">
                        <a href="#twitter" className="social-icon">
                            <img src={TwitterIcon} alt="Twitter" />
                        </a>
                        <a href="#linkedin" className="social-icon">
                            <img src={LinkedInIcon} alt="LinkedIn" />
                        </a>
                        <a href="#github" className="social-icon">
                            <img src={GitHubIcon} alt="GitHub" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
