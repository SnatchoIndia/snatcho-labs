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
        <section className="hero">
            <div className="hero-content">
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
                    We help founders build, design, and scale technology—from idea to infrastructure. Build the right product, avoid expensive rebuilds, and stay within budget.
                </p>

                {/* CTA Buttons */}
                <div className="hero-buttons">
                    <button className="btn-primary" onClick={handlePrimaryClick}>
                        Book Free Tech Consultation
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <button className="btn-secondary" onClick={handleSecondaryClick}>Explore Founder Plans</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
