import React, { useEffect, useState } from 'react';
import logo from '../assets/brand/ess-logo-sm.png';
import { navLinks, site } from '@data/site';
import { useRadioStatus } from '@utils/useRadioStatus';
import './Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [path, setPath] = useState('');
  const { status } = useRadioStatus(30000);
  const isLive = status?.state === 'live';

  useEffect(() => {
    setPath(window.location.pathname.replace(/\/$/, ''));
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const renderLinks = (className: string) =>
    navLinks.map((link) => {
      const active = path === link.href;
      const live = link.href === '/listen' && isLive;
      return (
        <a
          key={link.href}
          href={link.href}
          className={`${className}${active ? ' active' : ''}${live ? ' is-live' : ''}`}
          aria-current={active ? 'page' : undefined}
          onClick={closeMenu}
        >
          {live && <span className="live-dot" aria-hidden="true" />}
          {live ? 'On Air' : link.label}
        </a>
      );
    });

  return (
    <>
      <nav className="navbar" aria-label="Main">
        <div className="navbar-container">
          <a href="/" className="navbar-logo" aria-label={`${site.fullName} — home`}>
            <img src={logo.src} alt={site.fullName} width={160} height={50} />
          </a>

          <div className="navbar-menu-desktop">{renderLinks('navbar-link')}</div>

          <button
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}>
          <div className="mobile-menu" id="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <nav className="mobile-menu-nav" aria-label="Mobile">
              {renderLinks('mobile-menu-link')}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
