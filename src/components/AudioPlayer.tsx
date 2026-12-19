import React, { useEffect, useRef, useState } from 'react';
import './AudioPlayer.css';

interface AudioPlayerProps {
  src: string;
  title: string;
}

/**
 * Minimal live-stream player. The stream URL is only attached on play and removed on pause,
 * so resuming always rejoins the live broadcast instead of playing stale buffered audio.
 */
export default function AudioPlayer({ src, title }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const play = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setError(false);
    setLoading(true);
    audio.src = src;
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const stop = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    setPlaying(false);
  };

  return (
    <div className="audio-player">
      <button
        type="button"
        className={`audio-player-toggle ${playing ? 'is-playing' : ''}`}
        onClick={playing ? stop : play}
        aria-label={playing ? `Stop ${title}` : `Play ${title}`}
        disabled={loading}
      >
        {loading ? (
          <span className="audio-player-spinner" aria-hidden="true" />
        ) : playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="6" y="6" width="12" height="12" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        )}
      </button>

      <div className="audio-player-meta">
        <span className="audio-player-status">{playing ? 'Playing live' : loading ? 'Connecting…' : 'Press play to listen'}</span>
        <span className="audio-player-title">{title}</span>
        {error && <span className="audio-player-error">The stream couldn't start. Try again in a moment.</span>}
      </div>

      <label className="audio-player-volume">
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </label>

      <audio ref={audioRef} preload="none" onEnded={() => setPlaying(false)} onError={() => playing && setError(true)} />
    </div>
  );
}
