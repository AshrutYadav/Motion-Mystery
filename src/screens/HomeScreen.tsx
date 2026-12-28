import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Coffee } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { MuseumIllustration } from '../components/MuseumIllustration';
import { CASE_01 } from '../data/case01';
import { useGame } from '../context/GameContext';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeCrew, needsWelcomeBack, restedToday } = useGame();

  const isCaseSolved = activeCrew.currentChapter > 3;
  const chapterIndex = Math.min(activeCrew.currentChapter, 3) - 1;
  const currentChapter = CASE_01.chapters[chapterIndex];

  const chapterCluesFound = currentChapter.clues.filter(
    (c) => Boolean(activeCrew.discoveredClues[c.id])
  ).length;
  const totalCluesInChapter = currentChapter.clues.length;
  const progressPct = Math.round((chapterCluesFound / totalCluesInChapter) * 100);

  const handleStartMission = () => {
    if (needsWelcomeBack) {
      navigate('/welcome-back');
      return;
    }
    if (isCaseSolved) {
      navigate('/case-summary');
      return;
    }
    navigate('/preferences');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <TopBar
        rightSlot={
          <button
            onClick={() => navigate('/crew')}
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--text-main)',
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 999,
              padding: '6px 12px',
              maxWidth: 150,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {activeCrew.name}
          </button>
        }
      />

      {needsWelcomeBack && (
        <button
          onClick={() => navigate('/welcome-back')}
          className="mm-card-accent"
          style={{
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '14px 16px',
          }}
        >
          <div>
            <div className="label-uppercase" style={{ marginBottom: 2 }}>
              Welcome back
            </div>
            <div className="text-supporting" style={{ color: 'var(--text-main)' }}>
              Your progress is saved. Tap to choose a gentle return.
            </div>
          </div>
          <ArrowRight size={18} color="var(--accent)" />
        </button>
      )}

      {restedToday && !needsWelcomeBack && (
        <div
          className="mm-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 14px',
          }}
        >
          <Coffee size={18} color="var(--accent)" />
          <span className="text-supporting" style={{ color: 'var(--text-main)' }}>
            Resting today—your crew’s case progress stays right where you left it.
          </span>
        </div>
      )}

      {/* Case Hero Card */}
      <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="label-uppercase">{CASE_01.caseNumber}</span>
          <span className="text-supporting" style={{ fontSize: 12, fontWeight: 600 }}>
            {isCaseSolved ? 'Case Solved' : currentChapter.numberLabel}
          </span>
        </div>

        <MuseumIllustration variant={isCaseSolved ? 'solved' : 'gallery'} />

        <div>
          <h1 className="heading-screen" style={{ marginBottom: 6 }}>
            {CASE_01.title}
          </h1>
          <p className="text-supporting">
            {isCaseSolved ? CASE_01.finalSummary : currentChapter.intro}
          </p>
        </div>

        {/* Chapter stepper */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 2 }}>
          {[1, 2, 3].map((ch) => {
            const solved = activeCrew.solvedChapters.includes(ch);
            const active = activeCrew.currentChapter === ch;
            return (
              <React.Fragment key={ch}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 800,
                    backgroundColor: solved
                      ? 'var(--accent)'
                      : active
                      ? 'var(--accent-dim)'
                      : 'var(--surface-dark)',
                    color: solved
                      ? 'var(--button-text)'
                      : active
                      ? 'var(--accent)'
                      : 'var(--text-secondary)',
                    border: active
                      ? '1.5px solid var(--accent)'
                      : '1px solid var(--border-subtle)',
                  }}
                >
                  {solved ? '✓' : ch}
                </div>
                {ch < 3 && (
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      backgroundColor: solved ? 'var(--accent)' : 'var(--border-subtle)',
                      borderRadius: 2,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Clue Progress Card */}
      {!isCaseSolved ? (
        <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="text-supporting" style={{ fontSize: 12 }}>
                Chapter {currentChapter.id}: {currentChapter.title}
              </div>
              <div className="heading-card" style={{ marginTop: 2 }}>
                {chapterCluesFound} of {totalCluesInChapter} clues found
              </div>
            </div>
            {chapterCluesFound >= 2 && (
              <button
                onClick={() => navigate('/theory')}
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--accent)',
                  backgroundColor: 'var(--accent-dim)',
                  border: '1px solid var(--accent-border)',
                  padding: '6px 10px',
                  borderRadius: 10,
                }}
              >
                Theory ready
              </button>
            )}
          </div>

          <div
            style={{
              width: '100%',
              height: 8,
              borderRadius: 999,
              backgroundColor: 'var(--surface-dark)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                backgroundColor: 'var(--accent)',
                borderRadius: 999,
                transition: 'width 0.35s ease',
              }}
            />
          </div>

          <p className="text-supporting" style={{ fontSize: 12.5 }}>
            {chapterCluesFound >= 2
              ? 'You have enough evidence to submit a theory—or complete one more mission for the final clue.'
              : 'Complete a short movement mission to reveal the next piece of evidence for your crew.'}
          </p>
        </div>
      ) : (
        <div className="mm-card-accent" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CheckCircle2 size={24} color="var(--accent)" />
          <div>
            <div className="heading-card">Case 01 Solved</div>
            <div className="text-supporting">Your crew uncovered the full story.</div>
          </div>
        </div>
      )}

      {/* Main Action */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={handleStartMission}>
          <Sparkles size={18} />
          <span>{isCaseSolved ? 'View case summary' : 'Start mission'}</span>
        </button>

        {!isCaseSolved && chapterCluesFound >= 2 && (
          <button className="btn-secondary" onClick={() => navigate('/theory')}>
            <span>Choose a theory ({chapterCluesFound}/3 clues)</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};
