import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Users, RotateCcw } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { MuseumIllustration } from '../components/MuseumIllustration';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const CaseSummaryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeCrew, resetDemoCrew } = useGame();

  const totalDiscovered = Object.keys(activeCrew.discoveredClues).length;

  const handleResetDemo = () => {
    resetDemoCrew();
    navigate('/today');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <TopBar backTo="/today" title="Today" />

      <div className="mm-card-accent" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
          <Award size={20} />
          <span className="label-uppercase">Case 01 Solved</span>
        </div>

        <MuseumIllustration variant="solved" />

        <h1 className="heading-screen">{CASE_01.title}</h1>
        <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
          {CASE_01.finalSummary}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 10,
        }}
      >
        <div className="mm-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>
            {activeCrew.solvedChapters.length} / 3
          </div>
          <div className="text-supporting" style={{ fontSize: 12.5 }}>
            Chapters solved
          </div>
        </div>
        <div className="mm-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>
            {totalDiscovered}
          </div>
          <div className="text-supporting" style={{ fontSize: 12.5 }}>
            Clues discovered
          </div>
        </div>
      </div>

      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="label-uppercase">Crew Contributions — {activeCrew.name}</div>
        {activeCrew.members.map((member) => (
          <div
            key={member.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 10,
              backgroundColor: 'var(--surface-dark)',
            }}
          >
            <span style={{ fontWeight: 600 }}>{member.nickname}</span>
            <span className="text-supporting" style={{ fontSize: 12.5 }}>
              {member.cluesFound} {member.cluesFound === 1 ? 'clue' : 'clues'}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => navigate('/crew')}>
          <Users size={18} />
          <span>Return to crew</span>
        </button>

        {activeCrew.isDemo && (
          <button className="btn-secondary" onClick={handleResetDemo}>
            <RotateCcw size={16} />
            <span>Reset demo case</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};
