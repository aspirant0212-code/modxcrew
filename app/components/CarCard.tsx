'use client';

import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ShieldCheck, ChevronDown, ChevronUp, Gauge, Fuel, Zap, ArrowRight, Wallet, User } from 'lucide-react';
import { Car } from '../data/cars';
import Link from 'next/link';

export default function CarCard({ car, view = 'grid' }: { car: Car; view?: 'grid' | 'grid2' | 'grid3' | 'list' }) {

  if (view === 'list') {
    return (
      <motion.div
        whileHover={{ x: 8 }}
        style={{
          padding: '24px 32px',
          display: 'flex',
          gap: 32,
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          // background: 'rgba(5,5,5,0.2)',
          cursor: 'pointer'
        }}
      >
        <div style={{ width: 180, height: 120, borderRadius: 20, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/porsche.png"
            alt={car.name}
            style={{ width: '110%', height: 'auto', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))' }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{car.year} · {car.ownership} · {car.body}</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, marginBottom: 12, color: 'white' }}>{car.name}</h3>
          <div style={{ display: 'flex', gap: 20, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Gauge size={16} color="var(--orange)" /> {car.km.toLocaleString()} km</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Fuel size={16} color="var(--orange)" /> {car.fuel}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Zap size={16} color="var(--orange)" /> {car.transmission}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: 'white', marginBottom: 2 }}>₹{(car.price / 100000).toFixed(1)}L</p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginBottom: 16, fontWeight: 500 }}>EMI ~₹{Math.round(car.price * 0.022 / 1000)}k/mo</p>
          <Link href={`/inventory/${car.id}`} style={{
            background: 'rgba(255,255,255,0.05)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '12px 24px',
            borderRadius: 100,
            fontFamily: 'var(--font-display)',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.05em',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'all 0.3s'
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.background = 'rgba(255,128,0,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          >
            VIEW DETAILS <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    );
  }

  const CAR_GRADIENTS = [
    ['#4A90E2', '#003366'], // Blue
    ['#E74C3C', '#78281F'], // Red
    ['#2ECC71', '#145A32'], // Green
    ['#F1C40F', '#7D6608'], // Gold
    ['#9B59B6', '#4A235A'], // Purple
    ['#34495E', '#17202A'], // Dark Grey
    ['#FF9B33', '#FF6000'], // Orange
    ['#1ABC9C', '#0E6251'], // Teal
    ['#D35400', '#6E2C00'], // Rust
    ['#BDC3C7', '#424949'], // Silver
  ];
  const gradient = CAR_GRADIENTS[parseInt(car.id) % CAR_GRADIENTS.length] || ['#FF9B33', '#FF6000'];
  const bgStyle = `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`;

  return (
    <LayoutGroup>
      <motion.div
        layout
        initial="rest"
        whileHover="hover"
        animate="rest"
        style={{
          width: '100%',
          borderRadius: 24,
          overflow: 'hidden',
          cursor: 'pointer',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          background: 'transparent'
        }}
      >

        {/* Image Section - WHITE BG, NO BORDER */}
        <motion.div
          layout
          style={{
            height: 200,
            width: '100%',
            background: '#ffffff',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            layout
            src="/porsche.png" // placeholder as used in current CarCard
            alt={car.name}
            variants={{
              rest: { scale: 1, y: 0, filter: 'drop-shadow(0 15px 15px rgba(0,0,0,0.15))' },
              hover: { scale: 1.15, y: -15, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.3))' }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              width: '90%',
              height: 'auto',
              objectFit: 'contain',
              zIndex: 2
            }}
          />
          {/* Subtle floor shadow / reflection on white bg */}
          <div style={{ position: 'absolute', bottom: 30, width: '70%', height: 20, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 70%)', filter: 'blur(4px)', zIndex: 1 }} />
        </motion.div>

        {/* Essential Details & Expanded Content (COLORED BG WITH BORDER) */}
        <motion.div
          layout
          style={{
            background: bgStyle,
            borderTop: '1px solid rgba(255,255,255,0.4)',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.3)',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            zIndex: 2
          }}
        >
          {/* Essential Details (Closed State) */}
          <motion.div layout style={{ padding: '24px 24px 20px 24px' }}>
            {/* Spec Badges (Pills) */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {[
                { icon: '•', text: car.body },
                { icon: '⏱', text: `${(car.km / 1000).toFixed(1)}k km` },
                { icon: '⚙', text: car.transmission }
              ].map((badge, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.9)', color: '#000', padding: '4px 10px',
                  borderRadius: 100, fontSize: 11, fontWeight: 800,
                  display: 'flex', gap: 4, alignItems: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  <span>{badge.icon}</span> {badge.text}
                </div>
              ))}
            </div>

            {/* Title & Subtitle */}
            <motion.h3 layout style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#000', lineHeight: 1.1, marginBottom: 4 }}>
              {car.name}
            </motion.h3>
            <motion.p layout style={{ fontSize: 16, color: 'rgba(0,0,0,0.6)', fontWeight: 800, textTransform: 'uppercase', marginBottom: 16 }}>
              {car.year} {car.fuel}
            </motion.p>

            {/* Description */}
            <motion.p layout style={{ fontSize: 13, color: 'rgba(0,0,0,0.8)', lineHeight: 1.5, fontWeight: 600, marginBottom: 0 }}>
              The {car.year} {car.name} successfully blends luxury heritage with the technology and refinement demanded of a modern vehicle.
            </motion.p>
          </motion.div>

          {/* Action Button */}
          <div style={{ padding: '0 24px 24px 24px', marginTop: 'auto' }}>
            <Link href={`/inventory/${car.id}`} style={{
              background: '#111',
              color: 'white',
              padding: '16px',
              borderRadius: 100,
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'all 0.3s',
              boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.background = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = '#111'; }}
            >
              EXPLORE DETAILS <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
