'use client';
import { useState } from 'react';
import { CARS } from '../data/cars';

type AdminTab = 'dashboard' | 'listings' | 'leads' | 'quotes' | 'finance';

const LEADS = [
  { id: 1, name: 'Arjun Mehta', phone: '+91 98765 43210', car: 'Hyundai Creta SX+', intent: 'Enquiry', status: 'new', time: '10 min ago', source: 'WhatsApp' },
  { id: 2, name: 'Priya Sharma', phone: '+91 87654 32109', car: 'BMW 3 Series', intent: 'Test Drive', status: 'contacted', time: '1h ago', source: 'Website' },
  { id: 3, name: 'Vikram Nair', phone: '+91 76543 21098', car: 'Tata Nexon EV', intent: 'Finance', status: 'qualified', time: '3h ago', source: 'Walk-in' },
  { id: 4, name: 'Sneha Rao', phone: '+91 65432 10987', car: 'Honda City ZX', intent: 'Enquiry', status: 'closed', time: '1d ago', source: 'Instagram' },
  { id: 5, name: 'Rohan Desai', phone: '+91 54321 09876', car: 'Audi Q5', intent: 'Make Offer', status: 'new', time: '2d ago', source: 'Website' },
];

const QUOTES = [
  { id: 1, reg: 'KA 01 AB 1234', car: 'Hyundai Creta 2021', owner: 'Karthik S', quote: 1050000, status: 'pending', submitted: '2h ago' },
  { id: 2, reg: 'KA 05 CD 5678', car: 'Toyota Fortuner 2020', owner: 'Meena R', quote: 2800000, status: 'inspection', submitted: '1d ago' },
  { id: 3, reg: 'MH 12 EF 9012', car: 'BMW X1 2019', owner: 'Suresh P', quote: 1800000, status: 'accepted', submitted: '2d ago' },
  { id: 4, reg: 'TN 09 GH 3456', car: 'Maruti Swift 2022', owner: 'Divya K', quote: 720000, status: 'rejected', submitted: '3d ago' },
];

const FINANCE_APPS = [
  { id: 1, name: 'Arjun Mehta', amount: 1200000, bank: 'HDFC', rate: '8.5%', status: 'approved', tenure: '60 mo', submitted: '1d ago' },
  { id: 2, name: 'Priya Sharma', amount: 2800000, bank: 'ICICI', rate: '8.75%', status: 'review', tenure: '72 mo', submitted: '2d ago' },
  { id: 3, name: 'Vikram Nair', amount: 900000, bank: 'SBI', rate: '7.9%', status: 'pending', tenure: '48 mo', submitted: '3d ago' },
  { id: 4, name: 'Rohan Desai', amount: 3500000, bank: 'Axis', rate: '9.0%', status: 'rejected', tenure: '84 mo', submitted: '4d ago' },
];

const statusColor = (s: string): string => {
  const map: Record<string, string> = {
    new: '#3498DB', contacted: '#F39C12', qualified: '#9B59B6', closed: '#2ECC71',
    pending: '#F39C12', inspection: '#3498DB', accepted: '#2ECC71', rejected: '#E74C3C',
    approved: '#2ECC71', review: '#F39C12',
    active: '#2ECC71', sold: '#9B59B6', reserved: '#3498DB',
  };
  return map[s] ?? '#888';
};

