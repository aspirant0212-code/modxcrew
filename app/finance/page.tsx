'use client';
import { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BANKS = [
  { name: 'HDFC Bank', rate: 8.5, maxTenure: 84, logo: '🏦', badge: 'Recommended', processing: '0.5%', time: '2 hours' },
  { name: 'ICICI Bank', rate: 8.75, maxTenure: 84, logo: '🏛', badge: 'Fast Approval', processing: '0.5%', time: '4 hours' },
  { name: 'SBI', rate: 7.9, maxTenure: 84, logo: '🏢', badge: 'Lowest Rate', processing: '0.25%', time: '24 hours' },
  { name: 'Axis Bank', rate: 9.0, maxTenure: 72, logo: '🏗', badge: '', processing: '1%', time: '6 hours' },
  { name: 'Kotak Mahindra', rate: 9.25, maxTenure: 72, logo: '🔷', badge: '', processing: '1%', time: '8 hours' },
  { name: 'Yes Bank', rate: 9.5, maxTenure: 60, logo: '💎', badge: 'High LTV', processing: '1.5%', time: '12 hours' },
];

const STEPS = ['Loan Details', 'Personal Info', 'Employment', 'Documents', 'Review & Submit'];

type DocStatus = 'pending' | 'uploaded' | 'verified';
const DOCS_REQUIRED: { name: string; desc: string }[] = [
  { name: 'PAN Card', desc: 'Self-attested copy' },
  { name: 'Aadhaar Card', desc: 'Front & back' },
  { name: 'Income Proof', desc: 'Last 3 months salary slips or ITR' },
  { name: 'Bank Statement', desc: 'Last 6 months' },
  { name: 'Address Proof', desc: 'Utility bill or passport' },
];

export default function FinancePage() {
  const [loanAmount, setLoanAmount] = useState(1200000);
  const [tenure, setTenure] = useState(60);
  const [selectedBank, setSelectedBank] = useState(0);
  const [appStep, setAppStep] = useState(0);
  const [showApp, setShowApp] = useState(false);
  const [docStatus, setDocStatus] = useState<Record<string, DocStatus>>({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', dob: '', pan: '', employer: '', income: '', empType: 'salaried' });
  const upd = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const bank = BANKS[selectedBank];
  const monthlyRate = bank.rate / 12 / 100;
  const emi = useMemo(() => loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1), [loanAmount, monthlyRate, tenure]);
  const totalPay = emi * tenure;
  const totalInt = totalPay - loanAmount;
  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  const inputStyle = { background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '12px 16px', width: '100%', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' };
  const labelStyle: React.CSSProperties = { fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.12em', fontFamily: 'var(--font-display)', display: 'block', marginBottom: 8, textTransform: 'uppercase' };

  const toggleDoc = (name: string) => {
    setDocStatus(prev => {
      const cur = prev[name] ?? 'pending';
      return { ...prev, [name]: cur === 'pending' ? 'uploaded' : cur === 'uploaded' ? 'verified' : 'pending' };
    });
  };

  return (
    <main style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ paddingTop: 72 }}>

        {/* Hero */}
        <section style={{ padding: '80px 40px 60px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -60, top: -60, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: 12, textTransform: 'uppercase' }}>Finance</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 64, fontWeight: 800, lineHeight: 0.95, marginBottom: 20 }}>Drive now.<br /><span style={{ color: 'var(--gold)' }}>Pay smart.</span></h1>
              <p style={{ color: 'var(--text-2)', fontSize: 15, lineHeight: 1.8, marginBottom: 32, maxWidth: 400 }}>Rates from 7.9% p.a. Pre-approval in 2 hours. 12 partner banks competing for your business — you pick the best deal.</p>
              <div style={{ display: 'flex', gap: 32, marginBottom: 36 }}>
                {[{ n: '7.9%', l: 'Rates from' }, { n: '2h', l: 'Pre-approval' }, { n: '12', l: 'Partner banks' }].map(s => (
                  <div key={s.l}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: 'var(--gold)', lineHeight: 1 }}>{s.n}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{s.l}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowApp(true)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '15px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Apply Now — Free →</button>
            </div>

            {/* Live EMI card */}
            <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', padding: 36 }}>
              <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', marginBottom: 20, textTransform: 'uppercase' }}>Quick Calculator</p>
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'var(--font-display)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Loan Amount</span>
                  <span style={{ fontSize: 13, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{fmt(loanAmount)}</span>
                </div>
                <input type="range" min={200000} max={6000000} step={50000} value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'var(--font-display)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Tenure</span>
                  <span style={{ fontSize: 13, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{tenure} months</span>
                </div>
                <input type="range" min={12} max={84} step={12} value={tenure} onChange={e => setTenure(Number(e.target.value))} />
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
                <p style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 4, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Monthly EMI at {bank.rate}%</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, color: 'var(--text)', lineHeight: 1, marginBottom: 12 }}>{fmt(Math.round(emi))}</p>
                <div style={{ display: 'flex', gap: 20 }}>
                  <div><p style={{ fontSize: 11, color: 'var(--text-3)' }}>Total Interest</p><p style={{ fontSize: 13, color: 'var(--text-2)' }}>{fmt(Math.round(totalInt))}</p></div>
                  <div><p style={{ fontSize: 11, color: 'var(--text-3)' }}>Total Payable</p><p style={{ fontSize: 13, color: 'var(--text-2)' }}>{fmt(Math.round(totalPay))}</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bank tie-ups */}
        <section style={{ padding: '80px 40px' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>Partner Banks</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, lineHeight: 1 }}>Compare offers.<br /><span style={{ color: 'var(--text-2)' }}>Pick your rate.</span></h2>
              <p style={{ fontSize: 13, color: 'var(--text-2)', maxWidth: 280 }}>We submit your application to all partner banks simultaneously. You choose the best offer.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border)' }}>
              {BANKS.map((b, i) => (
                <div key={b.name} onClick={() => setSelectedBank(i)} style={{ background: selectedBank === i ? 'var(--surface-3)' : 'var(--surface-2)', padding: 28, cursor: 'pointer', borderTop: selectedBank === i ? '2px solid var(--gold)' : '2px solid transparent', transition: 'all 0.2s', position: 'relative' }}>
                  {b.badge && <span style={{ position: 'absolute', top: 20, right: 20, fontSize: 9, background: 'var(--gold-dim)', border: '1px solid rgba(201,168,76,0.3)', color: 'var(--gold)', padding: '3px 8px', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{b.badge}</span>}
                  <span style={{ fontSize: 28, display: 'block', marginBottom: 12 }}>{b.logo}</span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{b.name}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, color: 'var(--gold)', lineHeight: 1, marginBottom: 12 }}>{b.rate}% <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--text-3)' }}>p.a.</span></p>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[{ l: 'Max tenure', v: `${b.maxTenure} months` }, { l: 'Processing fee', v: b.processing }, { l: 'Approval time', v: b.time }].map(r => (
                      <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{r.l}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                  {selectedBank === i && (
                    <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 6, height: 6, background: 'var(--gold)', borderRadius: '50%', display: 'block' }} />
                      <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Selected</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <button onClick={() => setShowApp(true)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '15px 48px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Apply with {bank.name} →</button>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section style={{ padding: '80px 40px', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>Process</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, marginBottom: 48, lineHeight: 1 }}>Approved in 5 steps.</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, background: 'var(--border)' }}>
              {[
                { n: '01', t: 'Fill Form', d: '5-minute application with basic personal and employment details.' },
                { n: '02', t: 'Upload Docs', d: 'PAN, Aadhaar, income proof, bank statement. Secure upload.' },
                { n: '03', t: 'Bank Review', d: 'Our partner banks review your profile within 2 hours.' },
                { n: '04', t: 'Pick Offer', d: 'We present the best offers from all eligible banks. You choose.' },
                { n: '05', t: 'Drive Away', d: 'Loan disbursed directly. Drive your car within 48 hours.' },
              ].map(s => (
                <div key={s.n} style={{ background: 'var(--surface-2)', padding: 28 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 800, color: 'rgba(255,255,255,0.05)', lineHeight: 1, marginBottom: 16 }}>{s.n}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.t}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.6 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* APPLICATION MODAL */}
      {showApp && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 500, overflowY: 'auto', padding: '40px 20px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto', background: 'var(--surface-2)', border: '1px solid var(--border-hover)' }}>
            {/* Modal header */}
            <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>Loan Application</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>{bank.name} · {bank.rate}% p.a.</p>
              </div>
              <button onClick={() => setShowApp(false)} style={{ background: 'none', border: 'none', color: 'var(--text-2)', fontSize: 20, cursor: 'pointer' }}>✕</button>
            </div>

            {/* Steps */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
              {STEPS.map((s, i) => (
                <div key={s} onClick={() => i < appStep && setAppStep(i)} style={{ flex: 1, padding: '12px 0', textAlign: 'center', borderBottom: appStep === i ? '2px solid var(--gold)' : '2px solid transparent', cursor: i < appStep ? 'pointer' : 'default' }}>
                  <span style={{ fontSize: 9, fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase', color: appStep === i ? 'var(--gold)' : i < appStep ? '#2ECC71' : 'var(--text-3)' }}>{i < appStep ? '✓ ' : ''}{s}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: 32 }}>
              {/* Step 0: Loan Details */}
              {appStep === 0 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Loan Details</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    <div>
                      <label style={labelStyle}>Loan Amount</label>
                      <input style={inputStyle} type="number" placeholder="1200000" value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} />
                      <p style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{fmt(loanAmount)}</p>
                    </div>
                    <div>
                      <label style={labelStyle}>Tenure (months)</label>
                      <select style={{ ...inputStyle, cursor: 'pointer' }} value={tenure} onChange={e => setTenure(Number(e.target.value))}>
                        {[12,24,36,48,60,72,84].map(t => <option key={t} value={t}>{t} months</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ background: 'var(--surface-3)', padding: 20, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 2 }}>Your EMI at {bank.rate}% with {bank.name}</p>
                      <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--gold)' }}>{fmt(Math.round(emi))}/mo</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: 11, color: 'var(--text-3)' }}>Total payable</p>
                      <p style={{ fontSize: 16, fontWeight: 500 }}>{fmt(Math.round(totalPay))}</p>
                    </div>
                  </div>
                  <button onClick={() => setAppStep(1)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Next →</button>
                </div>
              )}

              {/* Step 1: Personal Info */}
              {appStep === 1 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Personal Information</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                    {[['Full Name','name','Your full name'],['Phone','phone','+91 XXXXX'],['Email','email','you@email.com'],['Date of Birth','dob','DD/MM/YYYY'],['PAN Number','pan','ABCDE1234F']].map(([l,k,ph]) => (
                      <div key={k} style={k === 'name' ? { gridColumn: '1 / -1' } : {}}>
                        <label style={labelStyle}>{l}</label>
                        <input style={inputStyle} placeholder={ph} value={(form as Record<string,string>)[k]} onChange={e => upd(k, e.target.value)} />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={() => setAppStep(0)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                    <button onClick={() => setAppStep(2)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Next →</button>
                  </div>
                </div>
              )}

              {/* Step 2: Employment */}
              {appStep === 2 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Employment Details</h3>
                  <div style={{ marginBottom: 20 }}>
                    <label style={labelStyle}>Employment Type</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['salaried', 'self-employed', 'business'].map(t => (
                        <button key={t} onClick={() => upd('empType', t)} style={{ background: form.empType === t ? 'var(--gold)' : 'var(--surface-3)', border: `1px solid ${form.empType === t ? 'var(--gold)' : 'var(--border)'}`, color: form.empType === t ? 'var(--black)' : 'var(--text-2)', padding: '10px 20px', cursor: 'pointer', fontSize: 13, transition: 'all 0.15s', textTransform: 'capitalize' }}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                    {[['Employer/Company','employer','Company name'],['Monthly Income (Net)','income','₹ after tax']].map(([l,k,ph]) => (
                      <div key={k}><label style={labelStyle}>{l}</label><input style={inputStyle} placeholder={ph} value={(form as Record<string,string>)[k]} onChange={e => upd(k, e.target.value)} /></div>
                    ))}
                  </div>
                  <div style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', padding: 16, marginBottom: 24 }}>
                    <p style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.6 }}>💡 Minimum income required: ₹25,000/month for salaried, ₹3L annual for self-employed. EMI should not exceed 50% of net monthly income.</p>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={() => setAppStep(1)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                    <button onClick={() => setAppStep(3)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Next →</button>
                  </div>
                </div>
              )}

              {/* Step 3: Documents */}
              {appStep === 3 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Upload Documents</h3>
                  <p style={{ color: 'var(--text-2)', fontSize: 13, marginBottom: 24 }}>All uploads are encrypted and shared only with your selected bank.</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                    {DOCS_REQUIRED.map(doc => {
                      const status = docStatus[doc.name] ?? 'pending';
                      return (
                        <div key={doc.name} onClick={() => toggleDoc(doc.name)} style={{ background: 'var(--surface-3)', border: `1px solid ${status === 'verified' ? 'rgba(46,204,113,0.4)' : status === 'uploaded' ? 'rgba(201,168,76,0.3)' : 'var(--border)'}`, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                          <div>
                            <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{doc.name}</p>
                            <p style={{ fontSize: 11, color: 'var(--text-3)' }}>{doc.desc}</p>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 11, fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase', color: status === 'verified' ? '#2ECC71' : status === 'uploaded' ? 'var(--gold)' : 'var(--text-3)' }}>
                              {status === 'verified' ? '✓ Verified' : status === 'uploaded' ? '⬆ Uploaded' : '+ Upload'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 24 }}>Click any document to simulate upload/verify. Accepted: PDF, JPG, PNG up to 5MB each.</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={() => setAppStep(2)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                    <button onClick={() => setAppStep(4)} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase' }}>Review Application →</button>
                  </div>
                </div>
              )}

              {/* Step 4: Review */}
              {appStep === 4 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Review & Submit</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--border)', marginBottom: 24 }}>
                    {[
                      { l: 'Bank', v: bank.name },
                      { l: 'Interest Rate', v: `${bank.rate}% p.a.` },
                      { l: 'Loan Amount', v: fmt(loanAmount) },
                      { l: 'Tenure', v: `${tenure} months` },
                      { l: 'Monthly EMI', v: fmt(Math.round(emi)) },
                      { l: 'Total Payable', v: fmt(Math.round(totalPay)) },
                      { l: 'Applicant', v: form.name || 'Not filled' },
                      { l: 'Employment', v: form.empType },
                    ].map(r => (
                      <div key={r.l} style={{ background: 'var(--surface-3)', padding: '14px 18px' }}>
                        <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 2, textTransform: 'uppercase' }}>{r.l}</p>
                        <p style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>{r.v}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(46,204,113,0.05)', border: '1px solid rgba(46,204,113,0.2)', padding: 16, marginBottom: 24 }}>
                    <p style={{ fontSize: 12, color: '#2ECC71', lineHeight: 1.6 }}>✓ Your application will be reviewed by {bank.name} within {bank.time}. A MODX crew member will contact you on your registered number to confirm next steps.</p>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={() => setAppStep(3)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '13px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back</button>
                    <button onClick={() => { setShowApp(false); setAppStep(0); }} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '14px 36px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase', flex: 1 }}>Submit Application ✓</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
