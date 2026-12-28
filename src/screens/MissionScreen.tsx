import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, RefreshCw, Clock, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';

export const MissionScreen: React.FC = () => {
  const navigate = useNavigate();
  const { currentRecommendation, pickAlternativeActivity } = useGame();
  const { recommended, reason, adaptedFromFeedback } = currentRecommendation;

  const categoryLabel =
    recommended.movementType === 'light'
      ? 'Light movement'
      : recommended.movementType === 'bodyweight'
      ? 'Bodyweight movement'
      : 'Seated movement';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 15 }}
    >
      <TopBar backTo="/preferences" title="Preferences" />

      <div>
        <span className="label-uppercase">Your next piece of evidence is waiting</span>
        <h1 className="heading-screen" style={{ marginTop: 4 }}>
          Mission: {recommended.missionName}
        </h1>
      </div>

      {/* Stage 1: Before Activity Overview */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--accent)',
              backgroundColor: 'var(--accent-dim)',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            {categoryLabel}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 12.5,
              fontWeight: 700,
              color: 'var(--text-main)',
            }}
          >
            <Clock size={13} color="var(--accent)" />
            {recommended.duration} minutes
          </span>
        </div>

        <div>
          <div className="text-supporting" style={{ fontSize: 12 }}>
            Activity
          </div>
          <h2 className="heading-card" style={{ marginTop: 2 }}>
            {recommended.title}
          </h2>
          {recommended.repetitions && (
            <div className="text-supporting" style={{ fontSize: 13, color: 'var(--accent)', marginTop: 2 }}>
              Target: {recommended.repetitions}
            </div>
          )}
        </div>

        <p className="text-supporting" style={{ color: 'var(--text-main)' }}>
          {recommended.summary}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 8,
            paddingTop: 4,
          }}
        >
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 10,
              backgroundColor: 'var(--surface-dark)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
            }}
          >
            <div className="text-supporting" style={{ fontSize: 11 }}>Difficulty</div>
            <div style={{ fontWeight: 700 }}>{recommended.intensity}</div>
          </div>
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 10,
              backgroundColor: 'var(--surface-dark)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
            }}
          >
            <div className="text-supporting" style={{ fontSize: 11 }}>Equipment</div>
            <div style={{ fontWeight: 700 }}>{recommended.equipment}</div>
          </div>
        </div>
      </div>

      {/* Simple Instructions */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="heading-card" style={{ fontSize: 15.5 }}>
          Instructions
        </div>
        <ol
          style={{
            paddingLeft: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
            color: 'var(--text-secondary)',
            fontSize: 14,
          }}
        >
          {recommended.instructions.map((step, idx) => (
            <li key={idx} style={{ paddingLeft: 4 }}>
              <span style={{ color: 'var(--text-main)' }}>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Safety Guidance & Coach Note */}
      <div className="mm-card" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <ShieldCheck size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
          <span className="text-supporting" style={{ fontSize: 12.5 }}>
            <strong style={{ color: 'var(--text-main)' }}>Safety:</strong> {recommended.safetyGuidance}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <SlidersHorizontal size={15} color="var(--text-secondary)" style={{ flexShrink: 0, marginTop: 2 }} />
          <span className="text-supporting" style={{ fontSize: 12 }}>
            <strong style={{ color: 'var(--text-main)' }}>
              {adaptedFromFeedback ? 'Adaptive Coach:' : 'Activity Coach:'}
            </strong>{' '}
            {reason}
          </span>
        </div>
      </div>

      {/* Primary Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => navigate('/activity')}>
          <Play size={18} fill="currentColor" />
          <span>Start activity</span>
        </button>

        <button className="btn-secondary" onClick={pickAlternativeActivity}>
          <RefreshCw size={16} />
          <span>Choose another activity</span>
        </button>
      </div>
    </motion.div>
  );
};
