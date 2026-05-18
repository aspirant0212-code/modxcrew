'use client';
import { useState, useRef, useEffect, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Layers, Sun, Link as LinkIcon, Star, ClipboardCheck, Tag, Wallet, Shield, FileText, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarCard from './components/CarCard';
// import Prism from './components/Prism/Prism';
import { CARS } from './data/cars';
import ProTextType from './components/ProTextType';
import { InteractiveBackground, TypeWriter, ShineBorder } from './components/CustomizationEffects';
// import { Skiper19 } from './components/Skiper19';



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
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2 - 0.05} />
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

/* ── Cinematic Hero (NEW) ──────────────────────────────────────── */
function CinematicHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const gifY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 0.75]);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1,
        height: '100vh',
        background: '#000',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* GIF — full-bleed background with subtle parallax */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-5%',
          zIndex: 0,
          y: gifY,
          willChange: 'transform',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-new-era-auto-preview-W56vp0xD.gif"
          alt="Hero banner"
          style={{
            width: '100%',
            height: '110%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
      </motion.div>

      {/* Bottom gradient for text legibility */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '55%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
        zIndex: 2,
        pointerEvents: 'none',
      }} />

      {/* Scroll-fade dark overlay */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          opacity: overlayOpacity,
          zIndex: 3,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom-left: description + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          bottom: 60,
          left: 'clamp(24px, 5vw, 80px)',
          zIndex: 5,
          maxWidth: 360,
        }}
      >
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          color: 'rgba(255,255,255,0.75)',
          lineHeight: 1.65,
          marginBottom: 28,
        }}>
          Choose from thousands of certified cars<br />
          you can trust, transparently priced,<br />
          because buying a car should feel exciting.
        </p>
        <Link href="/inventory" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: '#fff',
          color: '#111',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          padding: '14px 28px',
          textDecoration: 'none',
          border: 'none',
          cursor: 'pointer',
          transition: 'background 0.25s, color 0.25s',
        }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = 'var(--orange)';
            (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = '#fff';
            (e.currentTarget as HTMLAnchorElement).style.color = '#111';
          }}
        >
          Shop Now →
        </Link>
      </motion.div>

      {/* Bottom-right: bold tagline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          bottom: 60,
          right: 'clamp(24px, 5vw, 80px)',
          zIndex: 5,
          maxWidth: 380,
          textAlign: 'right',
        }}
      >
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(20px, 2.8vw, 36px)',
          fontWeight: 800,
          color: '#fff',
          lineHeight: 1.15,
          letterSpacing: '-0.01em',
          textTransform: 'uppercase',
        }}>
          Find the perfect car<br />that fits your journey
        </p>
      </motion.div>
    </section>
  );
}

/* ── OLD Parallax Hero (commented out) ────────────────────────── */
/*
function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const carY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section ref={containerRef} style={{
      position: 'sticky', top: 0, zIndex: 1, height: '100vh',
      background: 'linear-gradient(180deg, #D00000 0%, #FF4D00 50%, #FFCC00 100%)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden',
      padding: '140px 20px 100px',
    }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.8 }}>
        <Prism animationType="rotate" timeScale={0.3} height={4.0} baseWidth={6.0} scale={4.0} hueShift={-0.5} colorFrequency={1.2} noise={0.6} glow={1.5} />
      </div>
      <motion.div style={{ textAlign: 'center', marginBottom: 60, position: 'relative', zIndex: 10, maxWidth: 900, y: textY }}>
        <ProTextType
          text={["We offer vehicles from the world's most iconic brands", "Experience the pinnacle of automotive engineering", "Your journey to luxury starts here."]}
          as="h1" typingSpeed={60} pauseDuration={3000} textColors={['#000000']} cursorCustomColor="#000000"
          sizingMode="fluid" minFont={32} maxFont={64} fluidVw={5} textAlign="center"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 24 }}
        />
      </motion.div>
      <motion.div style={{ width: '100%', maxWidth: 1100, position: 'relative', zIndex: 5, scale: carScale, y: carY, willChange: 'transform' }}>
        <img src="/porsche.png" alt="Porsche 911" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </motion.div>
    </section>
  );
}
*/

/* ── About Us Section ────────────────────────────────────────── */
function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const words = textRef.current.querySelectorAll('.about-word');

    gsap.from(words, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      x: 60,
      opacity: 0,
      stagger: 0.04,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  const text = "At MODX Crew, we redefine the luxury car experience. Our mission is to provide an elite selection of pre-owned vehicles, each meticulously inspected to ensure the highest standards of quality and performance. Join the crew and drive the extraordinary.";

  return (
    <section ref={containerRef} style={{
      padding: '160px 60px',
      background: '#fff',
      position: 'relative',
      zIndex: 10,
      overflow: 'hidden',
      boxShadow: '0 -20px 40px rgba(0,0,0,0.05)'
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 40 }}
        >
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: 12 }}>Our Essence</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 6vw, 72px)', fontWeight: 800, color: '#111', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            Driving Excellence,<br />Defined by Quality.
          </h2>
        </motion.div>

        <div ref={textRef} style={{ maxWidth: 850, marginTop: 60 }}>
          <p style={{
            fontSize: 'clamp(22px, 3.5vw, 36px)',
            fontWeight: 500,
            lineHeight: 1.35,
            color: '#333',
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: '0.35em',
            rowGap: '0.15em'
          }}>
            {text.split(" ").map((word, i) => (
              <span key={i} className="about-word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>{word}</span>
            ))}
          </p>
        </div>
      </div>

      {/* Background large text with subtle movement */}
      {/* <motion.div 
        initial={{ x: '10%' }}
        whileInView={{ x: '-5%' }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        style={{ 
          position: 'absolute', 
          right: '-5%', 
          top: '15%', 
          fontSize: '18vw', 
          fontWeight: 900, 
          color: '#f8f8f8', 
          zIndex: 0, 
          pointerEvents: 'none', 
          fontFamily: 'var(--font-display)',
          opacity: 0.8
        }}
      >
        ABOUT
      </motion.div> */}
    </section>
  );
}

