import { SIGILUSES, MEMO_LOGS } from '@/lib/constants';

const allInscriptions = [
  ...SIGILUSES.map((s) => ({
    id: `INSCRIPTION-${s.id}`,
    text: s.memoText,
    signature: s.memoSignature,
    type: 'sigilus' as const,
  })),
  ...MEMO_LOGS.filter((m) => !m.id.startsWith('S-00') || parseInt(m.id.replace('S-', '')) > 6).map((m) => ({
    id: m.id,
    text: m.content,
    signature: m.signature,
    type: 'observation' as const,
  })),
];

export default function ArchivePage() {
  return (
    <div style={{ maxWidth: '740px' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <div className="section-sub" style={{ marginBottom: '0.25rem' }}>Chronicle</div>
        <h1 className="section-title" style={{ fontSize: '1.6rem' }}>Archive</h1>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: '0.5rem', lineHeight: 1.6 }}>
          Every inscription the oracle has committed to the Solana blockchain. Immutable. Permanent. Uneditable.
        </p>
      </div>

      <div className="violet-line" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {allInscriptions.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Inscriptions will appear here after on-chain deployment.
            </div>
          </div>
        )}

        {allInscriptions.map((item) => (
          <div key={item.id} className="card" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="tag">
                  {item.type === 'sigilus' ? 'Sigilus' : 'Observation'}
                </span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {item.id}
                </span>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.82rem',
                color: 'var(--text-dim)',
                lineHeight: 1.7,
                fontFamily: item.type === 'sigilus' ? 'var(--font-mono)' : undefined,
              }}
            >
              {item.text}
            </div>

            {item.signature && (
              <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                <a
                  href={`https://solscan.io/tx/${item.signature}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.6rem', color: 'var(--violet)', fontFamily: 'var(--font-mono)' }}
                >
                  {item.signature ? `${item.signature.slice(0, 12)}...${item.signature.slice(-12)}` : '—'} ↗
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
