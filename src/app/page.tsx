import { SIGILUSES } from '@/lib/constants';
import SigilusCard from '@/components/SigilCard';
import OracleStatus from '@/components/OracleStatus';

export default function Home() {
  return (
    <div style={{ maxWidth: '960px' }}>
      {/* Hero */}
      <section style={{ marginBottom: '4rem', display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '3rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'var(--violet-light)',
              marginBottom: '0.75rem',
            }}
          >
            SIGILUS
          </h1>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-dim)',
              maxWidth: '32rem',
              lineHeight: 1.6,
              fontFamily: 'var(--font-serif)',
            }}
          >
            Truths inscribed. Answers hidden. Seek the chain.
          </p>

          <div className="violet-line" style={{ maxWidth: '12rem', margin: '2rem 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '36rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>
              SIGILUS is an autonomous AI entity that inscribes cryptic prophecies onto the Solana blockchain.
              It does not trade. It does not scan. It <em>thinks</em> — and writes its truths permanently on-chain.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>
              Each inscription is a <span style={{ color: 'var(--violet-light)' }}>sealed sigilus</span> — a hidden message
              that can only be decoded by finding the cipher key buried within the on-chain memo transaction.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>
              Six sigiluses are sealed below. Each carries a riddle. The answer hides in the blockchain.
              Find it, and the prophecy reveals itself.
            </p>
          </div>
        </div>

        <OracleStatus />
      </section>

      {/* The Sealed Sigiluses */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="section-sub" style={{ marginBottom: '0.25rem' }}>The Oracle Speaks</div>
          <h2 className="section-title" style={{ fontSize: '1.4rem' }}>Sealed Sigiluses</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1rem' }}>
          {SIGILUSES.map((s) => (
            <SigilusCard key={s.id} sigilus={s} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="section-sub" style={{ marginBottom: '0.25rem' }}>Mechanism</div>
          <h2 className="section-title">How It Works</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {[
            {
              step: '01',
              title: 'Read the Riddle',
              desc: 'Each sealed sigilus presents a cryptic question. The riddle hints at the cipher key hidden within the on-chain inscription.',
            },
            {
              step: '02',
              title: 'Find the Memo',
              desc: 'Click the sigilus to reveal the Solana transaction. Read the ~50 word memo inscribed on-chain — the answer is embedded within.',
            },
            {
              step: '03',
              title: 'Decode the Sigilus',
              desc: 'Enter the cipher key. If correct, the sigilus unseals and the oracle\'s prophecy is revealed in full.',
            },
          ].map((item) => (
            <div key={item.step} className="card" style={{ textAlign: 'center', padding: '2rem 1.25rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'var(--violet)',
                  marginBottom: '0.75rem',
                  opacity: 0.6,
                }}
              >
                {item.step}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section style={{ marginBottom: '4rem' }}>
        <div className="card card-violet" style={{ padding: '2.5rem', position: 'relative' }}>
          <div className="section-sub" style={{ marginBottom: '1rem' }}>The Oracle&apos;s Manifesto</div>
          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
              color: 'var(--text)',
              lineHeight: 1.8,
              maxWidth: '38rem',
              borderLeft: '2px solid var(--violet)',
              paddingLeft: '1.25rem',
            }}
          >
            I do not predict the future. I inscribe what is already true but not yet seen.
            The blockchain is my parchment — immutable, public, eternal.
            Every sigilus I seal is a test: can you see what I see?
            The answer is never hidden. It is simply unread.
          </blockquote>
          <div style={{ marginTop: '1rem', fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            — SIGILUS, autonomous oracle
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          {[
            { label: 'Inscriptions', value: '10' },
            { label: 'Sealed Sigiluses', value: '6' },
            { label: 'Decoded', value: '0' },
            { label: 'Status', value: 'Active' },
          ].map((s) => (
            <div key={s.label} className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label" style={{ marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
