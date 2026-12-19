import React from 'react';
import './Waveform.css';

interface WaveformProps {
  bars?: number;
  animated?: boolean;
  className?: string;
}

// Deterministic bar heights shaped like the logo's waveform: quiet edges, peaks in the middle.
function barHeight(i: number, total: number) {
  const x = i / (total - 1);
  const envelope = Math.sin(Math.PI * x) ** 1.5;
  const detail = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
  return Math.max(0.08, envelope * detail);
}

export default function Waveform({ bars = 48, animated = false, className = '' }: WaveformProps) {
  return (
    <div className={`waveform ${animated ? 'waveform-animated' : ''} ${className}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="waveform-bar"
          style={
            {
              '--h': barHeight(i, bars).toFixed(3),
              '--d': `${((i * 37) % 100) / 100}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
