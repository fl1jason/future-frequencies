import React from 'react';
import vibe25 from '../assets/brand/vibe25-logo.jpeg';
import { radio, formatSlot } from '@data/radio';
import { site } from '@data/site';
import { useRadioStatus, splitCountdown } from '@utils/useRadioStatus';
import './RadioStrip.css';

export default function RadioStrip() {
  const { status, now } = useRadioStatus();
  const isLive = status?.state === 'live';

  let headline = 'New radio show coming soon';
  if (isLive) headline = `${site.name} is on air now`;
  else if (status?.state === 'scheduled' && status.start) {
    const { days, hours, minutes } = splitCountdown(status.start - now);
    headline = `Next show in ${days ? `${days}d ` : ''}${hours}h ${String(minutes).padStart(2, '0')}m`;
  }

  return (
    <section className={`radio-strip ${isLive ? 'is-live' : ''}`} aria-label="Radio show">
      <div className="container radio-strip-inner">
        <img src={vibe25.src} alt={radio.station} className="radio-strip-logo" width={64} height={64} loading="lazy" />
        <div className="radio-strip-text">
          <span className="radio-strip-eyebrow">
            {isLive && <span className="live-dot" aria-hidden="true" />}
            {radio.showName} · {radio.station}
          </span>
          <p className="radio-strip-headline">{headline}</p>
          <span className="radio-strip-slot">{formatSlot()}</span>
        </div>
        <a href="/listen" className={`btn ${isLive ? 'btn-primary' : 'btn-outline'}`}>
          {isLive ? 'Listen Live' : 'About the show'}
        </a>
      </div>
    </section>
  );
}
