import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onBookConsultation }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    const navItems = [
        { label: 'Services', id: 'services' },
        { label: 'Founder Program', id: 'founder' },
        { label: 'Enterprise', id: 'enterprise' },
        { label: 'Pricing', id: 'pricing' },
        { label: 'FAQ', id: 'faq' },
        { label: 'About', id: 'about' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="nav-container">
                {/* Logo */}
                <button 
                    onClick={() => handleNavClick('hero')} 
                    className="logo-button"
                >
                    <img src="/assets/snatcho-labs-white.png" alt="Snatcho Labs" className="logo-image" />
                </button>  
                
                {/* Desktop Menu */}
                <ul className="nav-links">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} onClick={() => handleNavClick(item.id)}>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                
                <button 
                    onClick={onBookConsultation}
                    className="cta-button"
                >
                    Book Consultation
                </button>

                {/* Mobile Menu Button */}
                <button
                    className="nav-hamburger"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    {mobileMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="nav-mobile-menu">
                    <div className="nav-mobile-links">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className="nav-mobile-link"
                            >
                                {item.label}
                            </button>
                        ))}
                        <button
                            onClick={() => {
                                setMobileMenuOpen(false);
                                onBookConsultation();
                            }}
                            className="nav-mobile-cta"
                        >
                            Book Consultation
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
