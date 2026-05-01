import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '60px 40px 40px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 60, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 16 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, letterSpacing: '0.08em' }}>MODX</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400, color: 'var(--gold)' }}>CREW</span>
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: 13, lineHeight: 1.8, maxWidth: 280 }}>
              Chennai&apos;s most trusted preowned car destination. Certified, transparent, crew-backed.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              {['MODX Preowned', 'MODX Culture'].map(b => (
                <span key={b} style={{ fontSize: 11, fontFamily: 'var(--font-display)', letterSpacing: '0.1em', color: 'var(--text-3)', border: '1px solid var(--border)', padding: '4px 10px' }}>{b}</span>
              ))}
            </div>
          </div>
          {[
            { title: 'Explore', links: ['Inventory', 'Sell / Trade', 'Finance', 'Inspection'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Partners'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms', 'Cookie Policy'] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</p>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom: 8 }}>
                  <Link href="#" style={{ color: 'var(--text-2)', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-2)')}
                  >{l}</Link>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: 'var(--text-3)', fontSize: 12 }}>© 2026 MODX Group. All rights reserved.</p>
          <p style={{ color: 'var(--text-3)', fontSize: 12 }}>Chennai, Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
}
