import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Sparkles } from 'lucide-react';
import { MuseumIllustration } from '../components/MuseumIllustration';
import { useGame } from '../context/GameContext';

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { completeOnboarding, switchCrew } = useGame();

  const handleExploreDemo = () => {
    switchCrew('demo-night-owls');
    completeOnboarding();
    navigate('/today');
  };

  const handleSetupCrew = () => {
    completeOnboarding();
    navigate('/crew');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 12 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <img
            src="/favicon.png?v=3"
            alt="Motion Mystery logo"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              objectFit: 'cover',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span className="label-uppercase" style={{ color: 'var(--text-main)', fontSize: 12 }}>
              Motion Mystery
            </span>
            <span style={{ fontSize: 10.5, fontWeight: 500, color: 'var(--text-secondary)', marginTop: 1 }}>
              Your Fitness Companion
            </span>
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-secondary)',
            padding: '4px 10px',
            borderRadius: 999,
            border: '1px solid var(--border-subtle)',
          }}
        >
          No account needed
        </span>
      </div>

      <div className="mm-card" style={{ padding: 12 }}>
        <MuseumIllustration variant="gallery" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h1 className="heading-main">Every move reveals a clue.</h1>
        <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
          Team up with friends in short, comfortable movement missions. Each completed activity
          unlocks evidence to solve lighthearted mysteries together.
        </p>
      </div>

      <div
        className="mm-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          padding: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
          <Sparkles size={16} />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Case 01 — The Missing Exhibit</span>
        </div>
        <p className="text-supporting">
          Join the fictional <strong style={{ color: 'var(--text-main)' }}>Night Owls</strong> crew
          (Asha, Kabir &amp; Riya) to try a live case immediately, or create your own crew link.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
        <button className="btn-primary" onClick={handleExploreDemo}>
          <span>Explore Demo Crew</span>
          <ArrowRight size={18} />
        </button>

        <button className="btn-secondary" onClick={handleSetupCrew}>
          <Users size={17} />
          <span>Create or join a crew</span>
        </button>
      </div>
    </motion.div>
  );
};
