import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Check, Plus, UserPlus, Shield, SlidersHorizontal, Clock } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { useGame } from '../context/GameContext';

export const CrewScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeCrew,
    allCrews,
    nickname,
    createCrew,
    joinCrewByCode,
    switchCrew,
    simulateBreakForDemo,
    coachWeights,
  } = useGame();

  const [mode, setMode] = useState<'overview' | 'create' | 'join'>('overview');
  const [crewNameInput, setCrewNameInput] = useState('');
  const [nickInput, setNickInput] = useState(nickname === 'You' ? '' : nickname);
  const [codeInput, setCodeInput] = useState('');
  const [copied, setCopied] = useState(false);

  const totalClues = Object.keys(activeCrew.discoveredClues).length;

  const inviteUrl = `${window.location.origin}/?crew=${encodeURIComponent(
    activeCrew.code
  )}&name=${encodeURIComponent(activeCrew.name)}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCreateCrew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!crewNameInput.trim()) return;
    await createCrew(crewNameInput, nickInput || 'Detective');
    setCrewNameInput('');
    setMode('overview');
  };

  const handleJoinCrew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    await joinCrewByCode(codeInput, nickInput || 'Detective');
    setCodeInput('');
    setMode('overview');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <TopBar
        rightSlot={
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--accent)',
              backgroundColor: 'var(--accent-dim)',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            Code: {activeCrew.code}
          </span>
        }
      />

      {/* Mode Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        <button
          onClick={() => setMode('overview')}
          style={{
            padding: '10px 8px',
            borderRadius: 12,
            border: mode === 'overview' ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
            backgroundColor: mode === 'overview' ? 'var(--accent-dim)' : 'var(--surface-dark)',
            color: mode === 'overview' ? 'var(--accent)' : 'var(--text-main)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          My Crew
        </button>
        <button
          onClick={() => setMode('create')}
          style={{
            padding: '10px 8px',
            borderRadius: 12,
            border: mode === 'create' ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
            backgroundColor: mode === 'create' ? 'var(--accent-dim)' : 'var(--surface-dark)',
            color: mode === 'create' ? 'var(--accent)' : 'var(--text-main)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          Create
        </button>
        <button
          onClick={() => setMode('join')}
          style={{
            padding: '10px 8px',
            borderRadius: 12,
            border: mode === 'join' ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
            backgroundColor: mode === 'join' ? 'var(--accent-dim)' : 'var(--surface-dark)',
            color: mode === 'join' ? 'var(--accent)' : 'var(--text-main)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          Join
        </button>
      </div>

      {mode === 'overview' && (
        <>
          <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span className="label-uppercase">
                  {activeCrew.isDemo ? 'Demo Crew' : 'Active Crew'}
                </span>
                <h1 className="heading-screen" style={{ marginTop: 2 }}>
                  {activeCrew.name}
                </h1>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>
                  Ch {Math.min(activeCrew.currentChapter, 3)} / 3
                </div>
                <div className="text-supporting" style={{ fontSize: 12 }}>
                  {totalClues} clues found
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeCrew.members.map((member) => (
                <div
                  key={member.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 12,
                    backgroundColor: 'var(--surface-dark)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-dim)',
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 13,
                      }}
                    >
                      {member.nickname.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{member.nickname}</span>
                  </div>
                  <span className="text-supporting" style={{ fontSize: 12.5 }}>
                    {member.cluesFound} {member.cluesFound === 1 ? 'clue' : 'clues'}
                  </span>
                </div>
              ))}
            </div>

            <button className="btn-primary" onClick={handleCopyInvite}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              <span>{copied ? 'Invitation link copied!' : 'Copy invitation link'}</span>
            </button>
          </div>

          {allCrews.length > 1 && (
            <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="label-uppercase">Switch Crew</span>
              {allCrews.map((c) => (
                <button
                  key={c.id}
                  onClick={() => switchCrew(c.id)}
                  className="btn-secondary"
                  style={{
                    justifyContent: 'space-between',
                    borderColor:
                      c.id === activeCrew.id ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <span>
                    {c.name} {c.isDemo ? '(Demo)' : ''}
                  </span>
                  <span className="text-supporting" style={{ fontSize: 12 }}>
                    {c.code}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Honest Rule-Based Activity Coach Info */}
          <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <SlidersHorizontal size={16} color="var(--accent)" />
              <span style={{ fontSize: 14, fontWeight: 700 }}>Rule-Based Activity Coach</span>
            </div>
            <p className="text-supporting" style={{ fontSize: 13 }}>
              {coachWeights.totalFeedbackCount > 0
                ? `Updated from ${coachWeights.totalFeedbackCount} feedback ${
                    coachWeights.totalFeedbackCount === 1 ? 'rating' : 'ratings'
                  }. ${coachWeights.lastAdjustmentReason || ''}`
                : 'Complete a mission and rate how it felt so the coach can adapt future durations and intensity.'}
            </p>
          </div>

          <div
            className="mm-card"
            style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: 14 }}
          >
            <Shield size={17} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p className="text-supporting" style={{ fontSize: 12.5 }}>
              Shared crew discoveries sync to the server. Personal activity ratings and rest days
              stay private on your device.
            </p>
          </div>

          <button
            className="btn-ghost"
            style={{ alignSelf: 'center', fontSize: 12.5 }}
            onClick={() => {
              simulateBreakForDemo();
              navigate('/welcome-back');
            }}
          >
            <Clock size={14} />
            <span>Preview “Welcome back after a break” flow</span>
          </button>
        </>
      )}

      {mode === 'create' && (
        <form
          onSubmit={handleCreateCrew}
          className="mm-card"
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div>
            <span className="label-uppercase">New Crew</span>
            <h2 className="heading-card" style={{ marginTop: 4 }}>
              Create a detective crew
            </h2>
            <p className="text-supporting" style={{ marginTop: 4 }}>
              No account needed. Share the generated invite link with friends.
            </p>
          </div>

          <div>
            <label className="text-supporting" style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>
              Your nickname
            </label>
            <input
              className="mm-input"
              placeholder="e.g. Sam"
              value={nickInput}
              onChange={(e) => setNickInput(e.target.value)}
            />
          </div>

          <div>
            <label className="text-supporting" style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>
              Crew name
            </label>
            <input
              className="mm-input"
              placeholder="e.g. Morning Walkers"
              value={crewNameInput}
              onChange={(e) => setCrewNameInput(e.target.value)}
              required
            />
          </div>

          <button className="btn-primary" type="submit">
            <Plus size={18} />
            <span>Create crew &amp; start Case 01</span>
          </button>
        </form>
      )}

      {mode === 'join' && (
        <form
          onSubmit={handleJoinCrew}
          className="mm-card"
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div>
            <span className="label-uppercase">Join Crew</span>
            <h2 className="heading-card" style={{ marginTop: 4 }}>
              Enter a crew code
            </h2>
            <p className="text-supporting" style={{ marginTop: 4 }}>
              Use a code shared by a friend (or <strong style={{ color: 'var(--text-main)' }}>OWLS01</strong> for the demo crew).
            </p>
          </div>

          <div>
            <label className="text-supporting" style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>
              Your nickname
            </label>
            <input
              className="mm-input"
              placeholder="e.g. Jordan"
              value={nickInput}
              onChange={(e) => setNickInput(e.target.value)}
            />
          </div>

          <div>
            <label className="text-supporting" style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>
              Crew code
            </label>
            <input
              className="mm-input"
              placeholder="e.g. OWLS01"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              required
            />
          </div>

          <button className="btn-primary" type="submit">
            <UserPlus size={18} />
            <span>Join crew</span>
          </button>
        </form>
      )}
    </motion.div>
  );
};
