import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onBookConsultation }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const isLegalPage = location.pathname === '/privacy' || location.pathname === '/terms';

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 20);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (sectionId) => {
        // If on a legal page, navigate to home first with scroll section state
        if (isLegalPage) {
            navigate('/', { state: { scrollToSection: sectionId } });
            setMobileMenuOpen(false);
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                setMobileMenuOpen(false);
            }
        }
    };

    const handleLinkClick = (e, sectionId) => {
        e.preventDefault();
        handleNavClick(sectionId);
    };

    const navItems = [
        { label: 'Services', id: 'services' },
        { label: 'Founder Program', id: 'founder-program' },
        { label: 'Enterprise', id: 'enterprise' },
        { label: 'FAQ', id: 'faq' },
        { label: 'About', id: 'about' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="nav-container">
                {/* Logo */}
                <button 
                    onClick={() => navigate('/')} 
                    className="logo-button"
                >
                    <img src="/assets/snatcho-labs-white.png" alt="Snatcho Labs" className="logo-image" />
                </button>  
                
                {/* Desktop Menu */}
                <ul className="nav-links">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <button 
                                onClick={(e) => handleLinkClick(e, item.id)}
                                className="nav-link-button"
                            >
                                {item.label}
                            </button>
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
