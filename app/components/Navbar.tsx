'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Inventory', href: '/inventory' },
  { label: 'Sell / Trade', href: '/sell' },
  { label: 'Finance', href: '/finance' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

// Spanner / wrench SVG icon
function SpannerIcon({ open }: { open: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)', transform: open ? 'rotate(135deg)' : 'rotate(0deg)' }}>
      {/* Wrench/spanner shape */}
      <path d="M20.5 3.5C17.5 3.5 15 6 15 9c0 .8.15 1.55.42 2.23L4.5 22.17l1.83 1.83 10.9-10.94C17.95 13.35 18.95 13.5 20 13.5c3 0 5-2.5 5-5 0-.6-.1-1.17-.28-1.7l-3.22 3.2-1.8-.7-.7-1.8 3.2-3.22C22.67 3.6 21.6 3.5 20.5 3.5z"
        fill="currentColor" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <nav style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(6,6,6,0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,128,0,0.15)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', height: 72, gap: 40 }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            {/* Small orange bar accent */}
            <span style={{ width: 3, height: 28, background: 'linear-gradient(180deg, #FF8000, #E8A020)', display: 'block', flexShrink: 0 }} />
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, letterSpacing: '0.1em', color: 'var(--text)', lineHeight: 1 }}>MODX</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400, letterSpacing: '0.1em', color: 'var(--orange)', lineHeight: 1 }}>CREW</span>
              </div>
            </div>
          </Link>

          <div style={{ flex: 1 }} />

          {/* Hamburger / Spanner */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Spanner button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              style={{
                background: menuOpen ? 'rgba(255,128,0,0.12)' : 'transparent',
                border: `1px solid ${menuOpen ? 'rgba(255,128,0,0.4)' : 'rgba(255,255,255,0.1)'}`,
                color: menuOpen ? 'var(--orange)' : 'var(--text-2)',
                width: 44, height: 44,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                if (!menuOpen) {
                  e.currentTarget.style.borderColor = 'rgba(255,128,0,0.4)';
                  e.currentTarget.style.color = 'var(--orange)';
                }
              }}
              onMouseLeave={e => {
                if (!menuOpen) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.color = 'var(--text-2)';
                }
              }}
            >
              <SpannerIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen overlay menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 90,
        background: 'rgba(6,6,6,0.98)',
        backdropFilter: 'blur(24px)',
        display: 'flex', flexDirection: 'column',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.55s cubic-bezier(0.77,0,0.18,1)',
        pointerEvents: menuOpen ? 'all' : 'none',
        paddingTop: 100, paddingLeft: 80,
        overflow: 'hidden',
      }}>
        {/* Background accent */}
        <div style={{ position: 'absolute', right: -100, top: -100, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,128,0,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ position: 'absolute', bottom: 60, right: 80, fontFamily: 'var(--font-display)', fontSize: 280, fontWeight: 800, color: 'rgba(255,255,255,0.02)', lineHeight: 1, userSelect: 'none' }}>MC</div>

        {NAV_LINKS.map((link, i) => (
          <Link key={link.label} href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 800, letterSpacing: '-0.01em',
              color: 'var(--text)', textDecoration: 'none',
              display: 'block', marginBottom: 8, lineHeight: 1.2,
              transition: 'color 0.2s, padding-left 0.3s',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'none' : 'translateX(-30px)',
              transitionDelay: menuOpen ? `${i * 60 + 120}ms` : '0ms',
              transitionProperty: 'opacity, transform, color',
              transitionDuration: menuOpen ? '0.5s' : '0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--orange)'; e.currentTarget.style.paddingLeft = '12px'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.paddingLeft = '0'; }}
          >
            <span style={{ fontSize: '0.3em', color: 'var(--orange)', verticalAlign: 'middle', marginRight: 8, fontWeight: 400 }}>0{i + 1}</span>
            {link.label}
          </Link>
        ))}

        <div style={{ marginTop: 48, display: 'flex', gap: 16, opacity: menuOpen ? 1 : 0, transition: `opacity 0.5s ${menuOpen ? '450ms' : '0ms'}` }}>
          <Link href="/sell" className="cta-running-border" onClick={() => setMenuOpen(false)}>
            Sell Your Car →
          </Link>
        </div>

        <p style={{ position: 'absolute', bottom: 40, left: 80, fontSize: 11, color: 'var(--text-3)', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>Chennai&apos;s Trusted Car Crew · 2026</p>
      </div>
    </>
  );
}
