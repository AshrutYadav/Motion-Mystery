import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <img
            src="/favicon.png?v=3"
            alt="Motion Mystery logo"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              objectFit: 'cover',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--text-main)',
              }}
            >
              Motion Mystery
            </span>
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginTop: 1,
              }}
            >
              Your Fitness Companion
            </span>
          </div>
        </div>
      )}

      {rightSlot && <div>{rightSlot}</div>}
    </header>
  );
};
