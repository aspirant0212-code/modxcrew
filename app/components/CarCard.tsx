'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Car } from '../data/cars';

export default function CarCard({ car, view = 'grid' }: { car: Car; view?: 'grid' | 'list' }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);

  if (view === 'list') {
    return (
      <div className="glass-card" style={{ padding: '20px 24px', display: 'flex', gap: 24, alignItems: 'center' }}>
        <div style={{ width: 160, height: 100, background: 'rgba(255,128,0,0.05)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, border: '1px solid rgba(255,128,0,0.1)' }}>{car.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            {car.certified && <span style={{ fontSize: 9, background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.3)', color: '#2ECC71', padding: '2px 7px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>✓ CREW CERTIFIED</span>}
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{car.year} · {car.ownership}</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{car.name}</h3>
          <p style={{ color: 'var(--text-2)', fontSize: 12 }}>{car.km.toLocaleString()} km · {car.fuel} · {car.transmission}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--orange)' }}>₹{(car.price / 100000).toFixed(1)}L</p>
          <p style={{ color: 'var(--text-3)', fontSize: 11, marginBottom: 12 }}>EMI ~₹{Math.round(car.price * 0.022 / 1000)}k/mo</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setShowEnquiry(true)} className="cta-running-border" style={{ fontSize: 10, padding: '9px 16px' }}>Enquire</button>
            <Link href={`/inventory/${car.id}`} style={{ background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.12)', padding: '9px 16px', fontFamily: 'var(--font-display)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textDecoration: 'none', display: 'inline-block', transition: 'border-color 0.2s', textTransform: 'uppercase' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--orange)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)')}
            >Details</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Top orange accent line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--orange), var(--amber), transparent)', opacity: 0.6 }} />

        {/* Image area */}
        <div style={{ height: 190, background: 'linear-gradient(135deg, rgba(255,128,0,0.05) 0%, rgba(232,160,32,0.03) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ filter: 'drop-shadow(0 8px 24px rgba(255,128,0,0.3))', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1) translateY(-4px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1) translateY(0)')}
          >{car.emoji}</span>
          {/* Wishlist */}
          <button onClick={() => setWishlisted(!wishlisted)} style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(6,6,6,0.6)', border: `1px solid ${wishlisted ? 'rgba(231,76,60,0.5)' : 'rgba(255,255,255,0.1)'}`, width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 14, color: wishlisted ? '#E74C3C' : 'var(--text-3)', transition: 'all 0.2s', backdropFilter: 'blur(8px)' }}>♥</button>
          {car.certified && (
            <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(6,6,6,0.7)', backdropFilter: 'blur(8px)', border: '1px solid rgba(46,204,113,0.4)', color: '#2ECC71', fontSize: 9, fontWeight: 600, letterSpacing: '0.12em', padding: '4px 9px', textTransform: 'uppercase' }}>✓ CERTIFIED</div>
          )}
          {/* Shimmer overlay on hover */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%)', backgroundSize: '400px 100%', backgroundRepeat: 'no-repeat', pointerEvents: 'none' }} />
        </div>

        {/* Info */}
        <div style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <p style={{ fontSize: 9, color: 'var(--text-3)', letterSpacing: '0.12em', marginBottom: 3, textTransform: 'uppercase' }}>{car.year} · {car.body}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>{car.name}</h3>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700, color: 'var(--orange)', lineHeight: 1 }}>₹{(car.price / 100000).toFixed(1)}L</p>
              <p style={{ fontSize: 9, color: 'var(--text-3)', marginTop: 2 }}>~₹{Math.round(car.price * 0.022 / 1000)}k/mo</p>
            </div>
          </div>

          {/* Specs pills */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
            {[`${(car.km/1000).toFixed(0)}k km`, car.fuel, car.transmission.slice(0,4)].map(s => (
              <span key={s} style={{ fontSize: 10, color: 'var(--text-2)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '3px 8px', letterSpacing: '0.04em' }}>{s}</span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button onClick={() => setShowEnquiry(true)} className="cta-running-border" style={{ fontSize: 10, padding: '10px', width: '100%', justifyContent: 'center' }}>Enquire</button>
            <Link href={`/inventory/${car.id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', fontFamily: 'var(--font-display)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s', textTransform: 'uppercase' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = 'var(--orange)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text)'; }}
            >Details</Link>
          </div>
        </div>
      </div>

      {/* Enquiry modal */}
      {showEnquiry && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }} onClick={() => setShowEnquiry(false)}>
          <div className="glass-card" style={{ padding: 36, width: 420, position: 'relative' }} onClick={e => e.stopPropagation()}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--orange), var(--amber))' }} />
            <button onClick={() => setShowEnquiry(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-2)', fontSize: 18, cursor: 'pointer' }}>✕</button>
            <p style={{ fontSize: 9, color: 'var(--orange)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 6, textTransform: 'uppercase' }}>Enquire</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{car.name}</h3>
            {['Full Name', 'Phone Number', 'Message'].map(f => (
              <div key={f} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.1em', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>{f}</label>
                {f === 'Message' ? (
                  <textarea style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text)', padding: '10px 14px', width: '100%', resize: 'none', height: 80, fontFamily: 'var(--font-body)', fontSize: 13, outline: 'none' }} placeholder={`Enter ${f.toLowerCase()}`} />
                ) : (
                  <input style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text)', padding: '10px 14px', width: '100%', fontFamily: 'var(--font-body)', fontSize: 13, outline: 'none' }} placeholder={`Enter ${f.toLowerCase()}`} />
                )}
              </div>
            ))}
            <button onClick={() => setShowEnquiry(false)} className="cta-running-border" style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '13px' }}>Submit Enquiry</button>
          </div>
        </div>
      )}
    </>
  );
}
