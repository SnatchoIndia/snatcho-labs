import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/site';
import { Button } from '../ui';
import './SiteHeader.css';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={`sl-header ${scrolled ? 'sl-header--scrolled' : ''}`}>
      <div className="sl-header__inner">
        <Link to="/" className="sl-header__brand" aria-label="Snatcho Labs home">
          <img
            src="/assets/snatcho-labs-white.png"
            alt="Snatcho Labs"
            width="154"
            height="36"
            className="sl-header__logo"
          />
        </Link>

        <nav className="sl-header__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sl-header__link ${isActive ? 'sl-header__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sl-header__actions">
          <Button
            as={Link}
            to="/contact"
            variant="primary"
            size="md"
            rightIcon={<ArrowRight size={15} />}
          >
            Book Consultation
          </Button>
        </div>

        <button
          type="button"
          className="sl-header__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="sl-mobile-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="sl-mobile-drawer"
          className="sl-header__mobile"
          aria-label="Mobile navigation"
        >
          <div className="sl-header__mobile-list">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sl-header__mobile-link ${isActive ? 'sl-header__mobile-link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button
              as={Link}
              to="/contact"
              variant="emerald"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
              className="sl-header__mobile-cta"
            >
              Book Consultation
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
