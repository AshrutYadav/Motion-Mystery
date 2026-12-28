import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, Lightbulb, Sparkles, ArrowRight, RefreshCw } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const EvidenceBoardScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeCrew, refreshActiveCrew } = useGame();

  const maxVisibleChapter = Math.min(activeCrew.currentChapter, 3);
  const [selectedChapterId, setSelectedChapterId] = useState<number>(maxVisibleChapter);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    void refreshActiveCrew();
  }, [refreshActiveCrew]);

  useEffect(() => {
    setSelectedChapterId(maxVisibleChapter);
  }, [maxVisibleChapter]);

  useEffect(() => {
    setHintLevel(0);
  }, [selectedChapterId]);

  const chapter =
    CASE_01.chapters.find((c) => c.id === selectedChapterId) || CASE_01.chapters[0];

  const foundCount = chapter.clues.filter(
    (cl) => Boolean(activeCrew.discoveredClues[cl.id])
  ).length;
  const isChapterSolved = activeCrew.solvedChapters.includes(chapter.id);
  const canChooseTheory = foundCount >= 2 && !isChapterSolved;

  const getActiveHintText = () => {
    if (hintLevel === 0) return null;
    if (foundCount === 0) {
      return 'Complete a movement mission first to unlock evidence before using hints.';
    }
    const hints = chapter?.hints;
    if (hintLevel === 1) {
      return hints?.subtle || 'Review the key details in your discovered clues.';
    }
    if (hintLevel === 2) {
      if (foundCount < 2) {
        return 'Discover at least 2 clues through movement missions to unlock guided connection hints.';
      }
      return hints?.guided || 'Look for how your discovered clues connect to each other.';
    }
    if (hintLevel === 3) {
      if (foundCount < 2) {
        return 'Discover at least 2 clues through movement missions before narrowing down your theory.';
      }
      return hints?.strong || 'Use your discovered clues to rule out the theories that do not fit.';
    }
    return null;
  };

  const activeHintText = getActiveHintText();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <TopBar
        rightSlot={
          <button
            className="btn-ghost"
            onClick={() => void refreshActiveCrew()}
            style={{ fontSize: 12, padding: '6px 10px' }}
            title="Sync crew discoveries"
          >
            <RefreshCw size={13} />
            <span>{foundCount} / 3 Clues</span>
          </button>
        }
      />

      <div>
        <span className="label-uppercase">Shared Evidence Board</span>
        <h1 className="heading-screen" style={{ marginTop: 4 }}>
          Chapter {chapter.id} — {chapter.title}
        </h1>
        <p className="text-supporting" style={{ marginTop: 4 }}>
          {chapter.question}
        </p>
      </div>

      {/* Chapter tabs so solved chapters remain accessible */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {CASE_01.chapters.map((ch) => {
          const unlocked = ch.id <= maxVisibleChapter || activeCrew.solvedChapters.includes(ch.id);
          const selected = ch.id === chapter.id;
          const solved = activeCrew.solvedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              disabled={!unlocked}
              onClick={() => setSelectedChapterId(ch.id)}
              style={{
                padding: '9px 8px',
                borderRadius: 12,
                border: selected
                  ? '1.5px solid var(--accent)'
                  : '1px solid var(--border-subtle)',
                backgroundColor: selected ? 'var(--accent-dim)' : 'var(--surface-dark)',
                color: !unlocked
                  ? 'rgba(164, 174, 165, 0.35)'
                  : selected
                  ? 'var(--accent)'
                  : 'var(--text-main)',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
              }}
            >
              <span>Ch {ch.id}</span>
              {solved && <CheckCircle2 size={13} />}
            </button>
          );
        })}
      </div>

      {/* 3 Evidence Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {chapter.clues.map((clue) => {
          const record = activeCrew.discoveredClues[clue.id];
          const discovered = Boolean(record);

          if (discovered) {
            return (
              <div
                key={clue.id}
                className="mm-card"
                style={{
                  borderColor: 'var(--accent-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span className="label-uppercase">
                    0{clue.order} • {clue.title}
                  </span>
                  <span className="text-supporting" style={{ fontSize: 11.5 }}>
                    Found by {record.discoveredBy}
                  </span>
                </div>
                <p className="text-body" style={{ fontSize: 14.5 }}>
                  {clue.text}
                </p>
                {clue.whyItMatters && (
                  <div className="text-supporting" style={{ fontSize: 12.5 }}>
                    <strong style={{ color: 'var(--text-main)' }}>Why it matters:</strong>{' '}
                    {clue.whyItMatters}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={clue.id}
              className="mm-card"
              style={{
                background: 'var(--surface-dark)',
                borderStyle: 'dashed',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Lock size={15} color="var(--text-secondary)" />
                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-secondary)' }}>
                  0{clue.order} • Unopened Evidence ({clue.category})
                </span>
              </div>

              <p className="text-supporting" style={{ fontSize: 12.5 }}>
                Complete a physical activity mission to unlock this evidence for your crew.
              </p>

              <button
                className="btn-secondary"
                style={{ minHeight: 40, fontSize: 13 }}
                onClick={() => navigate('/preferences')}
              >
                <Sparkles size={14} color="var(--accent)" />
                <span>Start movement mission</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* 3-Level Interpretation Hint Assistant (NEVER unlocks undiscovered evidence) */}
      {!isChapterSolved && (
        <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Lightbulb size={16} color="var(--accent)" />
              <span style={{ fontSize: 14, fontWeight: 700 }}>
                Interpret Discovered Evidence
              </span>
            </div>
            <span
              className="text-supporting"
              style={{
                fontSize: 11,
                whiteSpace: 'nowrap',
                padding: '2px 8px',
                borderRadius: 999,
                backgroundColor: 'var(--surface-dark)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              Hints never unlock clues
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[
              { level: 1 as const, label: '1. Subtle' },
              { level: 2 as const, label: '2. Guided' },
              { level: 3 as const, label: '3. Strong' },
            ].map((item) => (
              <button
                key={item.level}
                type="button"
                onClick={() => setHintLevel(item.level)}
                style={{
                  padding: '8px 6px',
                  borderRadius: 10,
                  border:
                    hintLevel === item.level
                      ? '1.5px solid var(--accent)'
                      : '1px solid var(--border-subtle)',
                  backgroundColor:
                    hintLevel === item.level ? 'var(--accent-dim)' : 'var(--surface-dark)',
                  color: hintLevel === item.level ? 'var(--accent)' : 'var(--text-main)',
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeHintText && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: 'var(--surface-dark)',
                border: '1px solid var(--border-subtle)',
                fontSize: 13,
                color: 'var(--text-main)',
              }}
            >
              {activeHintText}
            </div>
          )}
        </div>
      )}

      {/* Action Footer */}
      {canChooseTheory && (
        <button className="btn-primary" onClick={() => navigate('/theory')}>
          <span>Choose a theory</span>
          <ArrowRight size={18} />
        </button>
      )}

      {!canChooseTheory && !isChapterSolved && (
        <div
          className="mm-card"
          style={{
            padding: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <span className="text-supporting" style={{ fontSize: 13 }}>
            Discover at least <strong style={{ color: 'var(--text-main)' }}>2 clues</strong> via
            missions to unlock theories.
          </span>
          <button
            onClick={() => navigate('/preferences')}
            style={{
              padding: '8px 12px',
              borderRadius: 10,
              backgroundColor: 'var(--accent)',
              color: 'var(--button-text)',
              fontSize: 12.5,
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            Start mission
          </button>
        </div>
      )}

      {isChapterSolved && (
        <div className="mm-card-accent" style={{ padding: 14 }}>
          <div className="label-uppercase" style={{ marginBottom: 4 }}>
            Chapter {chapter.id} Solved
          </div>
          <p className="text-supporting" style={{ color: 'var(--text-main)' }}>
            {chapter.correctExplanation}
          </p>
        </div>
      )}
    </motion.div>
  );
};
