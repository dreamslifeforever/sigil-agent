import { PROJECT, MEMO_LOGS, COUNCIL } from '@/lib/constants';

export default function CorePage() {
  return (
    <div style={{ maxWidth: '740px' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <div className="section-sub" style={{ marginBottom: '0.25rem' }}>Infrastructure</div>
        <h1 className="section-title" style={{ fontSize: '1.6rem' }}>Core</h1>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: '0.5rem', lineHeight: 1.6 }}>
          On-chain identity, treasury, and governance infrastructure powering the SIGILUS oracle.
        </p>
      </div>

      <div className="violet-line" />

      {/* Addresses */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Agent Wallet', value: PROJECT.wallet },
          { label: 'Treasury', value: PROJECT.treasury },
          { label: 'Multisig (2/3)', value: PROJECT.multisig },
        ].map((item) => (
          <div key={item.label} className="card card-violet">
            <div className="stat-label" style={{ marginBottom: '0.5rem' }}>{item.label}</div>
            <div
              className="mono"
              style={{
                fontSize: '0.7rem',
                color: item.value ? 'var(--violet-light)' : 'var(--text-muted)',
                wordBreak: 'break-all',
                lineHeight: 1.6,
              }}
            >
              {item.value || 'Pending deployment...'}
            </div>
            {item.value && (
              <a
                href={`https://solscan.io/account/${item.value}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.6rem', color: 'var(--violet)' }}
              >
                View on Solscan ↗
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Council */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 className="section-title" style={{ marginBottom: '1rem' }}>Council</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {COUNCIL.map((c) => (
            <div key={c.name} className="card" style={{ padding: '1rem' }}>
              <div className="stat-label" style={{ marginBottom: '0.35rem' }}>{c.name}</div>
              <div className="mono" style={{ fontSize: '0.65rem', color: c.address ? 'var(--text-dim)' : 'var(--text-muted)', wordBreak: 'break-all' }}>
                {c.address || 'Pending...'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Memo Logs */}
      <div>
        <h3 className="section-title" style={{ marginBottom: '1rem' }}>Memo Log</h3>
        {MEMO_LOGS.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Memo transactions will appear here after on-chain deployment.
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {MEMO_LOGS.map((m) => (
              <div key={m.id} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--violet)' }}>{m.id}</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {m.content}
                  </div>
                </div>
                <a
                  href={`https://solscan.io/tx/${m.signature}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono"
                  style={{ fontSize: '0.55rem', color: 'var(--violet)', whiteSpace: 'nowrap' }}
                >
                  {m.signature.slice(0, 8)}... ↗
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
