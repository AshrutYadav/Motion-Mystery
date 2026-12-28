import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pause, Play, Check, X } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';

export const ActivityTimerScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeActivity } = useGame();

  const totalSeconds = activeActivity.duration * 60;
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [status, setStatus] = useState<'running' | 'paused' | 'finished'>('running');

  useEffect(() => {
    setSecondsLeft(activeActivity.duration * 60);
    setStatus('running');
  }, [activeActivity]);

  useEffect(() => {
    if (status !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStatus('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const elapsedPct = Math.min(100, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100));

  const togglePause = () => {
    if (status === 'running') setStatus('paused');
    else if (status === 'paused') setStatus('running');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <TopBar
        backTo="/mission"
        title="Mission"
        rightSlot={
          <button
            className="btn-ghost"
            onClick={() => navigate('/today')}
            style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}
          >
            <X size={15} />
            <span>Stop</span>
          </button>
        }
      />

      {/* Distraction-free During Activity Stage */}
      <div
        className="mm-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 14,
          padding: '28px 20px',
        }}
      >
        <span className="label-uppercase">{activeActivity.title}</span>

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            fontVariantNumeric: 'tabular-nums',
            color: status === 'finished' ? 'var(--accent)' : 'var(--text-main)',
          }}
        >
          {formattedTime}
        </div>

        {activeActivity.repetitions && (
          <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent)' }}>
            {activeActivity.repetitions}
          </div>
        )}

        <div
          style={{
            width: '100%',
            maxWidth: 240,
            height: 6,
            borderRadius: 999,
            backgroundColor: 'var(--surface-dark)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${elapsedPct}%`,
              height: '100%',
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>

        <p className="text-supporting" style={{ maxWidth: 290 }}>
          {status === 'finished'
            ? 'Session complete. Tap End activity below to record your mission.'
            : status === 'paused'
            ? 'Paused. Resume whenever you are ready.'
            : 'Focus on moving comfortably at your own pace.'}
        </p>
      </div>

      {/* Essential Activity Instructions */}
      <div className="mm-card" style={{ padding: 16 }}>
        <div className="text-supporting" style={{ fontSize: 12, marginBottom: 8, fontWeight: 700 }}>
          Activity instructions
        </div>
        <ul
          style={{
            paddingLeft: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            fontSize: 13.5,
            color: 'var(--text-main)',
          }}
        >
          {activeActivity.instructions.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ul>
      </div>

      {/* Essential Controls Only: Pause/Resume & End activity */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {status !== 'finished' && (
          <button className="btn-secondary" onClick={togglePause}>
            {status === 'running' ? (
              <>
                <Pause size={17} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={17} />
                <span>Resume</span>
              </>
            )}
          </button>
        )}

        <button className="btn-primary" onClick={() => navigate('/feedback')}>
          <Check size={18} strokeWidth={2.5} />
          <span>End activity</span>
        </button>

        <p className="text-supporting" style={{ textAlign: 'center', fontSize: 12 }}>
          Stop anytime without losing previously earned progress.
        </p>
      </div>
    </div>
  );
};
