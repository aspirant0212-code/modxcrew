'use client';
import { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { CARS } from '../data/cars';

const BODY_TYPES = ['All', 'SUV', 'Sedan', 'Hatchback', 'Luxury'];
const FUELS = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSIONS = ['All', 'Automatic', 'Manual'];
const OWNERSHIPS = ['All', '1st Owner', '2nd Owner'];
const SORT_OPTIONS = [
  { label: 'Relevance', val: 'relevance' },
  { label: 'Price: Low to High', val: 'price_asc' },
  { label: 'Price: High to Low', val: 'price_desc' },
  { label: 'Newest First', val: 'year_desc' },
  { label: 'Lowest KM', val: 'km_asc' },
];

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [body, setBody] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [trans, setTrans] = useState('All');
  const [ownership, setOwnership] = useState('All');
  const [certified, setCertified] = useState(false);
  const [budget, setBudget] = useState(8000000);
  const [sort, setSort] = useState('relevance');
  const [view, setView] = useState<'grid3' | 'grid2' | 'list'>('grid3');
  const [compareList, setCompareList] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let cars = CARS.filter(c => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.make.toLowerCase().includes(search.toLowerCase())) return false;
      if (body !== 'All' && c.body !== body) return false;
      if (fuel !== 'All' && c.fuel !== fuel) return false;
      if (trans !== 'All' && c.transmission !== trans) return false;
      if (ownership !== 'All' && c.ownership !== ownership) return false;
      if (certified && !c.certified) return false;
      if (c.price > budget) return false;
      return true;
    });

    if (sort === 'price_asc') cars = [...cars].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') cars = [...cars].sort((a, b) => b.price - a.price);
    if (sort === 'year_desc') cars = [...cars].sort((a, b) => b.year - a.year);
    if (sort === 'km_asc') cars = [...cars].sort((a, b) => a.km - b.km);
    return cars;
  }, [search, body, fuel, trans, ownership, certified, budget, sort]);

  const activeTags: { label: string; clear: () => void }[] = [];
  if (body !== 'All') activeTags.push({ label: body, clear: () => setBody('All') });
  if (fuel !== 'All') activeTags.push({ label: fuel, clear: () => setFuel('All') });
  if (trans !== 'All') activeTags.push({ label: trans, clear: () => setTrans('All') });
  if (ownership !== 'All') activeTags.push({ label: ownership, clear: () => setOwnership('All') });
  if (certified) activeTags.push({ label: 'Certified Only', clear: () => setCertified(false) });
  if (budget < 8000000) activeTags.push({ label: `Under ₹${(budget / 100000).toFixed(0)}L`, clear: () => setBudget(8000000) });

  const toggleCompare = (id: string) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(i => i !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const FilterSection = ({ title, options, value, onChange }: { title: string; options: string[]; value: string; onChange: (v: string) => void }) => (
    <div style={{ marginBottom: 28 }}>
      <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>{title}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {options.map(o => (
          <button key={o} onClick={() => onChange(o)} style={{ textAlign: 'left', background: value === o ? 'var(--gold-dim)' : 'transparent', border: value === o ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent', color: value === o ? 'var(--gold)' : 'var(--text-2)', fontSize: 13, padding: '8px 12px', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'var(--font-body)' }}>{o}</button>
        ))}
      </div>
    </div>
  );

  return (
    <main style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ paddingTop: 72 }}>
        {/* Page header */}
        <div style={{ padding: '48px 40px 32px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <p style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Browse</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, lineHeight: 0.95 }}>All Cars <span style={{ color: 'var(--text-3)', fontSize: 28 }}>({filtered.length})</span></h1>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search make or model…" style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '13px 18px', width: 320, fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' }} onFocus={e => (e.target.style.borderColor = 'var(--gold)')} onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 40px', display: 'grid', gridTemplateColumns: '260px 1fr', gap: 40 }}>
          {/* SIDEBAR */}
          <aside style={{ position: 'sticky', top: 88, height: 'fit-content' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 24, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Filters</p>

            {/* Budget */}
            <div style={{ marginBottom: 28 }}>
              <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.15em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Budget</p>
              <p style={{ fontSize: 13, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 10 }}>Up to ₹{(budget / 100000).toFixed(0)}L</p>
              <input type="range" min={300000} max={8000000} step={100000} value={budget} onChange={e => setBudget(Number(e.target.value))} />
            </div>

            <FilterSection title="Body Type" options={BODY_TYPES} value={body} onChange={setBody} />
            <FilterSection title="Fuel" options={FUELS} value={fuel} onChange={setFuel} />
            <FilterSection title="Transmission" options={TRANSMISSIONS} value={trans} onChange={setTrans} />
            <FilterSection title="Ownership" options={OWNERSHIPS} value={ownership} onChange={setOwnership} />

            {/* Certified toggle */}
            <div style={{ marginBottom: 28 }}>
              <button onClick={() => setCertified(!certified)} style={{ display: 'flex', alignItems: 'center', gap: 10, background: certified ? 'rgba(46,204,113,0.1)' : 'transparent', border: certified ? '1px solid rgba(46,204,113,0.4)' : '1px solid var(--border)', padding: '10px 14px', cursor: 'pointer', width: '100%', color: certified ? '#2ECC71' : 'var(--text-2)', fontSize: 13, transition: 'all 0.2s' }}>
                <span style={{ width: 16, height: 16, border: `2px solid ${certified ? '#2ECC71' : 'var(--text-3)'}`, background: certified ? '#2ECC71' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0, transition: 'all 0.2s' }}>{certified ? '✓' : ''}</span>
                Crew Certified Only
              </button>
            </div>

            <button onClick={() => { setBody('All'); setFuel('All'); setTrans('All'); setOwnership('All'); setCertified(false); setBudget(8000000); setSearch(''); }} style={{ width: '100%', background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-3)', padding: '10px', fontSize: 12, fontFamily: 'var(--font-display)', letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >Clear All Filters</button>
          </aside>

          {/* MAIN */}
          <div>
            {/* Sort bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {activeTags.map(t => (
                  <button key={t.label} onClick={t.clear} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'var(--gold-dim)', border: '1px solid rgba(201,168,76,0.25)', color: 'var(--gold)', fontSize: 11, padding: '4px 10px', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>{t.label} ✕</button>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '8px 12px', fontSize: 12, fontFamily: 'var(--font-body)', outline: 'none' }}>
                  {SORT_OPTIONS.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
                </select>
                {/* View toggle */}
                <div style={{ display: 'flex', gap: 1, background: 'var(--border)' }}>
                  {[['grid3','⊞'],['grid2','⊟'],['list','☰']].map(([v,icon]) => (
                    <button key={v} onClick={() => setView(v as 'grid3'|'grid2'|'list')} style={{ width: 36, height: 36, background: view === v ? 'var(--surface-3)' : 'var(--surface-2)', border: 'none', color: view === v ? 'var(--gold)' : 'var(--text-3)', cursor: 'pointer', fontSize: 14, transition: 'all 0.15s' }}>{icon}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Car grid */}
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-3)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 8 }}>No cars found</p>
                <p style={{ fontSize: 13 }}>Try adjusting your filters</p>
              </div>
            ) : view === 'list' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
                {filtered.map(car => <div key={car.id} style={{ background: 'var(--surface)' }}><CarCard car={car} view="list" /></div>)}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: view === 'grid3' ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)', gap: 1, background: 'var(--border)' }}>
                {filtered.map(car => (
                  <div key={car.id} style={{ background: 'var(--surface)', position: 'relative' }}>
                    <CarCard car={car} />
                    <button onClick={() => toggleCompare(car.id)} style={{ position: 'absolute', bottom: 60, right: 18, background: compareList.includes(car.id) ? 'var(--gold)' : 'var(--surface-3)', border: '1px solid var(--border)', color: compareList.includes(car.id) ? 'var(--black)' : 'var(--text-3)', fontSize: 9, padding: '3px 8px', cursor: 'pointer', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'all 0.2s' }}>
                      {compareList.includes(car.id) ? '✓ Compare' : '+ Compare'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compare bar */}
      {compareList.length > 0 && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'var(--surface-2)', borderTop: '1px solid var(--gold)', padding: '16px 40px', display: 'flex', alignItems: 'center', gap: 16, zIndex: 200 }}>
          <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase', flexShrink: 0 }}>Comparing ({compareList.length}/3)</span>
          {compareList.map(id => {
            const car = CARS.find(c => c.id === id)!;
            return (
              <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-3)', padding: '8px 14px', border: '1px solid var(--border)' }}>
                <span style={{ fontSize: 18 }}>{car.emoji}</span>
                <span style={{ fontSize: 12, fontFamily: 'var(--font-display)' }}>{car.name}</span>
                <button onClick={() => toggleCompare(id)} style={{ background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12 }}>✕</button>
              </div>
            );
          })}
          <button onClick={() => setCompareList([])} style={{ marginLeft: 'auto', background: 'var(--gold)', border: 'none', color: 'var(--black)', padding: '10px 20px', fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase' }}>Compare Now</button>
        </div>
      )}

      <Footer />
    </main>
  );
}
