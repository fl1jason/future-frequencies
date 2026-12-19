import React from 'react';
import MagicRings from './MagicRings';
import logo from '../assets/brand/ess-logo.png';
import { site } from '@data/site';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background" aria-hidden="true">
        <MagicRings
          color="#b7ff00"
          colorTwo="#a100ff"
          ringCount={5}
          speed={0.6}
          attenuation={9}
          lineThickness={2}
          baseRadius={0.28}
          radiusStep={0.12}
          scaleRate={0.08}
          opacity={0.55}
          blur={1}
          noiseAmount={0.04}
          ringGap={1.6}
          fadeIn={0.6}
          fadeOut={0.4}
          followMouse={true}
          mouseInfluence={0.12}
          parallax={0.03}
          clickBurst={true}
        />
      </div>
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="hero-content">
        <h1 className="hero-logo">
          <img src={logo.src} alt={site.fullName} width={1293} height={402} fetchPriority="high" />
        </h1>
        <p className="hero-line">{site.brandLine}</p>
        <p className="hero-subtitle">
          Deep, organic house from West London, played through his own sound system. Built for people who want to
          lose themselves in the dance and feel the music.
        </p>
        <div className="hero-cta">
          <a href="/listen" className="btn btn-primary">
            Listen Live
          </a>
          <a href="/events" className="btn btn-outline">
            Upcoming Events
          </a>
        </div>
      </div>
    </section>
  );
}
