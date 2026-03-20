import React from 'react';
import './Navbar.css';

const Navbar = () => {
    const handleNavClick = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">
                    <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#00D99F" strokeWidth="2"/>
                        <path d="M8 12l2 2 4-4" stroke="#00D99F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Snatcho Labs</span>
                </div>
                
                <ul className="nav-links">
                    <li><a href="#services" onClick={() => handleNavClick('services')}>Services</a></li>
                    <li><a href="#founder" onClick={() => handleNavClick('founder')}>Founder Program</a></li>
                    <li><a href="#pricing" onClick={() => handleNavClick('pricing')}>Pricing</a></li>
                    <li><a href="#faq" onClick={() => handleNavClick('faq')}>FAQ</a></li>
                    <li><a href="#about" onClick={() => handleNavClick('about')}>About</a></li>
                </ul>
                
                <button className="cta-button">Book Tech Consultation</button>
            </div>
        </nav>
    );
};

export default Navbar;
