'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ background: '#0a0a0a', color: '#fff', paddingTop: '100px', position: 'relative', overflow: 'hidden' }}
    >
      {/* ── TECHNICAL CAR FRAME BORDER DESIGN ── */}
      <div style={{ position: 'absolute', inset: '24px', pointerEvents: 'none', zIndex: 0 }}>
        {/* Outer Frame Lines */}
        <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.05)' }} />
        
        {/* Corner Brackets (Precision Machined Look) */}
        <div style={{ position: 'absolute', top: -1, left: -1, width: 32, height: 32, borderLeft: '2px solid #E8A020', borderTop: '2px solid #E8A020' }} />
        <div style={{ position: 'absolute', top: -1, right: -1, width: 32, height: 32, borderRight: '2px solid #E8A020', borderTop: '2px solid #E8A020' }} />
        <div style={{ position: 'absolute', bottom: -1, left: -1, width: 32, height: 32, borderLeft: '2px solid #E8A020', borderBottom: '2px solid #E8A020' }} />
        <div style={{ position: 'absolute', bottom: -1, right: -1, width: 32, height: 32, borderRight: '2px solid #E8A020', borderBottom: '2px solid #E8A020' }} />
        
        {/* Technical Data Markers */}
        <div style={{ position: 'absolute', top: 12, left: 40, display: 'flex', gap: 24 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em' }}>REF: MODX_CHASSIS_V2.0</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em' }}>[ SCALE 1:100 ]</span>
        </div>
        
        <div style={{ position: 'absolute', top: '50%', left: -10, transform: 'translateY(-50%) rotate(-90deg)', fontFamily: 'var(--font-mono)', fontSize: '8px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.3em' }}>
          STRUCTURAL_INTEGRITY_CHECKED
        </div>

        {/* Measurement Lines */}
        <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', width: '200px', height: '1px', background: 'rgba(255,255,255,0.1)' }}>
          <div style={{ position: 'absolute', left: 0, top: -4, width: '1px', height: '9px', background: 'rgba(255,255,255,0.3)' }} />
          <div style={{ position: 'absolute', right: 0, top: -4, width: '1px', height: '9px', background: 'rgba(255,255,255,0.3)' }} />
          <span style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-mono)', fontSize: '8px', color: 'rgba(255,255,255,0.3)' }}>1400.00mm</span>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 60px', position: 'relative', zIndex: 1 }}>
        
        {/* Top Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.4fr 1fr 1fr', 
          gap: '80px', 
          marginBottom: '100px' 
        }}>
          
          {/* Section 1: Let's Drive Together */}
          <div style={{ minWidth: '400px' }}>
            <p style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '11px', 
              color: '#888', 
              marginBottom: '56px',
              letterSpacing: '0.1em'
            }}>
              / READY TO HIT THE ROAD?
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px' }}>
              <h2 style={{ 
                fontFamily: 'var(--font-display)', 
                fontSize: 'clamp(48px, 6vw, 92px)', 
                fontWeight: 800, 
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                margin: 0,
                textTransform: 'lowercase'
              }}>
                let&apos;s <span style={{ color: '#E8A020' }}>drive</span><br />
                together
              </h2>
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 45 }}
                whileTap={{ scale: 0.95 }}
                style={{ 
                  width: '72px',
                  height: '72px',
                  background: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  marginBottom: '8px',
                  flexShrink: 0,
                  boxShadow: '0 10px 30px rgba(255,255,255,0.1)'
                }}
              >
                <ArrowUpRight color="#000" size={32} strokeWidth={2.5} />
              </motion.div>
            </div>
          </div>

          {/* Section 2: Reach Out */}
          <div>
            <p style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '11px', 
              color: '#888', 
              marginBottom: '56px',
              letterSpacing: '0.1em'
            }}>
              / REACH OUT
            </p>
            
            <div style={{ marginBottom: '48px' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#666', marginBottom: '14px', fontWeight: 600, letterSpacing: '0.05em' }}>SALES & SUPPORT</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '15px', letterSpacing: '0.02em', fontWeight: 500 }}>+1 (800) 555-MODX</p>
            </div>

            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#666', marginBottom: '16px', fontWeight: 600, letterSpacing: '0.05em' }}>EMAIL INQUIRIES</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 400 }}>SALES: SALES@MODXCREW.COM</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 400 }}>SERVICE: SUPPORT@MODXCREW.COM</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 400 }}>PRESS: MEDIA@MODXCREW.COM</p>
              </div>
            </div>
          </div>

          {/* Section 3: Visit Showroom */}
          <div style={{ position: 'relative' }}>
            <p style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '11px', 
              color: '#888', 
              marginBottom: '56px',
              letterSpacing: '0.1em'
            }}>
              / VISIT SHOWROOM
            </p>
            
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#666', marginBottom: '16px', fontWeight: 600, letterSpacing: '0.05em' }}>HEADQUARTERS</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '15px', lineHeight: 1.6, textTransform: 'uppercase', letterSpacing: '0.02em', fontWeight: 500 }}>
                MODX CREW SHOWROOM<br />
                123 AUTOMOTIVE WAY<br />
                LOS ANGELES, CA 90015
              </p>
            </div>

            {/* Yellow Dot Decoration */}
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ 
                position: 'absolute', 
                right: '20px', 
                top: '65%', 
                width: '16px', 
                height: '16px', 
                background: '#E8A020', 
                borderRadius: '50%',
                boxShadow: '0 0 25px rgba(232, 160, 32, 0.5)'
              }}
            ></motion.div>
          </div>

        </div>

        {/* Back to Top */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '100px' }}>
          <motion.button 
            whileHover={{ y: -4, opacity: 1 }}
            onClick={scrollToTop}
            style={{ 
              background: 'none',
              border: 'none',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textTransform: 'uppercase',
              opacity: 0.6,
              transition: 'all 0.2s',
              letterSpacing: '0.15em'
            }}
          >
            <ArrowUpRight size={18} strokeWidth={2} /> BACK TO THE TOP
          </motion.button>
        </div>
      </div>

      {/* Bottom Panel */}
      <div style={{ padding: '0 12px' }}>
        <div style={{ 
          background: '#fff', 
          color: '#000', 
          borderTopLeftRadius: '40px', 
          borderTopRightRadius: '40px',
          padding: '48px 80px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '30px',
          position: 'relative'
        }}>
          {/* Internal technical frame for the bottom panel */}
          <div style={{ position: 'absolute', inset: 12, border: '1px solid rgba(0,0,0,0.06)', borderRadius: '32px', pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: 0, left: 40, width: '40px', height: '1px', background: '#E8A020' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 40, width: '40px', height: '1px', background: '#E8A020' }} />
          </div>
          
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', color: '#111', fontWeight: 600, zIndex: 1 }}>
            2025 © MODX CREW, LLC. ALL RIGHTS RESERVED.
          </div>
          
          <div style={{ display: 'flex', gap: '32px', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, zIndex: 1 }}>
            <Link href="#" style={{ color: 'inherit', textDecoration: 'none' }}>IN</Link>
            <Link href="#" style={{ color: 'inherit', textDecoration: 'none' }}>IG</Link>
            <Link href="#" style={{ color: 'inherit', textDecoration: 'none' }}>X</Link>
          </div>

          <div style={{ display: 'flex', gap: '20px', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, alignItems: 'center', zIndex: 1 }}>
            <Link href="#" style={{ color: 'inherit', textDecoration: 'none' }}>PRIVACY</Link>
            <span style={{ opacity: 0.2, fontWeight: 300, fontSize: '16px' }}>\</span>
            <Link href="#" style={{ color: 'inherit', textDecoration: 'none' }}>TERMS</Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
