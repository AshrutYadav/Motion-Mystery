import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

interface TopBarProps {
  title?: string;
  backTo?: string;
  rightSlot?: React.ReactNode;
}

export const TopBar: React.FC<TopBarProps> = ({ title, backTo, rightSlot }) => {
  const navigate = useNavigate();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 36,
        marginBottom: 8,
      }}
    >
      {backTo ? (
        <button
          className="btn-ghost"
          onClick={() => navigate(backTo)}
          style={{ paddingLeft: 4 }}
        >
          <ArrowLeft size={18} />
          <span>{title || 'Back'}</span>
        </button>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              backgroundColor: 'rgba(183, 255, 0, 0.14)',
              border: '1px solid rgba(183, 255, 0, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
            }}
          >
            <Search size={15} strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-main)',
            }}
          >
            Motion Mystery
          </span>
        </div>
      )}

      {rightSlot && <div>{rightSlot}</div>}
    </header>
  );
};
