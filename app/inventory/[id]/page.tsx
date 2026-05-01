'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CarCard from '../../components/CarCard';
import { CARS } from '../../data/cars';

const INSPECTION_ITEMS = [
  { label: 'Engine & Transmission', status: 'good' },
  { label: 'Brakes & Suspension', status: 'good' },
  { label: 'Electrical Systems', status: 'good' },
  { label: 'AC & Climate Control', status: 'good' },
  { label: 'Body & Paint', status: 'warn' },
  { label: 'Tyres & Wheels', status: 'good' },
  { label: 'Interior Condition', status: 'good' },
  { label: 'Safety Systems', status: 'good' },
];

const SERVICE_HISTORY = [
  { date: 'Jan 2024', desc: 'Major Service — Authorised Dealer', km: '20,000 km' },
  { date: 'Jul 2023', desc: 'Oil & Filter Change', km: '15,000 km' },
  { date: 'Jan 2023', desc: 'Minor Service — Authorised Dealer', km: '10,000 km' },
];

export default function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const car = CARS.find(c => c.id === id) ?? CARS[0];
  const similar = CARS.filter(c => c.id !== car.id && (c.body === car.body || c.make === car.make)).slice(0, 3);
  const [activeModal, setActiveModal] = useState<'testdrive' | 'offer' | null>(null);

  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
  const emi = Math.round(car.price * 0.022 / 1000);

  return (
    <main style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ paddingTop: 72 }}>
        {/* Breadcrumb */}
        <div style={{ padding: '16px 40px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <p style={{ fontSize: 12, color: 'var(--text-3)' }}>
              <Link href="/" style={{ color: 'var(--text-3)', textDecoration: 'none' }}>Home</Link>
              {' / '}
              <Link href="/inventory" style={{ color: 'var(--text-3)', textDecoration: 'none' }}>Inventory</Link>
              {' / '}
              <span style={{ color: 'var(--text-2)' }}>{car.name}</span>
            </p>
          </div>
        </div>

        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '40px 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48 }}>
            {/* LEFT */}
            <div>
              {/* Gallery */}
              <div style={{ height: 460, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, position: 'relative', marginBottom: 12, filter: 'drop-shadow(0 0 60px rgba(201,168,76,0.08))' }}>
                {car.emoji}
                {car.certified && (
                  <div style={{ position: 'absolute', top: 20, left: 20, background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.4)', color: '#2ECC71', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', padding: '6px 14px', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>✓ CREW CERTIFIED</div>
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 40 }}>
                {[1,2,3,4].map(n => (
                  <div key={n} style={{ height: 90, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, opacity: n === 1 ? 1 : 0.5, cursor: 'pointer' }}>{car.emoji}</div>
                ))}
              </div>

              {/* Specs grid */}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 20, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Vehicle Specs</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border)', marginBottom: 40 }}>
                {[
                  { k: 'Year', v: car.year },
                  { k: 'Kilometres', v: `${car.km.toLocaleString()} km` },
                  { k: 'Fuel', v: car.fuel },
                  { k: 'Transmission', v: car.transmission },
                  { k: 'Body Type', v: car.body },
                  { k: 'Ownership', v: car.ownership },
                  { k: 'Location', v: car.location },
                  { k: 'Condition', v: car.condition },
                  { k: 'Rating', v: `${car.rating} / 5.0` },
                ].map(s => (
                  <div key={s.k} style={{ background: 'var(--surface-2)', padding: '16px 18px' }}>
                    <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 4, textTransform: 'uppercase' }}>{s.k}</p>
                    <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{s.v}</p>
                  </div>
                ))}
              </div>

              {/* Inspection summary */}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 20, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Inspection Report</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--border)', marginBottom: 12 }}>
                {INSPECTION_ITEMS.map(item => (
                  <div key={item.label} style={{ background: 'var(--surface-2)', padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{item.label}</span>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.status === 'good' ? '#2ECC71' : '#F39C12', flexShrink: 0 }} />
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 40 }}>
                <span style={{ color: '#2ECC71' }}>● Good</span>&nbsp;&nbsp;<span style={{ color: '#F39C12' }}>● Minor attention needed</span>&nbsp;&nbsp;
                <a href="#" style={{ color: 'var(--gold)', fontSize: 12, textDecoration: 'none' }}>Download Full PDF Report →</a>
              </p>

              {/* Service history */}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 20, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Service History</h3>
              <div style={{ position: 'relative', paddingLeft: 24 }}>
                <div style={{ position: 'absolute', left: 4, top: 8, bottom: 8, width: 1, background: 'var(--border)' }} />
                {SERVICE_HISTORY.map((s, i) => (
                  <div key={i} style={{ position: 'relative', marginBottom: 20, paddingBottom: 20, borderBottom: i < SERVICE_HISTORY.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ position: 'absolute', left: -20, top: 6, width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', border: '2px solid var(--black)' }} />
                    <p style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', marginBottom: 2 }}>{s.date} · {s.km}</p>
                    <p style={{ fontSize: 13, color: 'var(--text-2)' }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — sticky CTA panel */}
            <div style={{ position: 'sticky', top: 88, height: 'fit-content' }}>
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', padding: 28 }}>
                <p style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 4, textTransform: 'uppercase' }}>{car.year} · {car.body} · {car.ownership}</p>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>{car.name}</h1>
                <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '16px 0', marginBottom: 16 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 800, color: 'var(--gold)', lineHeight: 1, marginBottom: 4 }}>{fmt(car.price)}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-3)' }}>EMI from ~₹{emi}k/mo · 7.9% p.a.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                  <button onClick={() => setActiveModal('testdrive')} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold-light)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'var(--gold)')}
                  >🚗 Book Test Drive</button>
                  <a href="https://wa.me/919800000000" style={{ display: 'block', textAlign: 'center', background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D366', padding: '13px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textDecoration: 'none', textTransform: 'uppercase' }}>💬 WhatsApp Us</a>
                  <button onClick={() => setActiveModal('offer')} style={{ background: 'transparent', color: 'var(--text)', border: '1px solid var(--border-hover)', padding: '13px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--gold)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                  >Make an Offer</button>
                </div>

                <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-3)' }}>
                  {['Free Test Drive', 'RC Transfer Help', '6M Warranty'].map(f => (
                    <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ color: 'var(--gold)' }}>✓</span>{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Similar Cars */}
          <div style={{ marginTop: 80, borderTop: '1px solid var(--border)', paddingTop: 48 }}>
            <p style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>You may also like</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 32 }}>Similar Cars</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border)' }}>
              {similar.map(c => <div key={c.id} style={{ background: 'var(--surface)' }}><CarCard car={c} /></div>)}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setActiveModal(null)}>
          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border-hover)', padding: 36, width: 420, position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setActiveModal(null)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-2)', fontSize: 18, cursor: 'pointer' }}>✕</button>
            <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', marginBottom: 6, textTransform: 'uppercase' }}>{activeModal === 'testdrive' ? 'Book Test Drive' : 'Make an Offer'}</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>{car.name}</h3>
            {['Full Name', 'Phone Number', activeModal === 'testdrive' ? 'Preferred Date' : 'Your Offer (₹)'].map(f => (
              <div key={f} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, color: 'var(--text-2)', letterSpacing: '0.08em', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>{f}</label>
                <input style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '11px 14px', width: '100%', fontFamily: 'var(--font-body)', fontSize: 13, outline: 'none' }} placeholder={`Enter ${f.toLowerCase()}`} />
              </div>
            ))}
            <button onClick={() => setActiveModal(null)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px', width: '100%', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', marginTop: 8, textTransform: 'uppercase' }}>Confirm</button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