/* ── Curved Spinning Badge ───────────────────────────────────── */
function SpinningCurvedBadge({ text, size = 140 }: { text: string; size?: number }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <path
          id="badge-curve"
          d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
          fill="none"
        />
        <text style={{ fontSize: '10px', fill: 'var(--orange)', fontFamily: 'var(--font-display)', letterSpacing: '0.2em', fontWeight: 600, textTransform: 'uppercase' }}>
          <textPath href="#badge-curve" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      {/* Inner Icon */}
      <div style={{ color: 'var(--orange)' }}>
        <Star size={size * 0.2} fill="currentColor" />
      </div>
    </motion.div>
  );
}

/* ── Customization Section ─────────────────────────────────────── */
function CustomizationSection() {
  return (
    <section style={{
      padding: '160px 60px',
      background: '#0B0B10',
      position: 'relative',
      overflow: 'hidden',
      color: '#fff',
      zIndex: 10
    }}>
      <InteractiveBackground />

      {/* Floating Curved Badge */}
      <div style={{ position: 'absolute', top: 80, right: '10%', zIndex: 20 }}>
        <SpinningCurvedBadge text="MODX CREW • CRAFTSMANSHIP • " size={140} />
      </div>

      <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.3em', color: 'var(--orange)', marginBottom: 16, textTransform: 'uppercase', fontWeight: 700 }}>Craftsmanship</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 5vw, 64px)',
            fontWeight: 800,
            lineHeight: 1,
            color: '#fff',
            marginBottom: 24
          }}>
            Tailored to your <br />
            <span style={{ color: 'var(--orange)' }}>
              <TypeWriter strings={['Lifestyle', 'Passion', 'Ambition', 'Identity']} />
            </span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 18, maxWidth: 600, marginInline: 'auto', fontFamily: 'var(--font-display)' }}>
            Every car we sell can be customized to reflect who you are. From performance tuning to aesthetic enhancements.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          <ShineBorder borderRadius={32} color={["#FF8000", "#E8A020"]}>
            <div style={{ padding: 48, height: '100%', background: '#242428', borderRadius: 32 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                <Zap size={22} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, fontFamily: 'var(--font-display)' }}>Performance Tuning</h3>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>Optimize your engine and suspension for the ultimate driving experience.</p>
            </div>
          </ShineBorder>

          <ShineBorder borderRadius={32} color={["#FF8000", "#E8A020"]}>
            <div style={{ padding: 48, height: '100%', background: '#242428', borderRadius: 32 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                <Layers size={22} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, fontFamily: 'var(--font-display)' }}>Bespoke Interiors</h3>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>Custom leather stitching and premium materials tailored to your comfort.</p>
            </div>
          </ShineBorder>

          <ShineBorder borderRadius={32} color={["#FF8000", "#E8A020"]}>
            <div style={{ padding: 48, height: '100%', background: '#242428', borderRadius: 32 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,128,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: 'var(--orange)' }}>
                <Star size={22} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, fontFamily: 'var(--font-display)' }}>Exterior Styling</h3>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>Exclusive paint finishes and aerodynamic kits to make a statement.</p>
            </div>
          </ShineBorder>
        </div>
      </div>
    </section>
  );
}


