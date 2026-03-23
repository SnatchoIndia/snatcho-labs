import React from 'react';
import './Hero.css';

const Hero = () => {
    const handlePrimaryClick = () => {
        console.log('Book Free Tech Consultation clicked');
        // Add your booking flow here
    };

    const handleSecondaryClick = () => {
        console.log('Explore Founder Plans clicked');
        // Add your founder plans flow here
    };

    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-left">
                    {/* Badge */}
                    <div className="badge">
                    <svg className="badge-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                        <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Founder-led tech execution studio</span>
                </div>

                {/* Main Heading */}
                <h1 className="hero-title">
                    Your Startup's Tech Team.
                    <span className="highlight">Without Hiring One.</span>
                </h1>

                {/* Description */}
                <p className="hero-description">
                    We help founders and businesses design, build and scale technology — from idea to infrastructure. From websites and ERPs to AI automation and CTO guidance.
                </p>

                {/* Benefits Grid */}
                <div className="benefits-grid">
                    <div className="benefit-item">
                        <svg className="benefit-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                            <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Build the right product</span>
                    </div>
                    <div className="benefit-item">
                        <svg className="benefit-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                            <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Avoid expensive rebuilds</span>
                    </div>
                    <div className="benefit-item">
                        <svg className="benefit-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                            <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Launch faster</span>
                    </div>
                    <div className="benefit-item">
                        <svg className="benefit-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                            <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Stay within budget</span>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="hero-buttons">
                    <button className="btn-primary" onClick={handlePrimaryClick}>
                        Book Free Consultation
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <button className="btn-secondary" onClick={handleSecondaryClick}>Explore Founder Plans</button>
                </div>
                </div>

                {/* Pricing Card - Right Side */}
                <div className="hero-right">
                    <div className="pricing-card">
                        <div className="card-header">
                            <div className="status-item">
                                <label>Tech Stack Status</label>
                                <p>All Systems Ready</p>
                            </div>
                            <div className="status-badge">
                                <p>No lock-in contracts</p>
                                <span>Cancel anytime</span>
                            </div>
                        </div>

                        <div className="card-features">
                            <div className="feature-row">
                                <div className="feature-item">
                                    <p className="feature-time">2 wks</p>
                                    <label>MVP Development</label>
                                </div>
                                <div className="feature-item">
                                    <p className="feature-price">₹999/mo</p>
                                    <label>CTO Guidance</label>
                                </div>
                            </div>

                            <div className="feature-row">
                                <div className="feature-item">
                                    <p className="feature-stat">~80%</p>
                                    <label>Cost Savings</label>
                                </div>
                                <div className="feature-item">
                                    <p className="feature-stat">10+</p>
                                    <label>Launches</label>
                                </div>
                            </div>
                        </div>

                        <div className="card-checklist">
                            <div className="checklist-item completed">
                                <input type="checkbox" checked disabled />
                                <div className="checklist-content">
                                    <p>Architecture Review</p>
                                    <span>First consultation</span>
                                </div>
                                <span className="badge-free">100% Free</span>
                            </div>

                            <div className="checklist-item">
                                <input type="checkbox" disabled />
                                <div className="checklist-content">
                                    <p>Roadmap</p>
                                    <span>included</span>
                                </div>
                            </div>

                            <div className="checklist-item">
                                <input type="checkbox" disabled />
                                <div className="checklist-content">
                                    <p>Launch Ready</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Stats Section */}
        <section className="hero-stats">
            <div className="stats-container">
                <div className="stat-item">
                    <p className="stat-value">₹999</p>
                    <p className="stat-label">Starting price/month</p>
                    <p className="stat-sublabel">for Founder Program</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">80%</p>
                    <p className="stat-label">Cost savings vs hiring</p>
                    <p className="stat-sublabel">a full-time team</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">2 wks</p>
                    <p className="stat-label">Average launch time</p>
                    <p className="stat-sublabel">for landing pages</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">0</p>
                    <p className="stat-label">Lock-in contracts</p>
                    <p className="stat-sublabel">cancel anytime</p>
                </div>
            </div>
        </section>
        </>
    );
};

export default Hero;
