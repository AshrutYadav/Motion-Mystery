import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSearch, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const ClueRevealScreen: React.FC = () => {
  const navigate = useNavigate();
  const { lastRevealedClueId, lastMissionDuplicate, activeCrew, activeActivity } = useGame();

  const currentChapter =
    CASE_01.chapters.find((c) => c.id === activeCrew.currentChapter) || CASE_01.chapters[0];

  const clue = lastRevealedClueId
    ? currentChapter.clues.find((cl) => cl.id === lastRevealedClueId)
    : undefined;

  const record = clue ? activeCrew.discoveredClues[clue.id] : undefined;
  const chapterCluesFound = currentChapter.clues.filter(
    (c) => Boolean(activeCrew.discoveredClues[c.id])
  ).length;
  const totalCrewClues = Object.keys(activeCrew.discoveredClues).length;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minHeight: '76dvh',
        gap: 18,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        style={{ textAlign: 'center' }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 999,
            backgroundColor: 'var(--accent-dim)',
            border: '1px solid var(--accent-border)',
            color: 'var(--accent)',
            fontSize: 11.5,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          <CheckCircle2 size={14} />
          <span>Mission Completed</span>
        </div>

        <h1 className="heading-screen">
          {clue
            ? 'You discovered a new piece of evidence.'
            : 'Great work moving today.'}
        </h1>
        <p className="text-supporting" style={{ marginTop: 6 }}>
          {clue
            ? `Completed ${activeActivity.missionName} (${activeActivity.duration} min ${activeActivity.title.toLowerCase()}).`
            : lastMissionDuplicate
            ? 'You already unlocked evidence from this mission—no duplicate evidence was added.'
            : 'All evidence for this chapter has already been discovered by your crew.'}
        </p>
      </motion.div>

      {clue ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.35 }}
          className="mm-card-accent"
          style={{
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="label-uppercase">
              0{clue.order} • {clue.category}
            </span>
            {record && (
              <span className="text-supporting" style={{ fontSize: 12 }}>
                Found by {record.discoveredBy}
              </span>
            )}
          </div>

          <h2 className="heading-card" style={{ fontSize: 21 }}>
            {clue.title}
          </h2>

          <p className="text-body" style={{ color: 'var(--text-main)' }}>
            {clue.text}
          </p>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 12,
              backgroundColor: 'rgba(5, 7, 6, 0.55)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
            }}
          >
            <Info size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div className="text-supporting" style={{ fontSize: 13 }}>
              <strong style={{ color: 'var(--text-main)' }}>Why it matters:</strong>{' '}
              {clue.whyItMatters}
            </div>
          </div>

          <div
            style={{
              marginTop: 4,
              paddingTop: 10,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              {activeCrew.name}: {totalCrewClues} total clues
            </span>
            <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
              Chapter: {chapterCluesFound} / 3
            </span>
          </div>
        </motion.div>
      ) : (
        <div className="mm-card" style={{ padding: 18, textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
            Crew Progress: {chapterCluesFound} of 3 clues found
          </div>
          <p className="text-supporting" style={{ fontSize: 13 }}>
            Your activity preferences have been updated. Head to the Evidence Board to review clues
            or submit a theory.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => navigate('/evidence')}>
          <FileSearch size={18} />
          <span>View evidence board</span>
        </button>

        <button className="btn-secondary" onClick={() => navigate('/today')}>
          <span>Continue case</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