export default function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [listingFilter, setListingFilter] = useState('all');
  const [leadFilter, setLeadFilter] = useState('all');
  const [showAddListing, setShowAddListing] = useState(false);

  const cars = CARS.slice(0, 12).map((c, i) => ({ ...c, status: i % 5 === 0 ? 'sold' : i % 7 === 0 ? 'reserved' : 'active', views: Math.floor(Math.random() * 300 + 50), enquiries: Math.floor(Math.random() * 20 + 1) }));

  const stats = [
    { label: 'Active Listings', val: '18', change: '+3', up: true },
    { label: 'New Leads Today', val: '12', change: '+5', up: true },
    { label: 'Pending Quotes', val: '4', change: '-2', up: false },
    { label: 'Revenue (MTD)', val: '₹48L', change: '+12%', up: true },
    { label: 'Finance Apps', val: '7', change: '+2', up: true },
    { label: 'Cars Sold (MTD)', val: '9', change: '+1', up: true },
  ];

  const inputStyle = { background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)', color: '#f0ede6', padding: '10px 14px', width: '100%', fontFamily: 'var(--font-body)', fontSize: 13, outline: 'none' };

  return (
    <div style={{ background: '#080808', minHeight: '100vh', fontFamily: 'var(--font-body)', display: 'flex' }}>

      {/* SIDEBAR */}
      <aside style={{ width: 220, background: '#0f0f0f', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 100 }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '0.06em' }}>MODX</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 400, color: 'var(--gold)' }}>CREW</span>
          </div>
          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', marginTop: 2, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Admin Panel</p>
        </div>

        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {([
            { key: 'dashboard', icon: '◈', label: 'Dashboard' },
            { key: 'listings', icon: '◉', label: 'Listings' },
            { key: 'leads', icon: '◎', label: 'Leads' },
            { key: 'quotes', icon: '⬡', label: 'Sell Quotes' },
            { key: 'finance', icon: '₹', label: 'Finance Apps' },
          ] as { key: AdminTab; icon: string; label: string }[]).map(item => (
            <button key={item.key} onClick={() => setTab(item.key)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', background: tab === item.key ? 'rgba(201,168,76,0.08)' : 'transparent', border: tab === item.key ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent', color: tab === item.key ? 'var(--gold)' : 'rgba(255,255,255,0.4)', padding: '11px 14px', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-body)', transition: 'all 0.15s', marginBottom: 4, textAlign: 'left' }}>
              <span style={{ fontSize: 14 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--gold-dim)', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--gold)', fontWeight: 700 }}>MC</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>MODX Crew</p>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft: 220, flex: 1, padding: '32px 36px', minWidth: 0 }}>

        {/* TOP BAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <div>
            <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', textTransform: 'uppercase', marginBottom: 4 }}>
              {tab === 'dashboard' ? 'Overview' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>
              {tab === 'dashboard' ? 'Good morning, Crew.' : tab === 'listings' ? 'Car Listings' : tab === 'leads' ? 'Lead Management' : tab === 'quotes' ? 'Sell Quotes' : 'Finance Applications'}
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)', padding: '9px 14px', fontSize: 12, color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: 6 }}>
              🔍 Search…
            </div>
            <div style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', padding: '9px 14px', fontSize: 12, color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', position: 'relative' }}>
              🔔 <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: '#E74C3C', borderRadius: '50%' }} />
            </div>
          </div>
        </div>

        {/* DASHBOARD */}
        {tab === 'dashboard' && (
          <div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1, background: 'rgba(255,255,255,0.04)', marginBottom: 32 }}>
              {stats.map(s => (
                <div key={s.label} style={{ background: '#161616', padding: '20px 18px' }}>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>{s.label}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, lineHeight: 1, marginBottom: 4 }}>{s.val}</p>
                  <p style={{ fontSize: 11, color: s.up ? '#2ECC71' : '#E74C3C' }}>{s.change} vs last month</p>
                </div>
              ))}
            </div>

            {/* Recent activity + top cars */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(255,255,255,0.04)' }}>
              <div style={{ background: '#161616', padding: 24 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 20, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Recent Leads</p>
                {LEADS.slice(0, 4).map(l => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14, marginBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 34, height: 34, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--gold)', fontWeight: 700 }}>{l.name.split(' ').map(n => n[0]).join('')}</div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 500 }}>{l.name}</p>
                        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{l.car} · {l.intent}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 9, background: `${statusColor(l.status)}15`, border: `1px solid ${statusColor(l.status)}40`, color: statusColor(l.status), padding: '2px 8px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{l.status}</span>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>{l.time}</span>
                    </div>
                  </div>
                ))}
                <button onClick={() => setTab('leads')} style={{ fontSize: 11, color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>View All Leads →</button>
              </div>
              <div style={{ background: '#161616', padding: 24 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 20, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Top Viewed Cars</p>
                {cars.slice(0, 4).map(c => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14, marginBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <span style={{ fontSize: 28 }}>{c.emoji}</span>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</p>
                        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>₹{(c.price / 100000).toFixed(1)}L · {c.location}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: 13, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{c.views} views</p>
                      <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{c.enquiries} enquiries</p>
                    </div>
                  </div>
                ))}
                <button onClick={() => setTab('listings')} style={{ fontSize: 11, color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Manage Listings →</button>
              </div>
            </div>
          </div>
        )}

        {/* LISTINGS */}
        {tab === 'listings' && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 24, alignItems: 'center' }}>
              {['all', 'active', 'reserved', 'sold'].map(f => (
                <button key={f} onClick={() => setListingFilter(f)} style={{ background: listingFilter === f ? 'var(--gold)' : '#161616', border: `1px solid ${listingFilter === f ? 'var(--gold)' : 'rgba(255,255,255,0.06)'}`, color: listingFilter === f ? '#080808' : 'rgba(255,255,255,0.4)', padding: '8px 16px', cursor: 'pointer', fontSize: 12, fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.06em', transition: 'all 0.15s', textTransform: 'capitalize' }}>{f}</button>
              ))}
              <button onClick={() => setShowAddListing(true)} style={{ marginLeft: 'auto', background: 'var(--gold)', border: 'none', color: '#080808', padding: '9px 20px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>+ Add Listing</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#161616', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Car', 'Price', 'KM', 'Status', 'Views', 'Enquiries', 'Location', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', fontFamily: 'var(--font-display)', textTransform: 'uppercase', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cars.filter(c => listingFilter === 'all' || c.status === listingFilter).map(c => (
                  <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.1s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#111')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '14px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 20 }}>{c.emoji}</span>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</p>
                          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{c.year} · {c.fuel}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 14px', fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--gold)', fontWeight: 600 }}>₹{(c.price / 100000).toFixed(1)}L</td>
                    <td style={{ padding: '14px 14px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{(c.km / 1000).toFixed(0)}k</td>
                    <td style={{ padding: '14px 14px' }}>
                      <span style={{ fontSize: 9, background: `${statusColor(c.status)}15`, border: `1px solid ${statusColor(c.status)}40`, color: statusColor(c.status), padding: '3px 9px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{c.status}</span>
                    </td>
                    <td style={{ padding: '14px 14px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{c.views}</td>
                    <td style={{ padding: '14px 14px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{c.enquiries}</td>
                    <td style={{ padding: '14px 14px', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{c.location}</td>
                    <td style={{ padding: '14px 14px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)', padding: '5px 10px', cursor: 'pointer', fontSize: 11 }}>Edit</button>
                        <button style={{ background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.2)', color: '#E74C3C', padding: '5px 10px', cursor: 'pointer', fontSize: 11 }}>✕</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* LEADS */}
        {tab === 'leads' && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              {['all', 'new', 'contacted', 'qualified', 'closed'].map(f => (
                <button key={f} onClick={() => setLeadFilter(f)} style={{ background: leadFilter === f ? 'var(--gold)' : '#161616', border: `1px solid ${leadFilter === f ? 'var(--gold)' : 'rgba(255,255,255,0.06)'}`, color: leadFilter === f ? '#080808' : 'rgba(255,255,255,0.4)', padding: '8px 16px', cursor: 'pointer', fontSize: 12, fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.06em', transition: 'all 0.15s', textTransform: 'capitalize' }}>{f}</button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'rgba(255,255,255,0.04)' }}>
              {LEADS.filter(l => leadFilter === 'all' || l.status === leadFilter).map(l => (
                <div key={l.id} style={{ background: '#161616', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16, transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#1a1a1a')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#161616')}
                >
                  <div style={{ width: 40, height: 40, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--gold)', fontWeight: 700, flexShrink: 0 }}>{l.name.split(' ').map(n => n[0]).join('')}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 2 }}>
                      <p style={{ fontSize: 14, fontWeight: 500 }}>{l.name}</p>
                      <span style={{ fontSize: 9, background: `${statusColor(l.status)}15`, border: `1px solid ${statusColor(l.status)}40`, color: statusColor(l.status), padding: '2px 7px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{l.status}</span>
                      <span style={{ fontSize: 9, background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)', padding: '2px 7px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{l.source}</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{l.phone} · {l.car} · {l.intent}</p>
                  </div>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', flexShrink: 0 }}>{l.time}</p>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button style={{ background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.2)', color: '#2ECC71', padding: '7px 14px', cursor: 'pointer', fontSize: 11, fontFamily: 'var(--font-display)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Call</button>
                    <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)', padding: '7px 14px', cursor: 'pointer', fontSize: 11 }}>Note</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUOTES */}
        {tab === 'quotes' && (
          <div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#161616', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Registration', 'Car', 'Owner', 'Quote', 'Status', 'Submitted', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', fontFamily: 'var(--font-display)', textTransform: 'uppercase', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {QUOTES.map(q => (
                  <tr key={q.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#111')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '14px 14px', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--gold)' }}>{q.reg}</td>
                    <td style={{ padding: '14px 14px', fontSize: 13 }}>{q.car}</td>
                    <td style={{ padding: '14px 14px', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{q.owner}</td>
                    <td style={{ padding: '14px 14px', fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600 }}>₹{(q.quote / 100000).toFixed(1)}L</td>
                    <td style={{ padding: '14px 14px' }}>
                      <span style={{ fontSize: 9, background: `${statusColor(q.status)}15`, border: `1px solid ${statusColor(q.status)}40`, color: statusColor(q.status), padding: '3px 9px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{q.status}</span>
                    </td>
                    <td style={{ padding: '14px 14px', fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{q.submitted}</td>
                    <td style={{ padding: '14px 14px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.2)', color: '#2ECC71', padding: '5px 10px', cursor: 'pointer', fontSize: 11 }}>Approve</button>
                        <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)', padding: '5px 10px', cursor: 'pointer', fontSize: 11 }}>Details</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* FINANCE APPS */}
        {tab === 'finance' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(255,255,255,0.04)', marginBottom: 28 }}>
              {[{ l: 'Total Applications', v: '7' }, { l: 'Approved', v: '3' }, { l: 'Under Review', v: '2' }, { l: 'Rejected', v: '2' }].map(s => (
                <div key={s.l} style={{ background: '#161616', padding: '18px 20px' }}>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', marginBottom: 6, textTransform: 'uppercase' }}>{s.l}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>{s.v}</p>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'rgba(255,255,255,0.04)' }}>
              {FINANCE_APPS.map(a => (
                <div key={a.id} style={{ background: '#161616', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 40, height: 40, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--gold)', fontWeight: 700, flexShrink: 0 }}>{a.name.split(' ').map(n => n[0]).join('')}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{a.name}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{a.bank} · {a.rate} · {a.tenure}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--gold)' }}>₹{(a.amount / 100000).toFixed(1)}L</p>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>{a.submitted}</p>
                  </div>
                  <span style={{ fontSize: 9, background: `${statusColor(a.status)}15`, border: `1px solid ${statusColor(a.status)}40`, color: statusColor(a.status), padding: '3px 9px', letterSpacing: '0.08em', textTransform: 'uppercase', flexShrink: 0 }}>{a.status}</span>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button style={{ background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.2)', color: '#2ECC71', padding: '6px 12px', cursor: 'pointer', fontSize: 11 }}>Approve</button>
                    <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)', padding: '6px 12px', cursor: 'pointer', fontSize: 11 }}>View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* Add Listing Modal */}
      {showAddListing && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowAddListing(false)}>
          <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.1)', padding: 36, width: 560, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>Add New Listing</h2>
              <button onClick={() => setShowAddListing(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: 18, cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[['Make','text','e.g. Toyota'],['Model','text','e.g. Fortuner'],['Year','number','2021'],['Price (₹)','number','3800000'],['Kilometres','number','38000'],['Fuel Type','text','Diesel'],['Transmission','text','Automatic'],['Location','text','Hebbal, Bengaluru']].map(([l,t,ph]) => (
                <div key={l}>
                  <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>{l}</label>
                  <input type={t} placeholder={ph} style={inputStyle} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>Description</label>
              <textarea style={{ ...inputStyle, height: 80, resize: 'none' }} placeholder="Key features, condition notes, extras…" />
            </div>
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="cert" />
              <label htmlFor="cert" style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>Mark as Crew Certified</label>
            </div>
            <button onClick={() => setShowAddListing(false)} style={{ marginTop: 24, width: '100%', background: 'var(--gold)', border: 'none', color: '#080808', padding: '14px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase' }}>Publish Listing</button>
          </div>
        </div>
      )}
    </div>
  );
}
