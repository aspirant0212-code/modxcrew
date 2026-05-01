'use client';
import { useState, useRef, useEffect, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, Layers, Sun, Link as LinkIcon, Star, ClipboardCheck, Tag, Wallet, Shield, FileText, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarCard from './components/CarCard';
import { CARS } from './data/cars';

/* ── 3D Car Model ─────────────────────────────────────────────── */
// A highly stylized geometric placeholder car so we don't rely on external URLs
function CarModel(props: any) {
  return (
    <group {...props} position={[0, -0.4, 0]}>
      {/* Car Body */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.5, 4]} />
        <meshStandardMaterial color="#FF8000" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Car Cabin */}
      <mesh position={[0, 0.9, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.5, 2]} />
        <meshStandardMaterial color="#111" roughness={0.1} metalness={0.8} />
      </mesh>
      {/* Wheels */}
      {[
        [-1.0, 0.2, 1.3],
        [1.0, 0.2, 1.3],
        [-1.0, 0.2, -1.3],
        [1.0, 0.2, -1.3],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
          <meshStandardMaterial color="#222" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/* ── 3D Car Section (Moved from Hero) ───────────────────────── */
function ThreeDCarSection() {
  return (
    <section style={{ position: 'relative', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Subtle noise/texture overlay */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 120%, rgba(139,26,26,0.15) 0%, transparent 60%)' }} />

      <div style={{ zIndex: 1, textAlign: 'center', padding: '0 20px', position: 'absolute', top: 120, left: 0, right: 0 }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.3em', color: '#a09c95', marginBottom: 16 }}>AIGC LEE</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 400, letterSpacing: '0.15em', marginBottom: 16, textTransform: 'uppercase', color: 'var(--text)' }}>AI Content Creator</h1>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.2em', color: '#a09c95', textTransform: 'uppercase' }}>Captures Judd&apos;s</p>
      </div>

      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
        <Canvas shadows camera={{ position: [0, 1.5, 6], fov: 45 }}>
          <Suspense fallback={null}>
            <Stage environment="city" intensity={0.4} adjustCamera={1.3}>
              <CarModel />
            </Stage>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} maxPolarAngle={Math.PI / 2 - 0.05} />
          </Suspense>
        </Canvas>
      </div>

      <div style={{ zIndex: 3, textAlign: 'center', padding: '0 20px', position: 'absolute', bottom: 120, left: 0, right: 0 }}>
        <div style={{ maxWidth: 500, fontSize: 10, color: 'var(--text-2)', lineHeight: 1.6, marginInline: 'auto' }}>
          This installation preserves the specific artistic references,<br />
          the desired visual and emotional impact, the commercial intent,<br />
          and the constructed nature of the image.
        </div>
      </div>
    </section>
  );
}

/* ── Animation Components ─────────────────────────────────────── */
function CharacterReveal({ text, style }: { text: string; style?: React.CSSProperties }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.95", "start 0.75"],
  });

  const characters = text.split("");

  return (
    <div ref={containerRef} style={{ display: 'inline-flex', flexWrap: 'wrap', ...style }}>
      {characters.map((char, i) => {
        const start = i / characters.length;
        const end = (i + 1) / characters.length;
        return (
          <Character key={i} progress={scrollYProgress} range={[start, end]}>
            {char}
          </Character>
        );
      })}
    </div>
  );
}

function Character({ children, progress, range }: { children: string; progress: any; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  const y = useTransform(progress, range, [2, 0]);
  
  return (
    <motion.span style={{ opacity, y, display: 'inline-block' }}>
      {children === " " ? "\u00A0" : children}
    </motion.span>
  );
}

/* ── Parallax Hero ─────────────────────────────────────────────── */
function HeroSection() {
  const carRef = useRef<HTMLImageElement>(null);
  const staticCarRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      // progress: 0 at top of page, 1 when second section begins
      const progress = Math.min(scrollY / vh, 1);

      if (carRef.current) {
        // Keep the second section's car hidden — the global car takes over
        carRef.current.style.opacity = '0';
      }

      if (staticCarRef.current) {
        // Phase 1: Scrolling through hero (progress 0→1)
        //   - Rotates from 90deg (top view) → 0deg (side view = forward-facing)
        //   - Moves down from near the top to the parked position
        const rotation = 180 * (1 - progress);          // 90 → 0
        // Start at ~30% from top, end at ~55% from top (above ABOUT US text)
        const topPct = 10 + progress * 25;             // 30% → 55%
        staticCarRef.current.style.position = 'fixed';
        staticCarRef.current.style.top = `${topPct}%`;
        staticCarRef.current.style.left = '50%';
        staticCarRef.current.style.transform = `translateX(-50%) translateY(-50%) rotate(${rotation}deg)`;
        staticCarRef.current.style.zIndex = '20';
        staticCarRef.current.style.width = '60%';
        staticCarRef.current.style.maxWidth = '650px';
        staticCarRef.current.style.pointerEvents = 'none';
        // Fade out once second section is fully scrolled in (give it some breathing room)
        staticCarRef.current.style.opacity = scrollY > vh * 1.25 ? '0' : '1';
        staticCarRef.current.style.transition = 'opacity 0.4s ease';
        staticCarRef.current.style.willChange = 'transform, opacity';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to set initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ── FIRST HALF (STATIC) ── */}
      <section style={{
        position: 'relative', top: 0, left: 0, right: 0, height: '100vh',
        zIndex: 0, background: '#D93800', overflow: 'hidden'
      }}>
        {/* Subtle noise overlay */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, mixBlendMode: 'overlay', pointerEvents: 'none' }} />

        {/* Giant Ceiling Dome Glow */}
        <div style={{ position: 'absolute', top: '-40%', left: '10%', right: '10%', height: '90%', background: '#FFA500', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '-10%', left: '20%', right: '20%', height: '60%', background: '#FFD700', borderRadius: '50%', filter: 'blur(40px)', opacity: 0.9 }} />

        {/* Floor Reflection */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', background: 'linear-gradient(to bottom, rgba(138,28,0,0.8), #400000)', opacity: 0.9 }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.1)', top: '65%' }} />

        {/* Center Glowing Doorway */}
        <div className="absolute bottom-0 md:bottom-[35%] left-1/2 -translate-x-1/2 w-[180px] h-[250px] md:w-[220px] md:h-[300px] bg-gradient-to-t from-[#FF8C00] to-[#FFD700] rounded-t-3xl shadow-[0_0_80px_20px_#FF8C00,inset_0_0_30px_#FFF] md:shadow-[0_0_100px_30px_#FF8C00,inset_0_0_50px_#FFF] z-[1]">
          {/* Silhouette */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[18px] h-[50px] md:w-[24px] md:h-[70px] bg-[#111] rounded-t-xl" />
          {/* Floor shadow/reflection of doorway */}
          <div className="absolute top-full left-0 right-0 h-[220px] md:h-[300px] bg-gradient-to-b from-[#FFD700]/60 to-transparent -scale-y-100 opacity-50 pointer-events-none" />
          {/* Silhouette reflection */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -scale-y-100 w-[18px] h-[50px] md:w-[24px] md:h-[70px] bg-[#111] rounded-t-xl opacity-40" />
        </div>



        {/* === MOBILE UI (Stacked One by One) === */}
        <div className="absolute inset-0 flex flex-col justify-start pt-[12vh] px-6 gap-5 md:hidden z-10 pointer-events-auto">
          <div className="text-left">
            <h1 style={{ fontFamily: 'var(--font-display)' }} className="text-[clamp(50px,16vw,110px)] font-semibold text-white tracking-[-0.04em] leading-[0.95] mb-4">
              Drive <br /> Beyond.
            </h1>
            <p className="text-white/80 text-sm leading-relaxed max-w-[300px]">
              Premium pre-owned cars. No uncertainty. Every car undergoes a rigorous 150-point inspection and comes with a transparent history.
            </p>
          </div>

          <div className="text-left mt-2">
            <Link href="/inventory" className="inline-block bg-gradient-to-r from-[#FF8C00] to-[#FF0000] text-white py-4 px-10 rounded-full text-sm font-bold shadow-[0_20px_40px_rgba(255,0,0,0.4)] hover:scale-105 transition-transform">
              Explore Inventory
            </Link>
          </div>
        </div>

        {/* === DESKTOP UI === */}
        <div className="hidden md:block pointer-events-auto">
          {/* Main Text Content */}
          <div className="absolute top-[45%] left-[60px] -translate-y-1/2 z-10 text-left">
            <h1 style={{ fontFamily: 'var(--font-display)' }} className="text-[clamp(50px,12vw,110px)] font-semibold text-white tracking-[-0.04em] leading-none">Drive <br /> Beyond.</h1>
          </div>

          {/* CTA Button */}
          <div className="absolute top-[45%] right-[60px] -translate-y-1/2 z-10 text-left">
            <Link href="/inventory" className="inline-block bg-white text-black py-6 px-[72px] rounded-full text-lg font-bold no-underline shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 text-center">
              Explore Inventory
            </Link>
          </div>

          {/* Bottom Left Brands */}
          <div className="absolute bottom-[40px] left-[60px] z-10">
            <p className="text-white text-base font-semibold mb-3">Featured Brands</p>
            <div className="flex gap-5 text-white/60 text-sm">
              <span>Porsche</span>
              <span>Mercedes-Benz</span>
              <span>BMW</span>
              <span>Audi</span>
              <span>Land Rover</span>
            </div>
          </div>

          {/* Bottom Right Text */}
          <div className="absolute bottom-[40px] right-[60px] text-right z-10 w-auto bg-transparent p-0 rounded-none backdrop-blur-none">
            <p className="text-white text-lg font-semibold mb-2">Premium pre-owned cars. No uncertainty.</p>
            <p className="text-white/70 text-sm max-w-[450px] ml-auto leading-relaxed">
              Every car undergoes a rigorous 150-point inspection and comes with a transparent history. Join the MODX Crew and experience a new standard of luxury.
            </p>
          </div>
        </div>

        {/* Scroll Arrow Pill */}
        <div className="absolute bottom-6 md:bottom-[40px] left-1/2 -translate-x-1/2 z-10">
          <div className="w-10 h-14 md:w-[44px] md:h-[64px] bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center text-white cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </div>
        </div>
      </section>

      {/* ── GLOBAL SCROLL-DRIVEN CAR ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={staticCarRef}
        src="/porsche.png"
        alt="Porsche"
      />

      {/* ── SECOND HALF (SCROLLABLE) ── */}
      <section style={{
        position: 'relative', zIndex: 2, minHeight: '100vh',
        background: '#fff', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
        padding: '120px 20px 160px',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.05)',
      }}>
        {/* Parallax Car */}
        <div style={{ width: '100%', maxWidth: 1100, position: 'relative', zIndex: 2 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={carRef}
            src="/porsche.png"
            alt="Porsche 911"
            style={{
              width: '100%', height: 'auto', display: 'block',
              willChange: 'transform'
            }}
          />
        </div>

        {/* Large Text Below Car */}
        <div style={{ textAlign: 'center', marginTop: 40, position: 'relative', zIndex: 1, maxWidth: 900 }}>
          <h2 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: 'clamp(32px, 5vw, 64px)', 
            fontWeight: 800, 
            color: '#111', 
            lineHeight: 1.1, 
            letterSpacing: '-0.02em',
            marginBottom: 24
          }}>
            <CharacterReveal 
              text="We offer vehicles from the world's most iconic brands" 
              style={{ justifyContent: 'center' }}
            />
          </h2>
          
          <p style={{ 
            fontSize: 16, 
            color: '#666', 
            maxWidth: 600, 
            marginInline: 'auto', 
            lineHeight: 1.6,
            marginBottom: 80,
            fontFamily: 'var(--font-display)'
          }}>
            Our success is driven by people who share a passion for cars,<br />
            precision, and exceptional service.
          </p>

          {/* Brands Row */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: 'clamp(20px, 5vw, 60px)',
            opacity: 0.4,
            flexWrap: 'wrap'
          }}>
            {[
              { name: 'Boltshift', icon: Zap },
              { name: 'Epicurious', icon: Layers },
              { name: 'Nietzsche', icon: Sun },
              { name: 'Interlock', icon: LinkIcon },
              { name: 'Acme Corp', icon: Star },
            ].map((brand) => (
              <div key={brand.name} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#111' }}>
                <brand.icon size={20} strokeWidth={2.5} />
                <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase' }}>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Sell Your Car Section ───────────────────────────────────── */
function SellCarSection() {
  return (
    <section style={{ 
      padding: '120px 0 0', 
      background: '#fff', 
      position: 'relative', 
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: 850, margin: '0 auto', padding: '0 20px', zIndex: 2 }}>
         <h2 style={{ 
           fontFamily: 'var(--font-display)', 
           fontSize: 'clamp(36px, 6vw, 72px)', 
           fontWeight: 800, 
           color: '#111', 
           marginBottom: 20,
           lineHeight: 1.05,
           letterSpacing: '-0.03em'
         }}>
           <CharacterReveal 
             text="Thinking About Selling Your Car?" 
             style={{ justifyContent: 'center' }}
           />
         </h2>
         <p style={{ 
           fontSize: 18, 
           color: '#666', 
           marginBottom: 48,
           fontFamily: 'var(--font-display)',
           letterSpacing: '-0.01em',
           maxWidth: 500,
           marginInline: 'auto'
         }}>
           Share your vehicle details and receive a fair offer with ease.
         </p>
         
         <div style={{ 
           display: 'flex', 
           gap: 12, 
           background: '#f8f8f8', 
           padding: 8, 
           borderRadius: 100, 
           border: '1px solid #eee',
           maxWidth: 480,
           width: '100%',
           margin: '0 auto 0',
           boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
         }}>
           <input 
             type="text" 
             placeholder="Your Phone Number" 
             style={{ 
               flex: 1, 
               background: 'transparent', 
               border: 'none', 
               padding: '0 28px', 
               fontSize: 16,
               outline: 'none',
               color: '#111'
             }} 
           />
           <button style={{ 
             background: '#222', 
             color: '#fff', 
             padding: '16px 32px', 
             borderRadius: 100, 
             border: 'none', 
             fontSize: 14, 
             fontWeight: 700,
             cursor: 'pointer',
             transition: 'all 0.3s',
             letterSpacing: '0.02em',
             textTransform: 'uppercase'
           }}
           onMouseOver={e => e.currentTarget.style.background = '#000'}
           onMouseOut={e => e.currentTarget.style.background = '#222'}
           >
             Request a Call
           </button>
         </div>
      </div>
      
      <div style={{ width: '100%', maxWidth: 1600, marginTop: -60, position: 'relative' }}>
        <img 
          src="/sell-car-bg.png" 
          alt="Luxury cars" 
          style={{ width: '100%', height: 'auto', display: 'block' }} 
        />
        {/* Soft bottom fade to blend with next section if needed */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100, background: 'linear-gradient(to top, var(--bg), transparent)' }} />
      </div>
    </section>
  );
}

/* ── EMI Calculator ──────────────────────────────────────────── */
function EMICalculator() {
  const [price, setPrice] = useState(2000000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(9.5);
  const [tenure, setTenure] = useState(60);

  const principal = price * (1 - down / 100);
  const monthlyRate = rate / 12 / 100;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
  const totalPay = emi * tenure;
  const totalInt = totalPay - principal;
  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
      <div>
        {[
          { label: 'Car Price', min: 300000, max: 8000000, step: 50000, value: price, set: setPrice, display: fmt(price) },
          { label: 'Down Payment', min: 10, max: 50, step: 5, value: down, set: setDown, display: `${down}% (${fmt(price * down / 100)})` },
          { label: 'Interest Rate', min: 7, max: 18, step: 0.5, value: rate, set: setRate, display: `${rate}% p.a.` },
          { label: 'Tenure', min: 12, max: 84, step: 12, value: tenure, set: setTenure, display: `${tenure} months` },
        ].map(s => (
          <div key={s.label} style={{ marginBottom: 30 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</span>
              <span style={{ fontSize: 12, color: 'var(--orange)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{s.display}</span>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} onChange={e => s.set(Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div className="glass-card" style={{ padding: 36 }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--orange), var(--amber))', borderRadius: 0 }} />
        <p style={{ fontSize: 9, color: 'var(--orange)', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>Monthly EMI</p>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, color: 'var(--text)', lineHeight: 1, marginBottom: 28 }}>{fmt(Math.round(emi))}</p>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
          {[{ label: 'Loan Amount', val: fmt(principal) }, { label: 'Total Interest', val: fmt(totalInt) }, { label: 'Total Payment', val: fmt(totalPay) }].map(r => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{r.label}</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{r.val}</span>
            </div>
          ))}
        </div>
        <Link href="/inventory" className="cta-running-border" style={{ display: 'flex', justifyContent: 'center', marginTop: 24, width: '100%' }}>Browse at This Budget</Link>
      </div>
    </div>
  );
}

/* ── HOME PAGE ────────────────────────────────────────────────── */
export default function Home() {
  const featured = CARS.filter(c => c.certified).slice(0, 6);

  return (
    <main style={{ background: 'var(--bg)' }}>
      <Navbar />
      <HeroSection />

      <div style={{ position: 'relative', zIndex: 2, background: 'var(--bg)' }}>
        {/* WHAT WE OFFER */}
        <section style={{ padding: '110px 60px', position: 'relative', overflow: 'hidden', background: '#0a0a0a', color: '#F5F2EC' }}>
          <div style={{ position: 'absolute', left: -200, top: -200, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,128,0,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <div style={{ marginBottom: 64 }}>
              <div className="glow-line" />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>What We Do</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.02em', color: '#F5F2EC' }}>Four ways we<br /><span style={{ color: '#9A9590' }}>serve you.</span></h2>
            </div>
            <div className="flex justify-center items-center flex-wrap gap-8 py-10">
              {[
                { icon: '◎', n: '01', title: 'Buy', desc: 'Browse 200+ certified preowned cars. Inspected, priced fair, crew-backed.', href: '/inventory', action: 'Browse Inventory →', gradientFrom: '#ffbc00', gradientTo: '#ff0058' },
                { icon: '⇅', n: '02', title: 'Sell', desc: 'Instant quote in minutes. Sell or trade toward your next car.', href: '/sell', action: 'Get a Quote →', gradientFrom: '#03a9f4', gradientTo: '#ff0058' },
                { icon: '₹', n: '03', title: 'Finance', desc: 'EMI from 7.9% p.a. Pre-approved in 2 hours, drive in 48.', href: '/finance', action: 'Calculate EMI →', gradientFrom: '#4dff03', gradientTo: '#00d0ff' },
                { icon: '✓', n: '04', title: 'Inspection', desc: '150-point check. Full report. Service history. No surprises.', href: '/#about', action: 'Learn More →', gradientFrom: '#ff0058', gradientTo: '#ffbc00' },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className="group relative w-[280px] h-[380px] transition-all duration-500"
                >
                  {/* Skewed gradient panels */}
                  <span
                    className="absolute top-0 left-[30px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[15px] group-hover:w-[calc(100%-60px)]"
                    style={{
                      background: `linear-gradient(315deg, ${s.gradientFrom}, ${s.gradientTo})`,
                    }}
                  />
                  <span
                    className="absolute top-0 left-[30px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[15px] group-hover:w-[calc(100%-60px)]"
                    style={{
                      background: `linear-gradient(315deg, ${s.gradientFrom}, ${s.gradientTo})`,
                    }}
                  />

                  {/* Animated blurs */}
                  <span className="pointer-events-none absolute inset-0 z-10">
                    <span className="absolute top-0 left-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-100 animate-blob group-hover:top-[-40px] group-hover:left-[40px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100" />
                    <span className="absolute bottom-0 right-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-500 animate-blob animation-delay-1000 group-hover:bottom-[-40px] group-hover:right-[40px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100" />
                  </span>

                  {/* Content */}
                  <div className="relative z-20 left-0 top-[20px] h-[340px] p-[30px] bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] shadow-lg rounded-lg text-white transition-all duration-500 group-hover:left-[-15px] group-hover:p-[40px_30px] flex flex-col justify-between border border-white/10">
                    <div>
                      <p style={{ position: 'absolute', top: 16, right: 16, fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, color: 'rgba(255,255,255,0.1)', lineHeight: 1 }}>{s.n}</p>
                      <p style={{ fontSize: 26, marginBottom: 16, color: 'white' }}>{s.icon}</p>
                      <h2 className="text-2xl mb-2 font-bold" style={{ fontFamily: 'var(--font-display)' }}>{s.title}</h2>
                      <p className="text-sm leading-relaxed mb-4 text-gray-300">{s.desc}</p>
                    </div>
                    <Link
                      href={s.href}
                      className="inline-block text-xs font-bold text-black bg-white px-4 py-2 rounded hover:shadow-md transition-all self-start uppercase tracking-wider"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {s.action}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED INVENTORY */}
        <section style={{ padding: '110px 60px', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
              <div>
                <div className="glow-line" />
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>Crew Picks</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, lineHeight: 0.95 }}>Featured this<br /><span style={{ color: 'var(--text-2)' }}>week.</span></h2>
              </div>
              <Link href="/inventory" className="cta-ghost-border">View All Cars →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {featured.map(car => <CarCard key={car.id} car={car} />)}
            </div>
          </div>
        </section>

        {/* WHY MODX CREW (BENTO VERSION) */}
        <section style={{ padding: '120px 60px', background: '#fff' }} id="about">
          <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 12, textTransform: 'uppercase' }}>Why Choose Us</p>
            <h2 style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: 'clamp(32px, 5vw, 56px)', 
              fontWeight: 800, 
              lineHeight: 1.1, 
              marginBottom: 16, 
              color: '#111',
              letterSpacing: '-0.02em'
            }}>
              <CharacterReveal text="Why Choose MODX Crew?" style={{ justifyContent: 'center' }} />
            </h2>
            <p style={{ color: '#666', fontSize: 18, marginBottom: 72, maxWidth: 600, marginInline: 'auto', fontFamily: 'var(--font-display)' }}>
              Experience the difference of a premium car buying journey.
            </p>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(12, 1fr)', 
              gridAutoRows: 'minmax(280px, auto)',
              gap: 20,
              textAlign: 'left'
            }}>
              {/* 1. Test Drive Anywhere (WIDE - 8/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 8', 
                  gridRow: 'span 1',
                  background: '#f8f8f8',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: 40,
                  border: '1px solid #f0f0f0'
                }}
              >
                <img src="" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, color: 'var(--orange)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <MapPin size={22} />
                  </div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, color: '#111', fontFamily: 'var(--font-display)' }}>Test Drive Anywhere</h3>
                  <p style={{ fontSize: 15, color: '#666', maxWidth: 400, lineHeight: 1.5 }}>We&apos;ll bring your dream car directly to your doorstep for a personalized test drive at your convenience.</p>
                </div>
              </motion.div>

              {/* 2. 150-Point Inspection (SQUARE - 4/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 4', 
                  gridRow: 'span 1',
                  background: '#111',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: 40
                }}
              >
                <img src="" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, color: 'var(--orange)' }}>
                    <ClipboardCheck size={22} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#fff', fontFamily: 'var(--font-display)' }}>150-Point Inspection</h3>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>Every car is rigorously tested by our experts to ensure peak performance.</p>
                </div>
              </motion.div>

              {/* 3. Transparent Pricing (SQUARE - 4/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 4', 
                  gridRow: 'span 1',
                  background: '#f8f8f8',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 40,
                  border: '1px solid #f0f0f0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                  <Tag size={22} />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: '#111', fontFamily: 'var(--font-display)' }}>Transparent Pricing</h3>
                <p style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>No hidden fees, no surprises. What you see is what you pay, every single time.</p>
              </motion.div>

              {/* 4. Easy Financing (WIDE - 8/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 8', 
                  gridRow: 'span 1',
                  background: '#f8f8f8',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 40,
                  border: '1px solid #f0f0f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 40
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                    <Wallet size={22} />
                  </div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: '#111', fontFamily: 'var(--font-display)' }}>Easy Financing</h3>
                  <p style={{ fontSize: 15, color: '#666', maxWidth: 350, lineHeight: 1.6 }}>Get on the road faster with our quick and easy financing options at 7.9% p.a.</p>
                </div>
                <div style={{ width: 260, height: 180, background: '#fff', borderRadius: 20, border: '1px solid #eee', position: 'relative', overflow: 'hidden' }}>
                   <img src="" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </motion.div>

              {/* 5. 6-Month Warranty (SQUARE - 4/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 4', 
                  gridRow: 'span 1',
                  background: 'linear-gradient(135deg, var(--orange), #ff8000)',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 40,
                  color: '#fff'
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                  <Shield size={22} />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, fontFamily: 'var(--font-display)' }}>6-Month Warranty</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>Complete peace of mind with every purchase, backed by our comprehensive warranty.</p>
              </motion.div>

              {/* 6. RC Transfer Help (WIDE - 8/12) */}
              <motion.div 
                whileHover={{ y: -5 }}
                style={{ 
                  gridColumn: 'span 8', 
                  gridRow: 'span 1',
                  background: '#f8f8f8',
                  borderRadius: 32,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 40,
                  border: '1px solid #f0f0f0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                  <FileText size={22} />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: '#111', fontFamily: 'var(--font-display)' }}>RC Transfer Help</h3>
                <p style={{ fontSize: 15, color: '#666', maxWidth: 500, lineHeight: 1.6 }}>We handle all the tedious paperwork and transfer details for you, so you can focus on the drive.</p>
                <img src="" alt="" style={{ position: 'absolute', right: 0, top: 0, height: '100%', width: '30%', objectFit: 'cover', opacity: 0.5 }} />
              </motion.div>
            </div>
          </div>
        </section>



        {/* 3D CAR SECTION */}
        <ThreeDCarSection />

        {/* EMI CALCULATOR */}
        <section style={{ padding: '110px 60px', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }} id="finance">
          <div style={{ position: 'absolute', right: -200, bottom: -200, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,128,0,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
            <div className="glow-line" />
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>Finance</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, marginBottom: 60, lineHeight: 0.95 }}>Know your EMI<br /><span style={{ color: 'var(--text-2)' }}>before you commit.</span></h2>
            <EMICalculator />
          </div>
        </section>

        {/* SELL YOUR CAR */}
        <SellCarSection />

        {/* CONTACT */}
        <section style={{ padding: '110px 60px' }} id="contact">
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <div className="glow-line" />
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>Contact</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, marginBottom: 48, lineHeight: 0.95 }}>Come say hello.</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {[
                { icon: '📍', label: 'Showroom', val: '12, Whitefield Main Rd, Chennai 560066', action: 'Get Directions' },
                { icon: '💬', label: 'WhatsApp', val: '+91 98XXX XXXXX', action: 'Chat Now' },
                { icon: '📞', label: 'Call', val: '+91 80-XXXX-XXXX', action: 'Call Now' },
                { icon: '✉', label: 'Email', val: 'crew@modxgroup.in', action: 'Send Email' },
              ].map(c => (
                <div key={c.label} className="glass-card" style={{ padding: 28, cursor: 'pointer' }}>
                  <span style={{ fontSize: 28, display: 'block', marginBottom: 16 }}>{c.icon}</span>
                  <p style={{ fontSize: 9, color: 'var(--orange)', letterSpacing: '0.18em', fontFamily: 'var(--font-display)', marginBottom: 8, textTransform: 'uppercase' }}>{c.label}</p>
                  <p style={{ color: 'var(--text)', fontSize: 13, lineHeight: 1.5, marginBottom: 18 }}>{c.val}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{c.action} →</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* MODX UNIVERSE */}
        <section style={{ padding: '110px 60px', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>MODX Universe</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, lineHeight: 0.95 }}>One crew.<br /><span style={{ color: 'var(--text-2)' }}>Three worlds.</span></h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <a href="/preowned" className="glass-card" style={{ padding: 52, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 260, textDecoration: 'none', borderTop: '2px solid #2ECC71' }}>
                <div>
                  <p style={{ fontSize: 9, color: '#2ECC71', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>Platform 02</p>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>MODX<br />Preowned</h3>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontSize: 13, color: 'var(--text-2)', maxWidth: 260 }}>Wider inventory. More cities. Same trust mark.</p>
                  <span style={{ fontSize: 36, color: '#2ECC71' }}>→</span>
                </div>
              </a>
              <a href="/culture" className="glass-card" style={{ padding: 52, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 260, textDecoration: 'none', borderTop: '2px solid #9B59B6' }}>
                <div>
                  <p style={{ fontSize: 9, color: '#9B59B6', letterSpacing: '0.2em', fontFamily: 'var(--font-display)', marginBottom: 12, textTransform: 'uppercase' }}>Platform 03</p>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>MODX<br />Culture</h3>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontSize: 13, color: 'var(--text-2)', maxWidth: 260 }}>Car culture, events, editorial content & community.</p>
                  <span style={{ fontSize: 36, color: '#9B59B6' }}>→</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-16px) rotate(0.8deg); }
        }
        @keyframes blob {
          0%, 100% { transform: translateY(10px); }
          50% { transform: translate(-10px); }
        }
        .animate-blob { animation: blob 2s ease-in-out infinite; }
        .animation-delay-1000 { animation-delay: -1s; }
      `}</style>
    </main>
  );
}
