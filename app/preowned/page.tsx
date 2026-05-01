'use client';
import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CARS } from '../data/cars';

const CITIES = ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai', 'Pune', 'Delhi NCR'];
const MAKES = ['All', 'Maruti', 'Hyundai', 'Honda', 'Toyota', 'Tata', 'Mahindra', 'BMW', 'Audi', 'Mercedes'];

export default function PreownedPage() {
  const [city, setCity] = useState('Bengaluru');
  const [make, setMake] = useState('All');
  const [maxPrice, setMaxPrice] = useState(3000000);

  const filtered = CARS.filter(c =>
    (make === 'All' || c.make === make) && c.price <= maxPrice
  ).slice(0, 12);

  const fmt = (n: number) => `₹${(n / 100000).toFixed(0)}L`;

  return (
    <main style={{ background: '#070b0f', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Navbar />

      {/* Brand identity bar */}
      <div style={{ paddingTop: 72, background: '#070b0f', borderBottom: '1px solid rgba(46,204,113,0.15)' }}>
        <div style={{ padding: '12px 40px', display: 'flex', alignItems: 'center', gap: 16, maxWidth: 1400, margin: '0 auto' }}>
          <Link href="/" style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textDecoration: 'none', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>MODX Crew</Link>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>→</span>
          <span style={{ fontSize: 10, color: '#2ECC71', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>MODX Preowned</span>
        </div>
      </div>

      {/* HERO */}
      <section style={{ padding: '90px 40px 80px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, #0a1a10 0%, #070b0f 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(46,204,113,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(46,204,113,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: -100, top: -100, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(46,204,113,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ width: 32, height: 2, background: '#2ECC71', display: 'block' }} />
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: '#2ECC71', textTransform: 'uppercase' }}>MODX Preowned</p>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 7vw, 96px)', fontWeight: 800, lineHeight: 0.9, marginBottom: 24, letterSpacing: '-0.02em' }}>
            Every car.<br />
            <span style={{ color: '#2ECC71' }}>Every city.</span><br />
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>Every budget.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, maxWidth: 460, lineHeight: 1.8, marginBottom: 40 }}>The widest selection of verified preowned cars across six cities. Same MODX trust mark. Bigger inventory.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {CITIES.map(c => (
              <button key={c} onClick={() => setCity(c)} style={{ background: city === c ? '#2ECC71' : 'rgba(46,204,113,0.08)', border: `1px solid ${city === c ? '#2ECC71' : 'rgba(46,204,113,0.2)'}`, color: city === c ? '#070b0f' : '#2ECC71', padding: '9px 18px', cursor: 'pointer', fontSize: 12, fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.06em', transition: 'all 0.2s' }}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{ background: 'rgba(46,204,113,0.06)', borderTop: '1px solid rgba(46,204,113,0.1)', borderBottom: '1px solid rgba(46,204,113,0.1)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 40px', display: 'flex', gap: 0 }}>
          {[['2,400+','Cars across India'],['6','Cities'],['₹2L','Starting price'],['48h','Delivery possible']].map(([n,l], i) => (
            <div key={l} style={{ flex: 1, textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(46,204,113,0.15)' : 'none', padding: '0 24px' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: '#2ECC71', lineHeight: 1, marginBottom: 4 }}>{n}</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Browse section */}
      <section style={{ padding: '60px 40px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {/* Filters */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 36, alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Make</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {MAKES.slice(0, 7).map(m => <button key={m} onClick={() => setMake(m)} style={{ background: make === m ? '#2ECC71' : 'rgba(46,204,113,0.06)', border: `1px solid ${make === m ? '#2ECC71' : 'rgba(46,204,113,0.15)'}`, color: make === m ? '#070b0f' : 'rgba(255,255,255,0.5)', padding: '7px 14px', cursor: 'pointer', fontSize: 12, transition: 'all 0.15s' }}>{m}</button>)}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', minWidth: 240 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>Budget</p>
                <p style={{ fontSize: 12, color: '#2ECC71', fontFamily: 'var(--font-display)', fontWeight: 600 }}>Up to {fmt(maxPrice)}</p>
              </div>
              <input type="range" min={200000} max={8000000} step={100000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} style={{ width: '100%', accentColor: '#2ECC71' }} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Showing {filtered.length} cars in <span style={{ color: '#2ECC71' }}>{city}</span></p>
            <Link href="/inventory" style={{ fontSize: 12, color: '#2ECC71', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', border: '1px solid rgba(46,204,113,0.3)', padding: '8px 16px', transition: 'all 0.2s' }}>View Full Inventory →</Link>
          </div>

          {/* Car grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(46,204,113,0.08)' }}>
            {filtered.map(car => (
              <div key={car.id} style={{ background: '#0d1410', padding: 20, transition: 'background 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#111b15')}
                onMouseLeave={e => (e.currentTarget.style.background = '#0d1410')}
              >
                <div style={{ height: 140, background: '#0a1209', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, marginBottom: 14 }}>{car.emoji}</div>
                {car.certified && <div style={{ display: 'inline-block', fontSize: 9, background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.3)', color: '#2ECC71', padding: '2px 8px', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>✓ Verified</div>}
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>{car.year} · {car.ownership}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.9)', marginBottom: 4 }}>{car.name}</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 12 }}>{(car.km/1000).toFixed(0)}k km · {car.fuel}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: '#2ECC71' }}>{fmt(car.price)}</p>
                  <Link href={`/inventory/${car.id}`} style={{ fontSize: 10, color: '#2ECC71', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>View →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Crew */}
      <div style={{ padding: '40px 40px', background: 'rgba(46,204,113,0.04)', borderTop: '1px solid rgba(46,204,113,0.1)', textAlign: 'center' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back to MODX Crew</Link>
        <span style={{ margin: '0 20px', color: 'rgba(255,255,255,0.1)' }}>|</span>
        <Link href="/culture" style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: '#9B59B6', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>MODX Culture →</Link>
      </div>

      <Footer />
    </main>
  );
}
