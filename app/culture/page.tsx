'use client';
import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ARTICLES = [
  { id: 1, tag: 'Feature', title: 'Why the G-Wagon is still the king of city flex', excerpt: 'In a world of EVs and efficiency, some icons refuse to bow to logic. The Mercedes G-Class has been built on the same bones since 1979.', emoji: '🚗', readTime: '6 min', date: 'Feb 8, 2026' },
  { id: 2, tag: 'Guide', title: '5 things to inspect before buying any preowned car', excerpt: 'Most buyers skip these steps. Most buyers regret it. Our chief inspector breaks down the non-negotiables.', emoji: '🔍', readTime: '8 min', date: 'Feb 5, 2026' },
  { id: 3, tag: 'Event', title: 'MODX Drive Day: Coorg returns this March', excerpt: 'Last year sold out in 36 hours. Here\'s everything you need to know about this year\'s mountain run.', emoji: '🏔', readTime: '3 min', date: 'Feb 1, 2026' },
  { id: 4, tag: 'Tech', title: 'India\'s EV landscape: what 2026 actually looks like', excerpt: 'Range anxiety is real, charging infra is still catching up, but prices are finally making sense. A ground-level report.', emoji: '⚡', readTime: '10 min', date: 'Jan 28, 2026' },
  { id: 5, tag: 'Lifestyle', title: 'The art of the weekend drive route', excerpt: 'Bengaluru to Kabini, Chennai to Pondicherry, Pune to Mahabaleshwar — we rate the drives so you don\'t have to.', emoji: '🛣', readTime: '7 min', date: 'Jan 22, 2026' },
  { id: 6, tag: 'Review', title: 'One year with the Tata Nexon EV: honest numbers', excerpt: 'We put 18,000 km on a Nexon EV and tracked every charge, every cost, every surprise. The data doesn\'t lie.', emoji: '📊', readTime: '12 min', date: 'Jan 15, 2026' },
];

const EVENTS = [
  { date: 'Mar 15', title: 'MODX Drive Day — Coorg', slots: 12, emoji: '🏔' },
  { date: 'Mar 22', title: 'Classic Car Meetup — Bangalore Palace', slots: 40, emoji: '🏛' },
  { date: 'Apr 5', title: 'EV Test Drive Day — MODX Showroom', slots: 20, emoji: '⚡' },
];

const TAGS = ['All', 'Feature', 'Guide', 'Event', 'Tech', 'Lifestyle', 'Review'];

