import React from 'react';
import logo from '../assets/brand/ess-logo-sm.png';
import vibe25 from '../assets/brand/vibe25-logo.jpeg';
import { navLinks, site, socials } from '@data/site';
import { radio, formatSlot } from '@data/radio';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={logo.src} alt={site.fullName} className="footer-logo" width={200} height={62} loading="lazy" />
          <p className="footer-line">{site.brandLine}</p>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h2 className="footer-heading">Explore</h2>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="footer-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-col">
          <h2 className="footer-heading">Follow</h2>
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="footer-link" target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Bookings</h2>
          <a href={`mailto:${site.email}`} className="footer-link footer-email">
            {site.email}
          </a>
          <a href={radio.stationUrl} className="footer-radio" target="_blank" rel="noopener noreferrer">
            <img src={vibe25.src} alt={radio.station} width={48} height={48} loading="lazy" />
            <span>
              On {radio.station}
              <br />
              <small>{formatSlot()}</small>
            </span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {site.fullName}
        </p>
      </div>
    </footer>
  );
}
