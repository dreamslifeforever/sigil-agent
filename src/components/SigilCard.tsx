'use client';

import { useState } from 'react';
import type { Sigilus } from '@/lib/constants';

type Phase = 'sealed' | 'open' | 'decoded';

export default function SigilusCard({ sigilus }: { sigilus: Sigilus }) {
  const [phase, setPhase] = useState<Phase>('sealed');
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);

  const handleClick = () => {
    if (phase === 'sealed') setPhase('open');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === sigilus.answer.toLowerCase()) {
      setPhase('decoded');
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const shortSig = sigilus.memoSignature
    ? `${sigilus.memoSignature.slice(0, 8)}...${sigilus.memoSignature.slice(-8)}`
    : '—';

  return (
    <div
      className={`sigil-card ${phase} ${shake ? 'animate-shake' : ''}`}
      onClick={phase === 'sealed' ? handleClick : undefined}
      style={shake ? { animation: 'shake 0.5s' } : undefined}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="tag">Sigilus #{sigilus.id}</span>
        <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {phase === 'decoded' ? 'Unsealed' : 'Sealed'}
        </span>
      </div>

      {phase === 'sealed' && (
        <>
          <div className="sigil-encrypted" style={{ marginBottom: '1rem' }}>
            {sigilus.encrypted}
          </div>
          <div className="sigil-riddle">{`"${sigilus.riddle}"`}</div>
          <div style={{ marginTop: '1rem', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            Click to attempt decryption
          </div>
        </>
      )}

      {phase === 'open' && (
        <>
          <div className="sigil-encrypted" style={{ marginBottom: '1rem' }}>
            {sigilus.encrypted}
          </div>
          <div className="sigil-riddle" style={{ marginBottom: '1.25rem' }}>{`"${sigilus.riddle}"`}</div>

          <div style={{ marginBottom: '1rem', padding: '0.75rem', background: 'var(--bg)', borderRadius: '6px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              On-chain Memo
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', lineHeight: '1.6', fontFamily: 'var(--font-mono)' }}>
              {sigilus.memoText}
            </div>
            {sigilus.memoSignature && (
              <a
                href={`https://solscan.io/tx/${sigilus.memoSignature}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.6rem', color: 'var(--violet)', fontFamily: 'var(--font-mono)' }}
              >
                {shortSig} ↗
              </a>
            )}
          </div>

          <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              className="sigil-input"
              type="text"
              placeholder="Enter the cipher key..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
            />
            <button
              type="submit"
              style={{
                padding: '0.5rem 1rem',
                background: 'var(--violet)',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontSize: '0.75rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                whiteSpace: 'nowrap',
              }}
            >
              Decode
            </button>
          </form>
        </>
      )}

      {phase === 'decoded' && (
        <>
          <div className="sigil-decoded-text" style={{ marginBottom: '1rem' }}>
            {sigilus.decoded}
          </div>
          <div style={{ padding: '0.5rem 0.75rem', background: 'var(--bg)', borderRadius: '6px', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Key:</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>{sigilus.answer}</span>
          </div>
          {sigilus.memoSignature && (
            <div style={{ marginTop: '0.75rem' }}>
              <a
                href={`https://solscan.io/tx/${sigilus.memoSignature}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.6rem', color: 'var(--violet)', fontFamily: 'var(--font-mono)' }}
              >
                View inscription on Solscan ↗
              </a>
            </div>
          )}
        </>
      )}

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
}
