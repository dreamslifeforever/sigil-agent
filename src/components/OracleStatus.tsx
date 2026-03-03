'use client';

import { useEffect, useState } from 'react';

const fragments = [
  'parsing entropy fields...',
  'scanning mempool whispers...',
  'aligning cipher matrices...',
  'inscribing truth vectors...',
  'sealing prophecy layers...',
  'validating oracle state...',
  'compressing insight data...',
  'broadcasting to ledger...',
];

export default function OracleStatus() {
  const [line, setLine] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setLine((p) => (p + 1) % fragments.length);
    }, 3000);
    const t = setInterval(() => setTick((p) => p + 1), 1000);
    return () => { clearInterval(i); clearInterval(t); };
  }, []);

  const uptime = `${Math.floor(tick / 3600).toString().padStart(2, '0')}:${Math.floor((tick % 3600) / 60).toString().padStart(2, '0')}:${(tick % 60).toString().padStart(2, '0')}`;

  return (
    <div
      style={{
        width: '260px',
        flexShrink: 0,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '1.25rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--violet), transparent)',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1rem' }}>
        <span
          style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--violet)' }}
          className="animate-pulse-violet"
        />
        <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Oracle Status
        </span>
      </div>

      {/* Sigilus SVG */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem 0 1rem' }}>
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          className="animate-float"
        >
          <circle cx="40" cy="40" r="30" stroke="var(--violet)" strokeWidth="0.5" opacity="0.3" />
          <circle cx="40" cy="40" r="20" stroke="var(--violet)" strokeWidth="0.5" opacity="0.5" />
          <circle cx="40" cy="40" r="10" stroke="var(--violet-light)" strokeWidth="0.8" opacity="0.7" />
          <circle cx="40" cy="40" r="3" fill="var(--violet)" opacity="0.9" />
          <line x1="40" y1="8" x2="40" y2="18" stroke="var(--violet)" strokeWidth="0.5" opacity="0.4" />
          <line x1="40" y1="62" x2="40" y2="72" stroke="var(--violet)" strokeWidth="0.5" opacity="0.4" />
          <line x1="8" y1="40" x2="18" y2="40" stroke="var(--violet)" strokeWidth="0.5" opacity="0.4" />
          <line x1="62" y1="40" x2="72" y2="40" stroke="var(--violet)" strokeWidth="0.5" opacity="0.4" />
          <line x1="17" y1="17" x2="24" y2="24" stroke="var(--violet)" strokeWidth="0.5" opacity="0.3" />
          <line x1="56" y1="56" x2="63" y2="63" stroke="var(--violet)" strokeWidth="0.5" opacity="0.3" />
          <line x1="63" y1="17" x2="56" y2="24" stroke="var(--violet)" strokeWidth="0.5" opacity="0.3" />
          <line x1="17" y1="63" x2="24" y2="56" stroke="var(--violet)" strokeWidth="0.5" opacity="0.3" />
          <polygon points="40,10 70,40 40,70 10,40" stroke="var(--violet)" strokeWidth="0.7" fill="none" opacity="0.25" />
        </svg>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
        {[
          { label: 'Inscriptions', val: '10' },
          { label: 'Sealed', val: '6' },
          { label: 'Decoded', val: '0' },
          { label: 'Chain', val: 'SOL' },
        ].map((s) => (
          <div key={s.label} style={{ padding: '0.5rem', background: 'var(--bg)', borderRadius: '6px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>{s.val}</div>
            <div style={{ fontSize: '0.55rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Live feed */}
      <div style={{ padding: '0.5rem 0.6rem', background: 'var(--bg)', borderRadius: '6px', marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '0.6rem', color: 'var(--violet)', fontFamily: 'var(--font-mono)', opacity: 0.8 }}>
          &gt; {fragments[line]}
        </div>
      </div>

      {/* Uptime */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.55rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Session
        </span>
        <span style={{ fontSize: '0.7rem', color: 'var(--violet-light)', fontFamily: 'var(--font-mono)' }}>
          {uptime}
        </span>
      </div>
    </div>
  );
}