/* ── Sell Your Car Section ───────────────────────────────────── */
function SellCarSection() {
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <section style={{
      padding: '160px 0',
      background: '#0B0B10',
      position: 'relative',
      overflow: 'hidden',
      color: '#fff'
    }}>
      {/* Background Effects */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(255,128,0,0.1) 0%, transparent 70%)', filter: 'blur(100px)' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(139,26,26,0.1) 0%, transparent 70%)', filter: 'blur(120px)' }} />
      </div>

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, alignItems: 'center' }}>

          {/* Left Side: Text and Form */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="glow-line" />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.3em', color: 'var(--orange)', marginBottom: 12, textTransform: 'uppercase', fontWeight: 700 }}>Valuation Engine v2.0</p>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 6vw, 70px)',
                fontWeight: 800,
                color: '#fff',
                marginBottom: 24,
                lineHeight: 0.95,
                letterSpacing: '-0.04em'
              }}>
                <CharacterReveal text="Turn Your Car Into Capital." />
              </h2>
              <p style={{
                fontSize: 18,
                color: 'rgba(255,255,255,0.5)',
                marginBottom: 48,
                maxWidth: 500,
                lineHeight: 1.6
              }}>
                Our proprietary AI-driven valuation engine scans real-time market data to give you the most accurate quote for your vehicle in seconds.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: 40,
                borderRadius: 32,
                backdropFilter: 'blur(20px)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
                {['Brand', 'Model', 'Year'].map((label) => (
                  <div key={label} style={{ flex: 1 }}>
                    <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{label}</p>
                    <div style={{
                      background: 'rgba(255,255,255,0.05)',
                      padding: '12px 16px',
                      borderRadius: 12,
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.8)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      cursor: 'pointer'
                    }}>
                      Select {label}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                display: 'flex',
                gap: 12,
                background: 'rgba(255,255,255,0.05)',
                padding: 6,
                borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
              }}>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter Contact Number"
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    padding: '0 28px',
                    fontSize: 16,
                    outline: 'none',
                    color: '#fff'
                  }}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsSubmitting(true)}
                  style={{
                    background: 'linear-gradient(90deg, var(--orange), var(--amber))',
                    color: '#fff',
                    padding: '16px 36px',
                    borderRadius: 100,
                    border: 'none',
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    boxShadow: '0 8px 24px rgba(255,128,0,0.3)'
                  }}
                >
                  {isSubmitting ? 'Initializing...' : 'Get Instant Quote'}
                </motion.button>
              </div>

              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 24, textAlign: 'center' }}>
                <Shield size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                Secure processing. No spam guaranteed.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Visual and Stats */}
          <div style={{ position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <img
                src="/sell-car-futuristic.png"
                alt="AI Car Valuation"
                style={{ width: '100%', height: 'auto', borderRadius: 40, boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}
              />

              {/* Animated Scan Line */}
              <motion.div
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{
                  position: 'absolute',
                  left: '5%',
                  right: '5%',
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, var(--orange), transparent)',
                  boxShadow: '0 0 20px var(--orange)',
                  zIndex: 2,
                  pointerEvents: 'none'
                }}
              />
            </motion.div>

            {/* HUD Overlay Stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-40px',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                padding: '20px 28px',
                borderRadius: 20,
                border: '1px solid rgba(255,255,255,0.1)',
                zIndex: 5
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--orange-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--orange)' }}>
                  <Zap size={20} />
                </div>
                <div>
                  <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Process Speed</p>
                  <p style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>0.4s <span style={{ fontSize: 10, color: 'var(--certified)' }}>Live</span></p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={{
                position: 'absolute',
                bottom: '40px',
                left: '-60px',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: 24,
                border: '1px solid rgba(255,255,255,0.1)',
                zIndex: 5,
                maxWidth: 220
              }}
            >
              <p style={{ fontSize: 9, color: 'var(--orange)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12, fontWeight: 700 }}>Market Analysis</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>Cross-referencing 50k+ active listings for maximum accuracy.</p>
            </motion.div>
          </div>

        </div>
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
      <CinematicHeroSection />
      {/* <HeroSection /> */}
      <AboutSection />
      <CustomizationSection />

      {/* <Skiper19 /> */}

      <div style={{ position: 'relative', zIndex: 10, background: 'var(--bg)' }}>
        {/* WHAT WE DO (REIMAGINED WITH FRAMER MOTION) */}
        <section style={{ padding: '120px 60px', position: 'relative', overflow: 'hidden', background: '#070707', color: '#fff' }}>
          {/* Background Ambient Lights */}
          <div style={{ position: 'absolute', top: '10%', left: '5%', width: '30%', height: '40%', background: 'radial-gradient(circle, rgba(255,128,0,0.05) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '40%', height: '50%', background: 'radial-gradient(circle, rgba(139,26,26,0.05) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />

          <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <div style={{ marginBottom: 80 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="glow-line" />
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.3em', color: 'var(--orange)', marginBottom: 12, textTransform: 'uppercase', fontWeight: 700 }}>Service Suite</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em', color: '#fff' }}>
                  Four ways we<br />
                  <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>serve you.</span>
                </h2>
              </motion.div>
            </div>

            <motion.div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
            >
              {[
                { icon: <Tag size={40} />, n: '01', title: 'Buy', desc: 'Browse 200+ certified preowned cars. Each vehicle is meticulously inspected, fairly priced, and backed by our crew to ensure a premium driving experience from day one.', href: '/inventory', color: '#E8A020' },
                { icon: <Zap size={40} />, n: '02', title: 'Sell', desc: 'Get an instant, data-driven quote in minutes. Seamlessly sell your current vehicle or trade it in directly toward your next luxury upgrade.', href: '/sell', color: '#E8A020' },
                { icon: <Wallet size={40} />, n: '03', title: 'Finance', desc: 'Unlock exclusive EMI rates starting from 7.9% p.a. Get pre-approved in under 2 hours, and drive your dream car home within 48 hours.', href: '/finance', color: '#E8A020' },
                { icon: <Shield size={40} />, n: '04', title: 'Inspection', desc: 'Complete 150-point vulnerability check. Full diagnostic and mechanical report on the vehicle to ensure absolutely no surprises down the road.', href: '/#about', color: '#E8A020' },
              ].map((service, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                  }}
                  className="folder-card group"
                  style={{ position: 'relative', height: 420, cursor: 'pointer' }}
                >
                  {/* TAB */}
                  <div className="folder-tab-wrap" style={{ position: 'absolute', top: 0, left: 0, height: 48, display: 'flex', zIndex: 2 }}>
                    <div className="folder-tab-left" style={{
                      width: 50, height: '100%',
                      borderTop: '1px solid rgba(255,255,255,0.2)',
                      borderLeft: '1px solid rgba(255,255,255,0.2)',
                      borderTopLeftRadius: 16,
                      background: '#070707',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
                    }} />
                    <div className="folder-tab-right" style={{
                      width: 24, height: '100%',
                      borderTop: '1px solid rgba(255,255,255,0.2)',
                      borderRight: '1px solid rgba(255,255,255,0.2)',
                      borderTopRightRadius: 8,
                      background: '#070707',
                      transform: 'skewX(25deg)',
                      transformOrigin: 'bottom left',
                      marginLeft: -1,
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
                    }} />
                    <span className="folder-tab-text" style={{
                      position: 'absolute', left: 20, top: 16,
                      fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
                      color: 'rgba(255,255,255,0.5)',
                      transition: 'color 0.4s', zIndex: 3
                    }}>
                      / {service.n}
                    </span>
                    <div className="folder-tab-hider" style={{
                      position: 'absolute', bottom: -1, left: 1, width: 73, height: 3,
                      background: '#070707', transition: 'background 0.4s', zIndex: 4
                    }} />
                  </div>

                  {/* BODY */}
                  <div className="folder-body" style={{
                    position: 'absolute', top: 47, left: 0, right: 0, bottom: 0,
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderTopRightRadius: 20,
                    borderBottomRightRadius: 20,
                    borderBottomLeftRadius: 20,
                    borderTopLeftRadius: 0,
                    background: '#070707',
                    transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                    overflow: 'hidden',
                    zIndex: 1
                  }}>
                    {/* INACTIVE STATE */}
                    <div className="folder-inactive" style={{
                      position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center', padding: 24,
                      transition: 'opacity 0.4s, transform 0.4s'
                    }}>
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 32, filter: 'drop-shadow(0 10px 20px rgba(255,255,255,0.2))' }}
                      >
                        {service.icon}
                      </motion.div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, color: '#fff', textAlign: 'center' }}>
                        {service.title}
                      </h3>
                    </div>

                    {/* ACTIVE STATE */}
                    <div className="folder-active" style={{
                      position: 'absolute', inset: 0, padding: '40px 32px',
                      display: 'flex', flexDirection: 'column', justifyContent: 'center',
                      opacity: 0, transform: 'translateY(20px)',
                      transition: 'opacity 0.4s, transform 0.4s', pointerEvents: 'none'
                    }}>
                      <p style={{ fontSize: 15, color: '#fff', lineHeight: 1.6, fontWeight: 500, marginBottom: 32 }}>
                        {service.desc}
                      </p>
                      <Link href={service.href} style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        fontSize: 13, fontWeight: 800, color: '#fff',
                        textTransform: 'uppercase', letterSpacing: '0.05em',
                        textDecoration: 'none'
                      }}>
                        <div style={{ background: '#ff8000', color: '#111', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          →
                        </div>
                        Explore
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FEATURED INVENTORY (Carousel Version) */}
        <section style={{ padding: '110px 0', background: 'var(--surface)', overflow: 'hidden' }}>
          <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
              <div>
                <div className="glow-line" />
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>Crew Picks</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, lineHeight: 0.95 }}>Featured this<br /><span style={{ color: 'var(--text-2)' }}>week.</span></h2>
              </div>
              <Link href="/inventory" className="cta-ghost-border">View All Cars →</Link>
            </div>
          </div>

          <div className="carousel-wrapper">
            <div className="carousel-track track-1">
              {featured.map((car, index) => (
                <div key={`set1-${car.id}-${index}`} className="carousel-item">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
            <div className="carousel-track track-2">
              {featured.map((car, index) => (
                <div key={`set2-${car.id}-${index}`} className="carousel-item">
                  <CarCard car={car} />
                </div>
              ))}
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
        {/* <ThreeDCarSection /> */}

        {/* EMI CALCULATOR */}
        {/* <section style={{ padding: '110px 60px', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }} id="finance">
          <div style={{ position: 'absolute', right: -200, bottom: -200, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,128,0,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
            <div className="glow-line" />
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--orange)', marginBottom: 10, textTransform: 'uppercase' }}>Finance</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, marginBottom: 60, lineHeight: 0.95 }}>Know your EMI<br /><span style={{ color: 'var(--text-2)' }}>before you commit.</span></h2>
            <EMICalculator />
          </div>
        </section> */}

        {/* SELL YOUR CAR */}
        <SellCarSection />

        {/* CONTACT */}
        {/* <section style={{ padding: '110px 60px' }} id="contact">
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
        </section> */}


        {/* MODX UNIVERSE */}
        <section style={{
          padding: '160px 60px',
          background: '#070707',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background Ambient Glows */}
          <div style={{ position: 'absolute', top: '20%', left: '30%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(46,204,113,0.05) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '20%', right: '30%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(155,89,182,0.05) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />

          <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 10 }}>
            <div style={{ textAlign: 'center', marginBottom: 80 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.3em', color: 'var(--orange)', marginBottom: 16, textTransform: 'uppercase', fontWeight: 700 }}>Ecosystem</p>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(40px, 6vw, 72px)',
                  fontWeight: 800,
                  lineHeight: 1,
                  color: '#fff',
                  letterSpacing: '-0.03em'
                }}>
                  <CharacterReveal text="One Crew. Three Worlds." />
                </h2>
                <div style={{ width: 80, height: 2, background: 'var(--orange)', margin: '24px auto', borderRadius: 2 }} />
              </motion.div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
              {[
                {
                  id: '02',
                  title: 'MODX Preowned',
                  desc: 'Wider inventory. More cities. Same trust mark.',
                  href: '/preowned',
                  color: '#2ECC71',
                  img: '/universe-preowned.png'
                },
                {
                  id: '03',
                  title: 'MODX Culture',
                  desc: 'Car culture, events, editorial content & community.',
                  href: '/culture',
                  color: '#9B59B6',
                  img: '/universe-culture.png'
                }
              ].map((platform, idx) => (
                <motion.a
                  key={platform.id}
                  href={platform.href}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                  whileHover={{ y: -10 }}
                  style={{
                    position: 'relative',
                    height: 520,
                    borderRadius: 32,
                    overflow: 'hidden',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 48,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: '#111'
                  }}
                >
                  {/* Background Image with Overlay */}
                  <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img
                      src={platform.img}
                      alt={platform.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      className="universe-img"
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(to top, #000 0%, transparent 60%, rgba(0,0,0,0.4) 100%)`
                    }} />
                  </div>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 12px',
                      borderRadius: 100,
                      background: `${platform.color}15`,
                      border: `1px solid ${platform.color}30`,
                      marginBottom: 24
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: platform.color, boxShadow: `0 0 10px ${platform.color}` }} />
                      <span style={{ fontSize: 10, color: platform.color, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Platform {platform.id}</span>
                    </div>

                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(32px, 4vw, 48px)',
                      fontWeight: 800,
                      color: '#fff',
                      lineHeight: 1,
                      marginBottom: 16,
                      letterSpacing: '-0.02em'
                    }}>
                      {platform.title.split(' ').map((word, i) => (
                        <span key={i} style={{ display: 'block' }}>{word}</span>
                      ))}
                    </h3>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      marginTop: 24
                    }}>
                      <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 240, lineHeight: 1.5 }}>
                        {platform.desc}
                      </p>
                      <div style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        border: `1px solid rgba(255,255,255,0.2)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 24,
                        transition: 'all 0.3s'
                      }} className="universe-arrow">
                        →
                      </div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <style>{`
                    a:hover .universe-img { transform: scale(1.05); }
                    a:hover .universe-arrow { background: ${platform.color}; border-color: ${platform.color}; box-shadow: 0 0 20px ${platform.color}40; }
                  `}</style>
                </motion.a>
              ))}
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
        
        /* Folder Card Interactions */
        .folder-card:hover .folder-tab-left,
        .folder-card:hover .folder-tab-right,
        .folder-card:hover .folder-body {
          background: #111 !important;
          border-color: #ff8000 !important;
        }
        .folder-card:hover .folder-tab-hider {
          background: #111 !important;
        }
        .folder-card:hover .folder-tab-text {
          color: #ff8000 !important;
        }
        .folder-card:hover .folder-inactive {
          opacity: 0 !important;
          transform: translateY(-20px) !important;
        }
        .folder-card:hover .folder-active {
          opacity: 1 !important;
          transform: translateY(0) !important;
          pointer-events: auto !important;
        }
        
        /* Carousel Styles */
        @media (min-width: 768px) {
          .carousel-wrapper {
            display: flex;
            overflow: hidden;
            width: 100%;
          }
          .carousel-wrapper:hover .carousel-track {
            animation-play-state: paused;
          }
          .carousel-track {
            display: flex;
            gap: 32px;
            padding-right: 32px;
            width: max-content;
            animation: carousel-scroll 40s linear infinite;
          }
          .carousel-item {
            width: 400px;
            flex-shrink: 0;
          }
          @keyframes carousel-scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
        }
        @media (max-width: 767px) {
          .carousel-wrapper {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 20px;
            padding: 0 20px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .carousel-wrapper::-webkit-scrollbar {
            display: none;
          }
          .carousel-track.track-1 {
            display: contents;
          }
          .carousel-track.track-2 {
            display: none !important;
          }
          .carousel-item {
            scroll-snap-align: center;
            width: 85vw;
            flex-shrink: 0;
          }
        }
      `}</style>
    </main>
  );
}