export default function CulturePage() {
  const [activeTag, setActiveTag] = useState('All');
  const filtered = activeTag === 'All' ? ARTICLES : ARTICLES.filter(a => a.tag === activeTag);

  const tagColor = (tag: string) => {
    const map: Record<string, string> = { Feature: '#9B59B6', Guide: '#3498DB', Event: '#E74C3C', Tech: '#1ABC9C', Lifestyle: '#F39C12', Review: '#E67E22' };
    return map[tag] ?? '#9B59B6';
  };

  return (
    <main style={{ background: '#0c0812', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Navbar />

      {/* Brand bar */}
      <div style={{ paddingTop: 72, background: '#0c0812', borderBottom: '1px solid rgba(155,89,182,0.15)' }}>
        <div style={{ padding: '12px 40px', display: 'flex', alignItems: 'center', gap: 16, maxWidth: 1400, margin: '0 auto' }}>
          <Link href="/" style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textDecoration: 'none', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>MODX Crew</Link>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>→</span>
          <span style={{ fontSize: 10, color: '#9B59B6', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>MODX Culture</span>
        </div>
      </div>

      {/* HERO — editorial */}
      <section style={{ padding: '90px 40px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 50%, rgba(155,89,182,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'flex-end', paddingBottom: 60, borderBottom: '1px solid rgba(155,89,182,0.15)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <span style={{ width: 32, height: 2, background: '#9B59B6', display: 'block' }} />
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: '#9B59B6', textTransform: 'uppercase' }}>MODX Culture</p>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 84px)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: 24 }}>
                Cars are not<br />just machines.<br />
                <span style={{ color: '#9B59B6' }}>They&apos;re culture.</span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, lineHeight: 1.8, maxWidth: 380 }}>Stories, guides, events, and obsessions for the people who care deeply about what they drive.</p>
            </div>
            {/* Featured article */}
            <div style={{ background: '#130f1a', border: '1px solid rgba(155,89,182,0.2)', padding: 32, cursor: 'pointer', transition: 'border-color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(155,89,182,0.5)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(155,89,182,0.2)')}
            >
              <div style={{ display: 'inline-block', fontSize: 9, background: 'rgba(155,89,182,0.15)', border: '1px solid rgba(155,89,182,0.3)', color: '#9B59B6', padding: '3px 10px', marginBottom: 16, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Latest Story</div>
              <div style={{ fontSize: 72, marginBottom: 16 }}>{ARTICLES[0].emoji}</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, lineHeight: 1.2, marginBottom: 12, color: 'rgba(255,255,255,0.9)' }}>{ARTICLES[0].title}</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: 16 }}>{ARTICLES[0].excerpt}</p>
              <p style={{ fontSize: 11, color: '#9B59B6', fontFamily: 'var(--font-display)', letterSpacing: '0.08em' }}>READ STORY — {ARTICLES[0].readTime} →</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tag filter */}
      <div style={{ padding: '32px 40px', borderBottom: '1px solid rgba(155,89,182,0.1)', position: 'sticky', top: 72, background: '#0c0812', zIndex: 50 }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)', textTransform: 'uppercase', marginRight: 8 }}>Filter</span>
          {TAGS.map(t => <button key={t} onClick={() => setActiveTag(t)} style={{ background: activeTag === t ? (t === 'All' ? '#9B59B6' : tagColor(t)) : 'transparent', border: `1px solid ${activeTag === t ? 'transparent' : 'rgba(255,255,255,0.1)'}`, color: activeTag === t ? (t === 'All' ? '#0c0812' : '#0c0812') : 'rgba(255,255,255,0.4)', padding: '7px 16px', cursor: 'pointer', fontSize: 12, fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.06em', transition: 'all 0.15s' }}>{t}</button>)}
        </div>
      </div>

      {/* Articles grid */}
      <section style={{ padding: '48px 40px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(155,89,182,0.08)' }}>
            {filtered.map(article => (
              <div key={article.id} style={{ background: '#0c0812', padding: 28, cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#130f1a')}
                onMouseLeave={e => (e.currentTarget.style.background = '#0c0812')}
              >
                <div style={{ height: 140, background: '#130f1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, marginBottom: 20 }}>{article.emoji}</div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 9, background: `${tagColor(article.tag)}20`, border: `1px solid ${tagColor(article.tag)}40`, color: tagColor(article.tag), padding: '2px 8px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{article.tag}</span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>{article.readTime}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, lineHeight: 1.25, marginBottom: 10, color: 'rgba(255,255,255,0.88)' }}>{article.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, marginBottom: 16 }}>{article.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>{article.date}</span>
                  <span style={{ fontSize: 11, color: '#9B59B6', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Read →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section style={{ padding: '60px 40px', background: '#0f0c16', borderTop: '1px solid rgba(155,89,182,0.12)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36 }}>
            <div>
              <p style={{ fontSize: 10, color: '#9B59B6', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Upcoming Events</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, lineHeight: 1 }}>Get out.<br /><span style={{ color: 'rgba(255,255,255,0.3)' }}>Drive with us.</span></h2>
            </div>
            <button style={{ background: 'rgba(155,89,182,0.1)', border: '1px solid rgba(155,89,182,0.3)', color: '#9B59B6', padding: '12px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'all 0.2s' }}>View All Events →</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(155,89,182,0.08)' }}>
            {EVENTS.map(ev => (
              <div key={ev.title} style={{ background: '#0c0812', padding: 28, cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#130f1a')}
                onMouseLeave={e => (e.currentTarget.style.background = '#0c0812')}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{ background: 'rgba(155,89,182,0.15)', border: '1px solid rgba(155,89,182,0.25)', padding: '10px 14px', textAlign: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, color: '#9B59B6', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{ev.date.split(' ')[0]}</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'rgba(255,255,255,0.8)' }}>{ev.date.split(' ')[1]}</p>
                  </div>
                  <span style={{ fontSize: 32 }}>{ev.emoji}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'rgba(255,255,255,0.88)' }}>{ev.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>{ev.slots} slots available</p>
                <button style={{ width: '100%', background: '#9B59B6', border: 'none', color: '#0c0812', padding: '11px', fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase', transition: 'opacity 0.2s' }}>Reserve Spot →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '60px 40px', borderTop: '1px solid rgba(155,89,182,0.12)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: '#9B59B6', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>Newsletter</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, marginBottom: 16, lineHeight: 1 }}>Car stories, weekly.<br /><span style={{ color: 'rgba(255,255,255,0.3)' }}>No noise.</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 28 }}>Join 4,200 readers who get the best MODX stories every Friday morning.</p>
          <div style={{ display: 'flex', gap: 0 }}>
            <input placeholder="your@email.com" style={{ flex: 1, background: '#130f1a', border: '1px solid rgba(155,89,182,0.2)', borderRight: 'none', color: 'rgba(255,255,255,0.8)', padding: '14px 18px', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' }} />
            <button style={{ background: '#9B59B6', border: 'none', color: '#0c0812', padding: '14px 28px', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Subscribe →</button>
          </div>
        </div>
      </section>

      {/* Back links */}
      <div style={{ padding: '32px 40px', background: 'rgba(155,89,182,0.04)', borderTop: '1px solid rgba(155,89,182,0.1)', textAlign: 'center' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>← Back to MODX Crew</Link>
        <span style={{ margin: '0 20px', color: 'rgba(255,255,255,0.1)' }}>|</span>
        <Link href="/preowned" style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: '#2ECC71', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>MODX Preowned →</Link>
      </div>

      <Footer />
    </main>
  );
}
