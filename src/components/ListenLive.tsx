import React from 'react';
import vibe25 from '../assets/brand/vibe25-logo.jpeg';
import { radio, formatSlot } from '@data/radio';
import { site, socials } from '@data/site';
import { useRadioStatus } from '@utils/useRadioStatus';
import AudioPlayer from './AudioPlayer';
import Countdown from './Countdown';
import Waveform from './Waveform';
import './ListenLive.css';

const instagram = socials.find((s) => s.label === 'Instagram');

function formatShowDate(ts: number) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: radio.timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(ts)
    .replace(':00', '')
    .replace(' at ', ', ');
}

function formatTime(ts: number) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: radio.timeZone, hour: 'numeric', minute: '2-digit', hour12: true })
    .format(ts)
    .replace(':00', '');
}

export default function ListenLive() {
  const { status, now } = useRadioStatus();
  const isLive = status?.state === 'live';

  return (
    <div className="listen">
      <section className={`listen-stage ${isLive ? 'is-live' : ''}`}>
        <div className="container listen-grid">
          <div className="listen-main">
            {isLive ? (
              <span className="listen-badge">
                <span className="live-dot" aria-hidden="true" /> On air now
              </span>
            ) : (
              <span className="eyebrow">{site.name} on {radio.station}</span>
            )}

            <h1 className="listen-title">{radio.showName}</h1>
            <p className="listen-slot">{formatSlot()}</p>

            <Waveform bars={64} animated={isLive} className="listen-wave" />

            {/* Live: play in page, or hand off to the station until we have a stream URL */}
            {status?.state === 'live' && status.end && (
              <div className="listen-live" aria-live="polite">
                {radio.streamUrl ? (
                  <AudioPlayer src={radio.streamUrl} title={`${radio.showName} on ${radio.station}`} />
                ) : (
                  <a href={radio.stationUrl} className="btn btn-primary btn-xl" target="_blank" rel="noopener noreferrer">
                    Listen on {radio.station} ↗
                  </a>
                )}
                <p className="listen-note">Live now until {formatTime(status.end)} UK time.</p>
              </div>
            )}

            {/* Not live: this panel is the show's advert */}
            {status?.state === 'scheduled' && status.start && (
              <div className="listen-next">
                <span className="listen-next-label">Next show</span>
                <Countdown ms={status.start - now} size="lg" />
                <p className="listen-next-date">{formatShowDate(status.start)}</p>
              </div>
            )}

            {(!status || status.state === 'coming-soon') && (
              <div className="listen-next">
                <span className="listen-next-label">New radio show</span>
                <p className="listen-soon">Coming soon.</p>
                <p className="listen-note">
                  Two hours of deep, soulful and organic house every Friday night. Follow Ess for the launch date.
                </p>
              </div>
            )}

            {!isLive && (
              <div className="listen-actions">
                {instagram && (
                  <a href={instagram.href} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                    Follow on Instagram
                  </a>
                )}
                <a href="/mixes" className="btn btn-outline">
                  Listen to past mixes
                </a>
              </div>
            )}
          </div>

          <aside className="listen-station">
            <a href={radio.stationUrl} target="_blank" rel="noopener noreferrer" className="listen-station-link">
              <img src={vibe25.src} alt={`${radio.station} logo`} width={160} height={160} />
            </a>
            <p className="listen-station-label">Broadcast on</p>
            <p className="listen-station-name">{radio.station}</p>
            <a href={radio.scheduleUrl} target="_blank" rel="noopener noreferrer" className="listen-station-more">
              Full station schedule ↗
            </a>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container listen-expect">
          <div className="section-header">
            <span className="eyebrow">What to expect</span>
            <h2>Proper sound. Deep house. Real connection.</h2>
          </div>
          <ul className="listen-points">
            <li>
              <h3>Sound</h3>
              <p>Deep, soulful, organic and melodic house, with dub and global influences underneath.</p>
            </li>
            <li>
              <h3>Discovery</h3>
              <p>New and unheard records over the obvious. Ess is always digging for the next one.</p>
            </li>
            <li>
              <h3>Roots</h3>
              <p>Stories from Southall's sound-system culture and the journey from dub reggae to house.</p>
            </li>
          </ul>
          <p className="listen-again">
            Missed a show? Catch up on <a href="/mixes">Ess's mixes</a> or the{' '}
            <a href={radio.listenAgainUrl} target="_blank" rel="noopener noreferrer">
              Vibe25 Mixcloud
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
