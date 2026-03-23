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

        {/* Why We're Different Section */}
        <section className="why-different">
            <div className="why-different-container">
                <p className="why-different-label">WHY WE'RE DIFFERENT</p>
                <h2 className="why-different-title">Most startups fail because of wrong tech decisions.</h2>

                <div className="why-different-cards">
                    <div className="why-card">
                        <div className="why-card-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#10b981"/>
                            </svg>
                        </div>
                        <h3 className="why-card-title">Not an agency. Not freelancers.</h3>
                        <p className="why-card-description">Your technology execution partner. We focus on long-term scalable solutions rather than just project delivery.</p>
                    </div>

                    <div className="why-card">
                        <div className="why-card-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="#10b981"/>
                            </svg>
                        </div>
                        <h3 className="why-card-title">We help you spend smarter.</h3>
                        <p className="why-card-description">We actively help you avoid unnecessary development costs, choose cost-efficient infrastructure, and build only what you actually need.</p>
                    </div>

                    <div className="why-card">
                        <div className="why-card-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.40,22.99 3.50612381,23.1 4.13399899,22.99 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.01727275 C3.34915502,0.9 2.40734433,1.00636533 1.77946707,1.4776575 C0.994623095,2.10604706 0.837654326,3.0486314 1.15159189,3.98721575 L3.03521743,10.4282088 C3.03521743,10.5853061 3.34915502,10.7424035 3.50612381,10.7424035 L16.6915026,11.5278905 C16.6915026,11.5278905 17.1624089,11.5278905 17.1624089,12.0991827 C17.1624089,12.6704748 16.6915026,12.4744748 16.6915026,12.4744748 Z" fill="#10b981"/>
                            </svg>
                        </div>
                        <h3 className="why-card-title">Startup-first thinking.</h3>
                        <p className="why-card-description">Snatcho Labs was born while building Snatcho — our own product. We understand founder challenges first-hand.</p>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
};

export default Hero;
