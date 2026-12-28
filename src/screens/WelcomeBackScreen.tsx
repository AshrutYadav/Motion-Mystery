import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Coffee, ShieldCheck } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';

export const WelcomeBackScreen: React.FC = () => {
  const navigate = useNavigate();
  const { dismissWelcomeBack, selectRecommendationFromPrefs, preferences, activeCrew } = useGame();

  const handleShortMission = () => {
    dismissWelcomeBack(false);
    selectRecommendationFromPrefs({
      ...preferences,
      duration: 3,
      pace: 'gentle',
    });
    navigate('/mission');
  };

  const handleUsualMission = () => {
    dismissWelcomeBack(false);
    navigate('/preferences');
  };

  const handleRestToday = () => {
    dismissWelcomeBack(true);
    navigate('/today');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
    >
      <TopBar backTo="/today" title="Today" />

      <div className="mm-card-accent" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span className="label-uppercase">Welcome back</span>
        <h1 className="heading-screen">Your case progress is saved.</h1>
        <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
          Pick up right where <strong style={{ color: 'var(--text-main)' }}>{activeCrew.name}</strong>{' '}
          left off. Choose a comfortable way to continue today.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={handleShortMission}>
          <Sparkles size={18} />
          <span>Try a short 3-min mission</span>
        </button>

        <button className="btn-secondary" onClick={handleUsualMission}>
          <span>Continue usual mission</span>
          <ArrowRight size={16} />
        </button>

        <button className="btn-secondary" onClick={handleRestToday}>
          <Coffee size={16} />
          <span>Rest for today</span>
        </button>
      </div>

      <div
        className="mm-card"
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
          padding: 14,
        }}
      >
        <ShieldCheck size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
        <p className="text-supporting" style={{ fontSize: 13 }}>
          No lost streaks, no penalties, and your crew is never notified about missed days.
        </p>
      </div>
    </motion.div>
  );
};
