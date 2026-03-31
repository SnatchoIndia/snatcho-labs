import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const handleLinkClick = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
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
                            <a href="mailto:snatcholabs@snatchoindia.com">snatcholabs@snatchoindia.com</a>
                        </div>
                        <div className="contact-item">
                            <svg className="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>Navi Mumbai, India</span>
                        </div>
                    </div>
                </div>

                {/* Middle Sections */}
                <div className="footer-links">
                    <div className="footer-column">
                        <h3>Services</h3>
                        <ul>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">CTO as a Service</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">ERP Development</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">Web Development</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">AI Integration</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">Hosting & Infra</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">Custom Software</button></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Company</h3>
                        <ul>
                            <li><button onClick={(e) => handleLinkClick(e, 'services')} className="footer-link-btn">Services</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'founder-program')} className="footer-link-btn">Founder Program</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'enterprise')} className="footer-link-btn">Enterprise</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'founder-program')} className="footer-link-btn">Pricing</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'faq')} className="footer-link-btn">FAQ</button></li>
                            <li><button onClick={(e) => handleLinkClick(e, 'about')} className="footer-link-btn">About</button></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <div className="footer-copyright">
                        <p>© 2026 Snatcho. All rights reserved.</p>
                        <span className="separator">·</span>
                        <p>Technology partner for the next generation of startups.</p>
                    </div>

                    <div className="footer-legal">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
