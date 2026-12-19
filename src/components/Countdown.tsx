import React from 'react';
import { splitCountdown } from '@utils/useRadioStatus';
import './Countdown.css';

interface CountdownProps {
  ms: number;
  size?: 'md' | 'lg';
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown({ ms, size = 'md' }: CountdownProps) {
  const { days, hours, minutes, seconds } = splitCountdown(ms);
  const units = [
    { value: String(days), label: days === 1 ? 'Day' : 'Days' },
    { value: pad(hours), label: 'Hrs' },
    { value: pad(minutes), label: 'Mins' },
    { value: pad(seconds), label: 'Secs' },
  ];

  return (
    <div className={`countdown countdown-${size}`} role="timer" aria-label={`${days} days ${hours} hours ${minutes} minutes`}>
      {units.map((u) => (
        <div key={u.label} className="countdown-unit" aria-hidden="true">
          <span className="countdown-value">{u.value}</span>
          <span className="countdown-label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
