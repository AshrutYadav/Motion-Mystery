import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const ChapterCompleteScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeCrew, advanceToNextChapter } = useGame();

  const currentChapter =
    CASE_01.chapters.find((c) => c.id === activeCrew.currentChapter) || CASE_01.chapters[0];

  const isFinalChapter = currentChapter.id === 3;

  const handleContinue = () => {
    advanceToNextChapter();
    if (isFinalChapter) {
      navigate('/case-summary');
    } else {
      navigate('/today');
    }
  };

  const collectedClues = currentChapter.clues.filter(
    (c) => Boolean(activeCrew.discoveredClues[c.id])
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 14 }}
    >
      <div className="mm-card-accent" style={{ textAlign: 'center', padding: '24px 18px' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            backgroundColor: 'var(--accent)',
            color: 'var(--button-text)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
          }}
        >
          <CheckCircle2 size={26} strokeWidth={2.5} />
        </div>
        <div className="label-uppercase" style={{ marginBottom: 4 }}>
          Chapter {currentChapter.id} Solved
        </div>
        <h1 className="heading-screen">{currentChapter.title}</h1>
        <p className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
          {currentChapter.correctExplanation}
        </p>
      </div>

      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="label-uppercase">Evidence Collected</div>
        {collectedClues.map((clue) => (
          <div
            key={clue.id}
            style={{
              padding: '10px 12px',
              borderRadius: 12,
              backgroundColor: 'var(--surface-dark)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent)' }}>
              {clue.title}
            </div>
            <div className="text-supporting" style={{ fontSize: 13 }}>
              {clue.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mm-card" style={{ padding: 16 }}>
        <div className="label-uppercase" style={{ marginBottom: 4 }}>
          {isFinalChapter ? 'Mystery Complete' : 'Up Next'}
        </div>
        <p className="text-supporting" style={{ color: 'var(--text-main)' }}>
          {currentChapter.completionPreview}
        </p>
      </div>

      <button className="btn-primary" onClick={handleContinue}>
        <span>{isFinalChapter ? 'View case summary' : `Open chapter ${currentChapter.id + 1}`}</span>
        <ArrowRight size={18} />
      </button>
    </motion.div>
  );
};
