'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const STEPS = ['Car Details', 'Condition', 'Instant Quote', 'Next Step', 'Confirmation'];

const BODY_TYPES = ['Hatchback', 'Sedan', 'SUV', 'Coupe', 'MUV', 'Luxury'];
const MAKES = ['Maruti', 'Hyundai', 'Honda', 'Toyota', 'Tata', 'Mahindra', 'BMW', 'Audi', 'Mercedes', 'Kia', 'Volkswagen', 'Skoda', 'Other'];

export default function SellPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ reg: '', make: '', model: '', year: '', km: '', fuel: '', transmission: '', body: '' });
  const [condition, setCondition] = useState({ accidents: false, service: true, tyres: 'good', interior: 'clean', exterior: 'minor' });
  const [quoteRange] = useState({ low: 1050000, high: 1250000 });
  const [nextAction, setNextAction] = useState<'sell' | 'trade' | null>(null);

  const upd = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = { background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '12px 16px', width: '100%', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' };
  const labelStyle: React.CSSProperties = { fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.12em', fontFamily: 'var(--font-display)', display: 'block', marginBottom: 8, textTransform: 'uppercase' };
  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <main style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ paddingTop: 72 }}>
        {/* Header */}
        <div style={{ padding: '60px 40px 48px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: 12, textTransform: 'uppercase' }}>Sell / Trade-in</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 800, lineHeight: 0.95, marginBottom: 16 }}>Get your<br /><span style={{ color: 'var(--gold)' }}>instant quote.</span></h1>
            <p style={{ color: 'var(--text-2)', fontSize: 15 }}>3 minutes. No obligation. Transparent breakdown.</p>
          </div>
        </div>

        {/* Step indicator */}
        <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 40px' }}>
          <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, textAlign: 'center', padding: '16px 0', position: 'relative', borderBottom: step === i ? '2px solid var(--gold)' : '2px solid transparent', transition: 'border-color 0.3s' }}>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase', color: step === i ? 'var(--gold)' : i < step ? 'var(--text-2)' : 'var(--text-3)', transition: 'color 0.3s' }}>{i + 1}. {s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form content */}
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 40px' }}>

          {/* Step 0 — Car Details */}
          {step === 0 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Tell us about your car</h2>
              <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 36 }}>Just the essentials — takes 60 seconds.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Registration Number</label><input style={inputStyle} placeholder="KA 01 XX 0000" value={form.reg} onChange={e => upd('reg', e.target.value)} /></div>
                <div><label style={labelStyle}>Make</label><select style={{ ...inputStyle, cursor: 'pointer' }} value={form.make} onChange={e => upd('make', e.target.value)}><option value="">Select Make</option>{MAKES.map(m => <option key={m}>{m}</option>)}</select></div>
                <div><label style={labelStyle}>Model</label><input style={inputStyle} placeholder="e.g. Creta SX+" value={form.model} onChange={e => upd('model', e.target.value)} /></div>
                <div><label style={labelStyle}>Year</label><input style={inputStyle} type="number" placeholder="2020" value={form.year} onChange={e => upd('year', e.target.value)} /></div>
                <div><label style={labelStyle}>Kilometres Driven</label><input style={inputStyle} type="number" placeholder="35000" value={form.km} onChange={e => upd('km', e.target.value)} /></div>
                <div><label style={labelStyle}>Fuel Type</label><select style={{ ...inputStyle, cursor: 'pointer' }} value={form.fuel} onChange={e => upd('fuel', e.target.value)}><option value="">Select</option>{['Petrol','Diesel','Electric','Hybrid'].map(f => <option key={f}>{f}</option>)}</select></div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Body Type</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {BODY_TYPES.map(b => <button key={b} onClick={() => upd('body', b)} style={{ background: form.body === b ? 'var(--gold)' : 'var(--surface-3)', border: `1px solid ${form.body === b ? 'var(--gold)' : 'var(--border)'}`, color: form.body === b ? 'var(--black)' : 'var(--text-2)', padding: '9px 18px', cursor: 'pointer', fontSize: 13, transition: 'all 0.15s', fontFamily: 'var(--font-body)' }}>{b}</button>)}
                </div>
              </div>
              <button onClick={() => setStep(1)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 40px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase', marginTop: 20 }}>Next: Condition →</button>
            </div>
          )}

          {/* Step 1 — Condition */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Car condition</h2>
              <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 36 }}>Be honest — our engineers will verify. Accurate info = better quote.</p>

              {/* Accident history */}
              <div style={{ marginBottom: 28 }}>
                <label style={labelStyle}>Has the car been in any accidents?</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[{ v: false, l: 'No accidents' }, { v: true, l: 'Yes, one or more' }].map(o => (
                    <button key={String(o.v)} onClick={() => setCondition(c => ({ ...c, accidents: o.v }))} style={{ background: condition.accidents === o.v ? (o.v ? 'rgba(192,57,43,0.15)' : 'rgba(46,204,113,0.1)') : 'var(--surface-3)', border: `1px solid ${condition.accidents === o.v ? (o.v ? 'rgba(192,57,43,0.4)' : 'rgba(46,204,113,0.3)') : 'var(--border)'}`, color: condition.accidents === o.v ? (o.v ? '#E74C3C' : '#2ECC71') : 'var(--text-2)', padding: '12px 24px', cursor: 'pointer', fontSize: 13, transition: 'all 0.2s' }}>{o.l}</button>
                  ))}
                </div>
              </div>

              {[
                { label: 'Exterior Condition', key: 'exterior', opts: ['excellent', 'minor', 'moderate', 'major'] },
                { label: 'Interior Condition', key: 'interior', opts: ['clean', 'minor wear', 'needs cleaning', 'significant damage'] },
                { label: 'Tyre Condition', key: 'tyres', opts: ['new', 'good', 'fair', 'needs replacement'] },
              ].map(field => (
                <div key={field.key} style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>{field.label}</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {field.opts.map(o => (
                      <button key={o} onClick={() => setCondition(c => ({ ...c, [field.key]: o }))} style={{ background: (condition as Record<string, string | boolean>)[field.key] === o ? 'var(--gold-dim)' : 'var(--surface-3)', border: `1px solid ${(condition as Record<string, string | boolean>)[field.key] === o ? 'rgba(201,168,76,0.3)' : 'var(--border)'}`, color: (condition as Record<string, string | boolean>)[field.key] === o ? 'var(--gold)' : 'var(--text-2)', padding: '9px 18px', cursor: 'pointer', fontSize: 13, transition: 'all 0.15s', textTransform: 'capitalize' }}>{o}</button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Photo upload */}
              <div style={{ background: 'var(--surface-3)', border: '1px dashed var(--border-hover)', padding: '28px', textAlign: 'center', marginBottom: 32, cursor: 'pointer' }}>
                <p style={{ fontSize: 24, marginBottom: 8 }}>📷</p>
                <p style={{ color: 'var(--text-2)', fontSize: 13 }}>Upload photos (optional)</p>
                <p style={{ color: 'var(--gold)', fontSize: 11, marginTop: 4, fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>Improves quote accuracy by up to 15%</p>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(0)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 28px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                <button onClick={() => setStep(2)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 40px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Get My Quote →</button>
              </div>
            </div>
          )}

          {/* Step 2 — Quote */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Your instant quote</h2>
              <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 36 }}>Based on market data, condition, and demand for your car.</p>
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', padding: 36, marginBottom: 24, textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Estimated Value</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>{fmt(quoteRange.low)} — {fmt(quoteRange.high)}</p>
                <p style={{ color: 'var(--text-3)', fontSize: 12 }}>Subject to physical inspection · Valid 48 hours</p>
              </div>
              {/* Breakdown */}
              <div style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', padding: 24, marginBottom: 32 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 16, letterSpacing: '0.06em', textTransform: 'uppercase' }}>What affected your quote</p>
                {[
                  { label: 'Base market value for make/model', val: '+₹12.8L', positive: true },
                  { label: '1st owner with service history', val: '+₹0.5L', positive: true },
                  { label: 'High demand body type (SUV)', val: '+₹0.3L', positive: true },
                  { label: 'Minor exterior wear noted', val: '-₹0.2L', positive: false },
                  { label: 'Kilometres above average for year', val: '-₹0.3L', positive: false },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{r.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: r.positive ? '#2ECC71' : '#E74C3C', fontFamily: 'var(--font-display)' }}>{r.val}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(1)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 28px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 40px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Accept Quote →</button>
              </div>
            </div>
          )}

          {/* Step 3 — Next step */}
          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>What would you like to do?</h2>
              <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 36 }}>Sell outright — or put the value toward your next car.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--border)', marginBottom: 32 }}>
                {[
                  { key: 'sell', icon: '💰', title: 'Sell Outright', desc: 'Get the full amount directly in your bank account. We handle RTO transfer and paperwork.' },
                  { key: 'trade', icon: '🔄', title: 'Trade-in / Upgrade', desc: 'Use your car\'s value as a down payment toward any car in our inventory.' },
                ].map(o => (
                  <div key={o.key} onClick={() => setNextAction(o.key as 'sell' | 'trade')} style={{ background: nextAction === o.key ? 'var(--surface-3)' : 'var(--surface-2)', padding: 32, cursor: 'pointer', borderTop: nextAction === o.key ? '2px solid var(--gold)' : '2px solid transparent', transition: 'all 0.2s' }}>
                    <span style={{ fontSize: 32, display: 'block', marginBottom: 12 }}>{o.icon}</span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{o.title}</h3>
                    <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{o.desc}</p>
                  </div>
                ))}
              </div>
              {/* Schedule inspection */}
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', padding: 24, marginBottom: 32 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 12, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Schedule Inspection</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {['Mon Feb 10, 10am', 'Mon Feb 10, 2pm', 'Tue Feb 11, 11am', 'Tue Feb 11, 3pm'].map(slot => (
                    <button key={slot} style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '12px', fontSize: 13, cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'var(--font-body)' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)'; }}
                    >{slot}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(2)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 28px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                <button onClick={() => setStep(4)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 40px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Confirm →</button>
              </div>
            </div>
          )}

          {/* Step 4 — Confirmation */}
          {step === 4 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 64, marginBottom: 24 }}>✅</div>
              <p style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>All Done</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, marginBottom: 16, lineHeight: 1 }}>You&apos;re booked in.</h2>
              <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>Our crew will call you within 2 hours to confirm. Your inspection is scheduled and your quote is locked for 48 hours.</p>
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', padding: 28, maxWidth: 440, margin: '0 auto 32px', textAlign: 'left' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 16, letterSpacing: '0.06em', textTransform: 'uppercase' }}>What happens next</p>
                {['Crew calls to confirm slot (within 2h)', 'Engineer inspects your car at your location', 'Final offer confirmed in writing', 'Payment same day if you accept'].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                    <span style={{ width: 20, height: 20, background: 'var(--gold)', color: 'var(--black)', fontSize: 11, fontFamily: 'var(--font-display)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{s}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(0)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 40px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Sell Another Car</button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
