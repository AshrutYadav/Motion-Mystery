import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, AlertCircle, FileSearch, Lock } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const TheoryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeCrew, submitTheory } = useGame();

  const currentChapter =
    CASE_01.chapters.find((c) => c.id === activeCrew.currentChapter) || CASE_01.chapters[0];

  const foundCount = currentChapter.clues.filter(
    (cl) => Boolean(activeCrew.discoveredClues[cl.id])
  ).length;

  const [selectedId, setSelectedId] = useState<string>(currentChapter.theories[0].id);
  const [wrongAttempt, setWrongAttempt] = useState<boolean>(false);

  useEffect(() => {
    setSelectedId(currentChapter.theories[0].id);
    setWrongAttempt(false);
  }, [currentChapter]);

  if (foundCount < 2) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        <TopBar backTo="/evidence" title="Evidence" />
        <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
            <Lock size={18} />
            <span className="label-uppercase">More evidence needed</span>
          </div>
          <h1 className="heading-screen">Discover 2 clues first</h1>
          <p className="text-supporting">
            You currently have {foundCount} of 3 clues for Chapter {currentChapter.id}. Complete{' '}
            {2 - foundCount} more movement {2 - foundCount === 1 ? 'mission' : 'missions'} to unlock
            theory submission.
          </p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/preferences')}>
          <span>Start movement mission</span>
        </button>
        <button className="btn-secondary" onClick={() => navigate('/evidence')}>
          <span>Back to evidence board</span>
        </button>
      </motion.div>
    );
  }

  const handleSubmit = () => {
    const result = submitTheory(currentChapter.id, selectedId);
    if (result.correct) {
      navigate('/chapter-complete');
    } else {
      setWrongAttempt(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
    >
      <TopBar backTo="/evidence" title="Evidence" />

      <div>
        <span className="label-uppercase">
          Chapter {currentChapter.id} Theory
        </span>
        <h1 className="heading-screen" style={{ marginTop: 4 }}>
          {currentChapter.question}
        </h1>
        <p className="text-supporting" style={{ marginTop: 4 }}>
          Select the conclusion that best matches your crew’s discovered clues.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {currentChapter.theories.map((theory) => {
          const selected = selectedId === theory.id;
          return (
            <button
              key={theory.id}
              type="button"
              onClick={() => {
                setSelectedId(theory.id);
                setWrongAttempt(false);
              }}
              style={{
                padding: '16px',
                borderRadius: 16,
                border: selected
                  ? '1.5px solid var(--accent)'
                  : '1px solid var(--border-subtle)',
                background: selected
                  ? 'linear-gradient(155deg, rgba(183, 255, 0, 0.14) 0%, rgba(183, 255, 0, 0.05) 100%)'
                  : 'linear-gradient(155deg, var(--card-start) 0%, var(--card-end) 100%)',
                color: selected ? 'var(--accent)' : 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
                fontSize: 15.5,
                fontWeight: selected ? 700 : 600,
              }}
            >
              <span>{theory.label}</span>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  border: selected
                    ? '1.5px solid var(--accent)'
                    : '1.5px solid var(--border-strong)',
                  backgroundColor: selected ? 'var(--accent)' : 'transparent',
                  color: 'var(--button-text)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {selected && <Check size={14} strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>

      {wrongAttempt && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mm-card"
          style={{
            borderColor: 'rgba(255, 193, 7, 0.45)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <AlertCircle size={18} color="#FFC107" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>
              Take another look
            </div>
            <p className="text-supporting" style={{ fontSize: 13 }}>
              {currentChapter.incorrectHint}
            </p>
          </div>
        </motion.div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={handleSubmit}>
          <span>Submit theory</span>
        </button>

        <button className="btn-secondary" onClick={() => navigate('/evidence')}>
          <FileSearch size={16} />
          <span>Review evidence</span>
        </button>
      </div>
    </motion.div>
  );
};
