import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Footprints, Dumbbell, Armchair, ArrowRight } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';
import { DurationOption, MovementType, PacePreference } from '../types';

export const PreferencesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { preferences, selectRecommendationFromPrefs } = useGame();

  const [duration, setDuration] = useState<DurationOption>(preferences.duration);
  const [movementType, setMovementType] = useState<MovementType>(preferences.movementType);
  const [pace, setPace] = useState<PacePreference>(preferences.pace);

  const handleFindMission = () => {
    selectRecommendationFromPrefs({ duration, movementType, pace });
    navigate('/mission');
  };

  const optionStyle = (selected: boolean): React.CSSProperties => ({
    padding: '13px 14px',
    borderRadius: 14,
    border: selected ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
    background: selected
      ? 'linear-gradient(155deg, rgba(183, 255, 0, 0.14) 0%, rgba(183, 255, 0, 0.05) 100%)'
      : 'var(--surface-dark)',
    color: selected ? 'var(--accent)' : 'var(--text-main)',
    fontWeight: selected ? 700 : 600,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    transition: 'all 0.15s ease',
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
        <span className="label-uppercase">Personalize mission</span>
        <h1 className="heading-screen" style={{ marginTop: 4 }}>
          Choose a comfortable activity
        </h1>
      </div>

      {/* Question 1: Duration */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={16} color="var(--accent)" />
          <span className="heading-card" style={{ fontSize: 16 }}>
            How much time do you have?
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {([3, 5, 10] as DurationOption[]).map((mins) => (
            <button
              key={mins}
              type="button"
              style={optionStyle(duration === mins)}
              onClick={() => setDuration(mins)}
            >
              {mins} min
            </button>
          ))}
        </div>
      </div>

      {/* Question 2: Movement Category */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span className="heading-card" style={{ fontSize: 16 }}>
          Movement category
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button
            type="button"
            style={{ ...optionStyle(movementType === 'light'), justifyContent: 'flex-start', textAlign: 'left' }}
            onClick={() => setMovementType('light')}
          >
            <Footprints size={18} style={{ flexShrink: 0 }} />
            <div>
              <div>Light movement</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
                Comfortable walking, stretching, or standing marching
              </div>
            </div>
          </button>

          <button
            type="button"
            style={{ ...optionStyle(movementType === 'bodyweight'), justifyContent: 'flex-start', textAlign: 'left' }}
            onClick={() => setMovementType('bodyweight')}
          >
            <Dumbbell size={18} style={{ flexShrink: 0 }} />
            <div>
              <div>Bodyweight movement</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
                Chair squats, wall push-ups, knee raises &amp; calf raises
              </div>
            </div>
          </button>

          <button
            type="button"
            style={{ ...optionStyle(movementType === 'seated'), justifyContent: 'flex-start', textAlign: 'left' }}
            onClick={() => setMovementType('seated')}
          >
            <Armchair size={18} style={{ flexShrink: 0 }} />
            <div>
              <div>Seated movement</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>
                Seated marching, arm raises &amp; knee extensions
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Question 3: Pace / Intensity */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span className="heading-card" style={{ fontSize: 16 }}>
          Today’s pace
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          <button
            type="button"
            style={optionStyle(pace === 'gentle')}
            onClick={() => setPace('gentle')}
          >
            Gentle
          </button>
          <button
            type="button"
            style={optionStyle(pace === 'usual')}
            onClick={() => setPace('usual')}
          >
            Steady beginner
          </button>
        </div>
      </div>

      <button className="btn-primary" onClick={handleFindMission}>
        <span>Find my mission</span>
        <ArrowRight size={18} />
      </button>
    </motion.div>
  );
};
