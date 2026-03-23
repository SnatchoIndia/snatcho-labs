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
                    <img src="/assets/snatcho-labs-white.png" alt="Snatcho Labs" className="logo-image" />
                </div>  
                
                <ul className="nav-links">
                    <li><a href="#services" onClick={() => handleNavClick('services')}>Services</a></li>
                    <li><a href="#founder" onClick={() => handleNavClick('founder')}>Founder Program</a></li>
                    <li><a href="#enterprise" onClick={() => handleNavClick('enterprise')}>Enterprise</a></li>
                    <li><a href="#pricing" onClick={() => handleNavClick('pricing')}>Pricing</a></li>
                    <li><a href="#faq" onClick={() => handleNavClick('faq')}>FAQ</a></li>
                    <li><a href="#about" onClick={() => handleNavClick('about')}>About</a></li>
                </ul>
                
                <button className="cta-button">Book Consultation</button>
            </div>
        </nav>
    );
};

export default Navbar;
