'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Inventory', href: '/inventory' },
  { label: 'Sell', href: '/sell' },
  { label: 'Finance', href: '/finance' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

// Standard 3-line hamburger
function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 5, width: 22 }}>
      <span style={{
        display: 'block', width: 22, height: 2,
        background: 'currentColor', borderRadius: 2,
        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
        transform: open ? 'translateY(7px) rotate(45deg)' : 'none',
      }} />
      <span style={{
        display: 'block', width: 22, height: 2,
        background: 'currentColor', borderRadius: 2,
        transition: 'opacity 0.2s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1)',
        opacity: open ? 0 : 1,
        transform: open ? 'scaleX(0)' : 'none',
      }} />
      <span style={{
        display: 'block', width: 22, height: 2,
        background: 'currentColor', borderRadius: 2,
        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
        transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none',
      }} />
    </span>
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

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [menuOpen]);

  return (
    <>
      {/* MAIN NAVBAR */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled && !menuOpen ? '24px' : '0',
        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex', justifyContent: 'center', pointerEvents: 'none'
      }}>
        <nav style={{
          pointerEvents: 'all',
          width: '100%',
          maxWidth: scrolled && !menuOpen ? 1200 : '100%',
          background: menuOpen ? 'transparent' : (scrolled ? 'rgba(10,10,10,0.75)' : 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)'),
          border: menuOpen ? '1px solid transparent' : (scrolled ? '1px solid rgba(255,128,0,0.15)' : '1px solid transparent'),
          backdropFilter: menuOpen ? 'none' : (scrolled ? 'blur(24px) saturate(150%)' : 'none'),
          WebkitBackdropFilter: menuOpen ? 'none' : (scrolled ? 'blur(24px) saturate(150%)' : 'none'),
          borderRadius: scrolled && !menuOpen ? 32 : 0,
          boxShadow: menuOpen ? 'none' : (scrolled ? '0 20px 40px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)' : 'none'),
          transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>
          <div style={{
            maxWidth: 1440, margin: '0 auto',
            padding: scrolled && !menuOpen ? '0 24px' : '0 40px',
            display: 'flex', alignItems: 'center',
            height: scrolled && !menuOpen ? 64 : 88,
            transition: 'all 0.5s ease',
            opacity: menuOpen ? 0 : 1, // Hide main navbar elements when menu is open (menu card has its own)
            pointerEvents: menuOpen ? 'none' : 'all'
          }}>

            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
              <div style={{
                position: 'relative',
                display: 'block',
                flexShrink: 0,
                height: scrolled && !menuOpen ? '48px' : '64px',
                width: scrolled && !menuOpen ? '150px' : '200px',
                transition: 'all 0.5s ease',
                filter: scrolled && !menuOpen ? 'drop-shadow(0px 0px 8px rgba(255,128,0,0.3))' : 'drop-shadow(0px 4px 12px rgba(0,0,0,0.8))'
              }}>
                <Image
                  src="/logo.png"
                  alt="Modxcrew Logo"
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>

            <div style={{ flex: 1 }} />

            {/* Hamburger button */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              style={{
                background: scrolled ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.18)'}`,
                color: '#FFFFFF',
                width: scrolled ? 40 : 48,
                height: scrolled ? 40 : 48,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                borderRadius: '50%',
                transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,128,0,0.5)';
                e.currentTarget.style.color = 'var(--orange)';
                e.currentTarget.style.background = 'rgba(255,128,0,0.08)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.18)';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.background = scrolled ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <HamburgerIcon open={false} />
            </button>
          </div>
        </nav>
      </div>

      {/* FLOATING MENU OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 110,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setMenuOpen(false)} // Click outside to close
          >
            {/* The Floating Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()} // Prevent click outside from firing
              style={{
                width: '100%',
                maxWidth: 600,
                background: 'linear-gradient(135deg, rgba(28,28,28,0.9) 0%, rgba(18,18,18,0.95) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 24,
                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Decorative gradient orb inside card */}
              <div style={{ position: 'absolute', top: -100, right: -100, width: 300, height: 300, background: 'radial-gradient(circle, rgba(255,128,0,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

              {/* Card Header (Logo & Close Button) */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
                <Link href="/" onClick={() => setMenuOpen(false)} style={{ display: 'block' }}>
                  <div style={{ position: 'relative', display: 'block', height: '48px', width: '160px' }}>
                    <Image src="/logo.png" alt="Modxcrew Logo" fill style={{ objectFit: 'contain', filter: 'brightness(1.2)' }} priority />
                  </div>
                </Link>

                <button
                  onClick={() => setMenuOpen(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#fff',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: 40, height: 40,
                    opacity: 0.7,
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'rotate(90deg)'; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '0.7'; e.currentTarget.style.transform = 'none'; }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Small "Menu" Label */}
              <motion.div
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}
              >
                Menu
              </motion.div>

              {/* Navigation Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 64 }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, type: 'spring', damping: 20 }}
                  >
                    <Link href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(32px, 5vw, 48px)',
                        fontWeight: 500,
                        letterSpacing: '-0.02em',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        display: 'block',
                        lineHeight: 1.1,
                        transition: 'color 0.3s, padding-left 0.3s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--orange)'; e.currentTarget.style.paddingLeft = '12px'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.paddingLeft = '0'; }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Footer Info (Two Columns) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 24 }}
              >
                {/* Left Column */}
                <div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Visit</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.6 }}>
                    Chennai<br />
                    Tamil Nadu, India
                  </div>
                </div>

                {/* Right Column */}
                <div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Work With Us</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.6 }}>
                    <a href="mailto:hello@modxcrew.com" style={{ color: 'inherit', textDecoration: 'none', display: 'block' }}>hello@modxcrew.com</a>
                    <Link href="/sell" onClick={() => setMenuOpen(false)} style={{ color: 'var(--orange)', textDecoration: 'none', display: 'block', marginTop: 4 }}>Schedule a call</Link>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

