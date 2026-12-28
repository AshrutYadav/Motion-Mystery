import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smile, Meh, CloudRain, ArrowRight, Lock } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';
import { FeedbackFeeling, RetryIntent } from '../types';

export const FeedbackScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeActivity, submitActivityFeedback } = useGame();

  const [feeling, setFeeling] = useState<FeedbackFeeling>('enjoyed');
  const [retryIntent, setRetryIntent] = useState<RetryIntent>('yes');

  const handleComplete = () => {
    submitActivityFeedback(activeActivity, feeling, retryIntent);
    navigate('/clue-reveal');
  };

  const cardBtnStyle = (selected: boolean): React.CSSProperties => ({
    padding: '14px 16px',
    borderRadius: 14,
    border: selected ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
    background: selected
      ? 'linear-gradient(155deg, rgba(183, 255, 0, 0.14) 0%, rgba(183, 255, 0, 0.05) 100%)'
      : 'var(--surface-dark)',
    color: selected ? 'var(--accent)' : 'var(--text-main)',
    fontWeight: selected ? 700 : 600,
    fontSize: 15,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    textAlign: 'left',
  });

  const pillBtnStyle = (selected: boolean): React.CSSProperties => ({
    padding: '11px 12px',
    borderRadius: 12,
    border: selected ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
    background: selected ? 'var(--accent-dim)' : 'var(--surface-dark)',
    color: selected ? 'var(--accent)' : 'var(--text-main)',
    fontWeight: 700,
    fontSize: 13.5,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
    >
      <TopBar backTo="/today" title="Case overview" />

      <div>
        <span className="label-uppercase">Activity completed</span>
        <h1 className="heading-screen" style={{ marginTop: 4 }}>
          How did that feel?
        </h1>
        <p className="text-supporting" style={{ marginTop: 4 }}>
          Your feedback helps the coach adjust future durations and intensity.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          type="button"
          style={cardBtnStyle(feeling === 'enjoyed')}
          onClick={() => setFeeling('enjoyed')}
        >
          <Smile size={20} />
          <div>
            <div>Enjoyed it</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
              Felt comfortable and energizing
            </div>
          </div>
        </button>

        <button
          type="button"
          style={cardBtnStyle(feeling === 'okay')}
          onClick={() => setFeeling('okay')}
        >
          <Meh size={20} />
          <div>
            <div>It was okay</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
              Got me moving, steady pace
            </div>
          </div>
        </button>

        <button
          type="button"
          style={cardBtnStyle(feeling === 'too_difficult')}
          onClick={() => setFeeling('too_difficult')}
        >
          <CloudRain size={20} />
          <div>
            <div>Too difficult today</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
              Next suggestion will be gentler &amp; shorter
            </div>
          </div>
        </button>
      </div>

      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Would you try this activity again?</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {(['yes', 'maybe', 'no'] as RetryIntent[]).map((opt) => (
            <button
              key={opt}
              type="button"
              style={pillBtnStyle(retryIntent === opt)}
              onClick={() => setRetryIntent(opt)}
            >
              {opt === 'yes' ? 'Yes' : opt === 'maybe' ? 'Maybe' : 'No'}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={handleComplete}>
        <span>Complete mission</span>
        <ArrowRight size={18} />
      </button>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          color: 'var(--text-secondary)',
          fontSize: 12,
        }}
      >
        <Lock size={12} />
        <span>Your feedback stays private and is never shared with your crew.</span>
      </div>
    </motion.div>
  );
};
