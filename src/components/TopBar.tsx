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
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img
            src="/logo.png"
            alt="Motion Mystery logo"
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              objectFit: 'cover',
              border: '1px solid var(--border-subtle)',
            }}
          />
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
        </div>
      )}

      {rightSlot && <div>{rightSlot}</div>}
    </header>
  );
};
