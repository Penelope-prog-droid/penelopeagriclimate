import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: AgriClimateAssist,
})

// SVG Icons
function IconWeather() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.22 6.22l2.12 2.12M19.66 19.66l2.12 2.12M6.22 21.78l2.12-2.12M19.66 8.34l2.12-2.12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IconDrop() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 4C14 4 6 13 6 18a8 8 0 0016 0c0-5-8-14-8-14z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 20a4 4 0 004-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IconSeedling() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 24V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M14 12C14 12 8 8 5 4c7 0 12 4 9 8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M14 16c0 0 5-3 8-6-7 0-11 3-8 6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}
function IconAlert() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 4L3 23h22L14 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M14 11v5M14 19.5v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IconChart() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M4 22h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7 22V16M12 22V10M17 22V14M22 22V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IconMap() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )
}
function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M3 9l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function IconArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// Animated counter
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const observed = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observed.current) {
          observed.current = true
          let start = 0
          const duration = 1800
          const step = 16
          const increment = target / (duration / step)
          const timer = setInterval(() => {
            start += increment
            if (start >= target) { setCount(target); clearInterval(timer) }
            else setCount(Math.floor(start))
          }, step)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

// Section reveal hook
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

export default function AgriClimateAssist() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#problem', label: 'The Problem' },
    { href: '#solution', label: 'Solution' },
    { href: '#prototype', label: 'Prototype' },
    { href: '#journey', label: 'Journey' },
    { href: '#future', label: 'Future' },
  ]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
        background: scrolled ? 'rgba(11,21,9,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212,168,60,0.15)' : 'none',
        transition: 'all 0.4s ease',
        padding: '0 max(24px, env(safe-area-inset-left))'
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--green), var(--gold))',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C10 2 4 8 4 13a6 6 0 0012 0C16 8 10 2 10 2z" fill="white" opacity="0.9"/>
                <path d="M10 8v9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--cream)', letterSpacing: '-0.01em' }}>
              AgriClimate<span style={{ color: 'var(--gold)' }}>Assist</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden md:flex">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="nav-link"
                style={{ color: 'var(--cream-dim)', textDecoration: 'none', fontSize: 14, fontWeight: 500, letterSpacing: '0.02em' }}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cream)', padding: 8 }}
            className="md:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {menuOpen
                ? <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{
            background: 'rgba(11,21,9,0.98)', borderTop: '1px solid rgba(212,168,60,0.15)',
            padding: '16px 24px 24px'
          }}>
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                style={{ display: 'block', color: 'var(--cream)', textDecoration: 'none', padding: '12px 0', fontSize: 16, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden', paddingTop: 72 }}>
        {/* Background organic shapes */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', top: '-20%', right: '-15%', width: '70vw', height: '70vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(92,158,106,0.08) 0%, transparent 70%)',
          }}/>
          <div style={{
            position: 'absolute', bottom: '-10%', left: '-20%', width: '60vw', height: '60vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,168,60,0.06) 0%, transparent 70%)',
          }}/>
          {/* Geometric field lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }} preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="var(--gold)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
          {/* Floating orbs */}
          <div style={{ position: 'absolute', top: '20%', right: '12%', width: 120, height: 120, borderRadius: '50%', border: '1px solid rgba(212,168,60,0.2)', animation: 'spin-slow 20s linear infinite' }}/>
          <div style={{ position: 'absolute', top: '22%', right: '13.5%', width: 90, height: 90, borderRadius: '50%', border: '1px solid rgba(212,168,60,0.15)', animation: 'spin-slow 14s linear infinite reverse' }}/>
        </div>

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 24px 120px', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 780 }}>
            {/* Eyebrow */}
            <div className="animate-fade-up delay-1" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
              <div style={{ width: 32, height: 1, background: 'var(--gold)' }}/>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                Climate-Smart Digital Farming
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(92,158,106,0.15)', border: '1px solid rgba(92,158,106,0.3)', borderRadius: 20, padding: '3px 10px' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-ring 2s ease-out infinite' }}/>
                <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>South Africa</span>
              </div>
            </div>

            <h1 className="animate-fade-up delay-2" style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 8vw, 104px)',
              fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.03em',
              margin: '0 0 24px', color: 'var(--cream)'
            }}>
              Agri<br/>
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Climate</em><br/>
              Assist
            </h1>

            <p className="animate-fade-up delay-3" style={{
              fontSize: 'clamp(17px, 2vw, 22px)', lineHeight: 1.65,
              color: 'var(--cream-dim)', maxWidth: 560, margin: '0 0 48px', fontWeight: 300
            }}>
              Helping South African farmers adapt to climate change with real-time weather intelligence, smart irrigation, and crop guidance — built for the land, by the land.
            </p>

            <div className="animate-fade-up delay-4" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href="#solution" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: 'var(--gold)', color: 'var(--bg)', textDecoration: 'none',
                padding: '14px 28px', borderRadius: 4, fontWeight: 600, fontSize: 15,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold-light)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--gold)')}>
                Explore the Platform <IconArrow/>
              </a>
              <a href="#journey" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                border: '1px solid rgba(240,232,214,0.25)', color: 'var(--cream)', textDecoration: 'none',
                padding: '14px 28px', borderRadius: 4, fontWeight: 500, fontSize: 15,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,232,214,0.25)'; e.currentTarget.style.color = 'var(--cream)' }}>
                Our Journey
              </a>
            </div>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up delay-5" style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 1, marginTop: 100,
            background: 'rgba(212,168,60,0.1)',
            border: '1px solid rgba(212,168,60,0.15)', borderRadius: 4, overflow: 'hidden',
            maxWidth: 700
          }}>
            {[
              { num: 3, suffix: '+', label: 'Key Farming Regions' },
              { num: 5, suffix: '', label: 'Smart Features' },
              { num: 6, suffix: '+', label: 'Beneficiary Groups' },
              { num: 100, suffix: '%', label: 'Free to Access' },
            ].map((stat, i) => (
              <div key={i} style={{ padding: '24px 20px', background: 'rgba(11,21,9,0.5)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>
                  <Counter target={stat.num} suffix={stat.suffix}/>
                </div>
                <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 6, letterSpacing: '0.05em', fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, animation: 'float 3s ease-in-out infinite' }}>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--gold), transparent)' }}/>
          <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-dim)' }}>Scroll</span>
        </div>
      </section>

      {/* INTRO BAND */}
      <section style={{ background: 'var(--bg-2)', borderTop: '1px solid rgba(212,168,60,0.1)', borderBottom: '1px solid rgba(212,168,60,0.1)', padding: '60px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', lineHeight: 1.6, color: 'var(--cream)', fontWeight: 300, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            "AgriClimate Assist provides farmers with simple and accessible tools to make smarter farming decisions based on weather conditions and environmental changes."
          </p>
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 6 }}>
            {[1,2,3].map(i => <div key={i} style={{ width: i === 2 ? 24 : 8, height: 3, borderRadius: 2, background: i === 2 ? 'var(--gold)' : 'rgba(212,168,60,0.3)' }}/>)}
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section id="problem" style={{ padding: 'clamp(80px, 10vw, 140px) 24px' }}>
        <ProblemSection/>
      </section>

      <div className="divider-gold"/>

      {/* SOLUTION */}
      <section id="solution" style={{ padding: 'clamp(80px, 10vw, 140px) 24px', background: 'var(--bg-2)' }}>
        <SolutionSection/>
      </section>

      <div className="divider-gold"/>

      {/* PROTOTYPE */}
      <section id="prototype" style={{ padding: 'clamp(80px, 10vw, 140px) 24px' }}>
        <PrototypeSection/>
      </section>

      <div className="divider-gold"/>

      {/* JOURNEY */}
      <section id="journey" style={{ padding: 'clamp(80px, 10vw, 140px) 24px', background: 'var(--bg-2)' }}>
        <JourneySection/>
      </section>

      <div className="divider-gold"/>

      {/* FUTURE */}
      <section id="future" style={{ padding: 'clamp(80px, 10vw, 140px) 24px' }}>
        <FutureSection/>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: 'var(--bg)', borderTop: '1px solid rgba(212,168,60,0.15)',
        padding: '48px 24px'
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 48 }}>
            <div style={{ maxWidth: 320 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--green), var(--gold))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C10 2 4 8 4 13a6 6 0 0012 0C16 8 10 2 10 2z" fill="white" opacity="0.9"/>
                    <path d="M10 8v9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--cream)' }}>
                  AgriClimate<span style={{ color: 'var(--gold)' }}>Assist</span>
                </span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--cream-dim)', lineHeight: 1.7 }}>
                A climate-smart digital farming solution designed to help South African farmers respond to the growing challenges caused by climate change.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Navigate</div>
                {navLinks.map(l => (
                  <a key={l.href} href={l.href} style={{ display: 'block', color: 'var(--cream-dim)', textDecoration: 'none', fontSize: 14, marginBottom: 10, transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--cream-dim)')}>
                    {l.label}
                  </a>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Regions Served</div>
                {['Limpopo', 'Free State', 'Northern Cape', 'Eastern Cape', 'KwaZulu-Natal'].map(r => (
                  <div key={r} style={{ fontSize: 14, color: 'var(--cream-dim)', marginBottom: 10 }}>{r}</div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--cream-dim)' }}>
              © 2025 AgriClimate Assist — Empowering South African Farmers
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }}/>
              <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500 }}>Climate-Smart Agriculture</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ——————————————————————————————
// PROBLEM SECTION
// ——————————————————————————————
function ProblemSection() {
  const { ref, visible } = useReveal()
  const painPoints = [
    { icon: '⚡', title: 'Unpredictable Weather', desc: 'Irregular rainfall patterns disrupt planting and harvesting schedules without warning.' },
    { icon: '☀️', title: 'Droughts & Heatwaves', desc: 'Rising temperatures and extended dry periods destroy crops and exhaust water supplies.' },
    { icon: '💧', title: 'Water Shortages', desc: 'Limited and shrinking water resources make irrigation planning critical and difficult.' },
    { icon: '🌾', title: 'Crop Failure', desc: 'Unsuitable crops and poor timing lead to complete harvest losses and financial ruin.' },
    { icon: '📡', title: 'Information Gap', desc: 'Small-scale farmers lack access to reliable, actionable climate and farming guidance.' },
    { icon: '📉', title: 'Financial Losses', desc: 'Environmental unpredictability drives up costs and pushes rural communities into food insecurity.' },
  ]
  return (
    <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px 80px', alignItems: 'start' }}>
        {/* Left column */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: 20 }}>
            — The Challenge
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', margin: '0 0 28px', color: 'var(--cream)' }}>
            Climate change<br/>
            <em style={{ fontStyle: 'italic', color: 'var(--terra)' }}>threatens</em><br/>
            our farms.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--cream-dim)', marginBottom: 24 }}>
            Climate change has become one of the biggest threats to agriculture in South Africa. Farmers are experiencing longer droughts, rising temperatures, irregular rainfall patterns, water shortages, and increased crop damage.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--cream-dim)', marginBottom: 40 }}>
            Many farmers — especially small-scale farmers in rural areas — struggle to access reliable climate information and practical farming guidance. Without proper support, the consequences are devastating.
          </p>
          {/* Research box */}
          <div style={{ background: 'rgba(192,85,53,0.08)', border: '1px solid rgba(192,85,53,0.25)', borderRadius: 4, padding: '24px 28px' }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: 12 }}>Research Validation</div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--cream-dim)', margin: 0 }}>
              Environmental reports confirm climate change continues to affect agricultural productivity in South Africa. Drought conditions, heatwaves, and changing rainfall patterns are increasingly common in Limpopo, Free State, and the Northern Cape — validating the urgent need for accessible climate-smart solutions.
            </p>
          </div>
        </div>

        {/* Right column — pain points grid */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease 0.2s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(212,168,60,0.08)', border: '1px solid rgba(212,168,60,0.12)', borderRadius: 4, overflow: 'hidden' }}>
            {painPoints.map((p, i) => (
              <div key={i} className="feature-card" style={{
                background: 'var(--bg)',
                padding: '28px 24px',
                borderBottom: i < 4 ? '1px solid rgba(212,168,60,0.08)' : 'none',
              }}>
                <div style={{ fontSize: 24, marginBottom: 12 }}>{p.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--cream)', marginBottom: 8, letterSpacing: '0.01em' }}>{p.title}</div>
                <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--cream-dim)' }}>{p.desc}</div>
              </div>
            ))}
          </div>
          {/* Affected regions */}
          <div style={{ marginTop: 24, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Limpopo', 'Free State', 'Northern Cape', 'Eastern Cape', 'KZN'].map(r => (
              <span key={r} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, background: 'rgba(92,158,106,0.1)', border: '1px solid rgba(92,158,106,0.25)', fontSize: 12, color: 'var(--green)', fontWeight: 500 }}>
                <IconMap/> {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ——————————————————————————————
// SOLUTION SECTION
// ——————————————————————————————
function SolutionSection() {
  const { ref, visible } = useReveal()
  const features = [
    {
      icon: <IconWeather/>,
      color: 'var(--green)',
      colorBg: 'rgba(92,158,106,0.1)',
      colorBorder: 'rgba(92,158,106,0.25)',
      title: 'Weather Forecast Dashboard',
      desc: 'Daily and weekly weather updates including temperature, rainfall predictions, and climate conditions to help farmers plan their activities with confidence.',
      tag: 'Real-Time Data',
    },
    {
      icon: <IconDrop/>,
      color: 'var(--gold)',
      colorBg: 'rgba(212,168,60,0.08)',
      colorBorder: 'rgba(212,168,60,0.2)',
      title: 'Smart Irrigation Advice',
      desc: 'Precise recommendations on when to irrigate crops and how to reduce unnecessary water usage during drought periods, conserving vital resources.',
      tag: 'Water Saving',
    },
    {
      icon: <IconSeedling/>,
      color: 'var(--green-light)',
      colorBg: 'rgba(130,192,142,0.08)',
      colorBorder: 'rgba(130,192,142,0.2)',
      title: 'Crop Recommendation Tool',
      desc: 'AI-backed suggestions for crops suited to specific climate conditions and seasons, helping farmers select drought-resistant and climate-friendly varieties.',
      tag: 'Smart Planting',
    },
    {
      icon: <IconAlert/>,
      color: 'var(--terra)',
      colorBg: 'rgba(192,85,53,0.08)',
      colorBorder: 'rgba(192,85,53,0.25)',
      title: 'Climate Alert System',
      desc: 'Early warnings about droughts, floods, heatwaves, and extreme weather events — giving farmers the preparation time they need to protect their crops.',
      tag: 'Early Warning',
    },
    {
      icon: <IconChart/>,
      color: 'var(--gold)',
      colorBg: 'rgba(212,168,60,0.08)',
      colorBorder: 'rgba(212,168,60,0.2)',
      title: 'Farm Tracker',
      desc: 'Monitor water usage, crop health, and estimated farming performance improvements over time — giving you a complete picture of your farm\'s resilience.',
      tag: 'Performance Insights',
    },
  ]
  return (
    <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease', marginBottom: 72 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--green)', marginBottom: 20 }}>
          — The Platform
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'end' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, color: 'var(--cream)' }}>
            Five tools.<br/>
            <em style={{ color: 'var(--green)', fontStyle: 'italic' }}>One platform.</em>
          </h2>
          <div>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--cream-dim)', margin: '0 0 24px' }}>
              AgriClimate Assist combines climate intelligence, farming guidance, and sustainability tools into a single accessible system — designed for the realities of South African agriculture.
            </p>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-dim)', marginBottom: 12 }}>Unique Advantage</div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--cream-dim)', margin: 0 }}>
              Unlike complex agricultural technologies, this solution is designed to be easy to use, practical, and affordable for local farmers — from small-scale growers to commercial operations.
            </p>
          </div>
        </div>
      </div>

      {/* Features — asymmetric grid */}
      <div style={{ opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.3s' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card" style={{
              background: 'var(--bg)',
              border: `1px solid ${f.colorBorder}`,
              borderRadius: 4, padding: '32px 28px',
              gridColumn: i === 4 ? 'span 2' : 'span 1',
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 8,
                background: f.colorBg, color: f.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
                border: `1px solid ${f.colorBorder}`,
              }}>
                {f.icon}
              </div>
              <div style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 20, background: f.colorBg, border: `1px solid ${f.colorBorder}`, fontSize: 10, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: f.color, marginBottom: 16 }}>
                {f.tag}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--cream)', margin: '0 0 12px', letterSpacing: '-0.01em' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--cream-dim)', margin: 0 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Beneficiaries */}
      <div style={{ marginTop: 64, opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.5s' }}>
        <div style={{ background: 'var(--bg)', border: '1px solid rgba(212,168,60,0.15)', borderRadius: 4, padding: '40px 40px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>
            Who Benefits
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {['Small-scale farmers', 'Commercial farmers', 'Rural farming communities', 'Agricultural cooperatives', 'SA agricultural sector', 'Communities facing food insecurity'].map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', background: 'rgba(92,158,106,0.07)', border: '1px solid rgba(92,158,106,0.2)', borderRadius: 4 }}>
                <span style={{ color: 'var(--green)' }}><IconCheck/></span>
                <span style={{ fontSize: 14, color: 'var(--cream)', fontWeight: 500 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ——————————————————————————————
// PROTOTYPE SECTION
// ——————————————————————————————
function PrototypeSection() {
  const { ref, visible } = useReveal()
  const [active, setActive] = useState(0)

  const screens = [
    {
      name: 'Welcome Screen',
      desc: 'Introduces users to AgriClimate Assist and allows login or registration.',
      content: <WelcomeScreen/>,
    },
    {
      name: 'Home Dashboard',
      desc: 'Displays weather conditions, climate alerts, and quick navigation to all tools.',
      content: <DashboardScreen/>,
    },
    {
      name: 'Irrigation Advice',
      desc: 'Irrigation recommendations and water-saving guidance based on live conditions.',
      content: <IrrigationScreen/>,
    },
    {
      name: 'Crop Suggestions',
      desc: 'Suitable crop recommendations for specific seasons and climate conditions.',
      content: <CropScreen/>,
    },
    {
      name: 'Climate Alerts',
      desc: 'Real-time warnings about droughts, heatwaves, and environmental threats.',
      content: <AlertsScreen/>,
    },
    {
      name: 'Farm Tracker',
      desc: 'Monitor water usage, crop health, and estimated farming improvements.',
      content: <TrackerScreen/>,
    },
  ]

  return (
    <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease', marginBottom: 56 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>
          — Interactive Prototype
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'end' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, color: 'var(--cream)' }}>
            See it in<br/>
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>action.</em>
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--cream-dim)', margin: 0 }}>
            The low-fidelity prototype demonstrates how farmers interact with AgriClimate Assist. Each screen is designed for simplicity, accessibility, and practical farming support.
          </p>
        </div>
      </div>

      <div style={{ opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.25s' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'start' }}>
          {/* Screen tabs */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {screens.map((s, i) => (
                <button key={i} onClick={() => setActive(i)} style={{
                  background: active === i ? 'rgba(212,168,60,0.1)' : 'transparent',
                  border: active === i ? '1px solid rgba(212,168,60,0.3)' : '1px solid transparent',
                  borderRadius: 4, padding: '16px 20px', cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.2s ease',
                  display: 'flex', alignItems: 'center', gap: 16,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: active === i ? 'var(--gold)' : 'rgba(212,168,60,0.3)' }}/>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: active === i ? 'var(--gold)' : 'var(--cream)', marginBottom: 4 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--cream-dim)', lineHeight: 1.5 }}>{s.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Milestones */}
            <div style={{ marginTop: 32, padding: '24px', background: 'var(--bg-2)', border: '1px solid rgba(92,158,106,0.2)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--green)', marginBottom: 16 }}>Development Milestones</div>
              {[
                'Identified farming challenges',
                'Researched climate-smart solutions',
                'Designed platform structure',
                'Created low-fidelity wireframes',
                'Developed clickable prototype',
                'Tested navigation & UX',
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(92,158,106,0.2)', border: '1px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'var(--green)', fontSize: 10 }}><IconCheck/></span>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--cream-dim)' }}>{m}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: 300, position: 'relative',
              filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7))',
            }}>
              {/* Phone frame */}
              <div style={{
                background: '#0a0f09',
                border: '8px solid #1e3018',
                borderRadius: 44,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 0 0 1px rgba(212,168,60,0.2), inset 0 0 0 1px rgba(255,255,255,0.05)',
              }}>
                {/* Notch */}
                <div style={{ background: '#1e3018', height: 32, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ width: 80, height: 20, background: '#0a0f09', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#2a4428' }}/>
                    <div style={{ width: 40, height: 6, borderRadius: 3, background: '#2a4428' }}/>
                  </div>
                </div>
                {/* Screen content */}
                <div style={{ height: 520, overflow: 'hidden', transition: 'all 0.3s ease', background: '#0d1a0b' }}>
                  {screens[active].content}
                </div>
                {/* Home bar */}
                <div style={{ background: '#1e3018', height: 28, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ width: 80, height: 4, borderRadius: 2, background: '#3a5a38' }}/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Phone screen components
function WelcomeScreen() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'linear-gradient(160deg, #0d1a0b 0%, #1a3018 100%)' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #5c9e6a, #d4a83c)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <svg width="32" height="32" viewBox="0 0 20 20" fill="none"><path d="M10 2C10 2 4 8 4 13a6 6 0 0012 0C16 8 10 2 10 2z" fill="white"/><path d="M10 8v9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#f0e8d6', textAlign: 'center', marginBottom: 8 }}>AgriClimate Assist</div>
      <div style={{ fontSize: 12, color: '#8aaa80', textAlign: 'center', marginBottom: 40, lineHeight: 1.5 }}>Climate-smart farming for South Africa</div>
      <button style={{ width: '100%', background: '#d4a83c', color: '#0b1509', border: 'none', borderRadius: 6, padding: '12px 0', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginBottom: 12 }}>Sign In</button>
      <button style={{ width: '100%', background: 'transparent', color: '#5c9e6a', border: '1px solid #5c9e6a', borderRadius: 6, padding: '12px 0', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Create Account</button>
    </div>
  )
}
function DashboardScreen() {
  return (
    <div style={{ height: '100%', background: '#0d1a0b', overflowY: 'auto', padding: '16px 14px' }}>
      <div style={{ fontSize: 10, color: '#8aaa80', marginBottom: 4 }}>Good morning, Farmer</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: '#f0e8d6', marginBottom: 16 }}>Limpopo Region</div>
      <div style={{ background: 'linear-gradient(135deg, #1a3018, #243d20)', borderRadius: 12, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 10, color: '#8aaa80', marginBottom: 6 }}>TODAY'S WEATHER</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: '#f0c84e' }}>28°</div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: '#f0e8d6' }}>Partly Cloudy</div>
            <div style={{ fontSize: 11, color: '#8aaa80' }}>Rain 20% • Humidity 64%</div>
          </div>
        </div>
      </div>
      <div style={{ background: 'rgba(192,85,53,0.15)', border: '1px solid rgba(192,85,53,0.4)', borderRadius: 8, padding: '10px 12px', marginBottom: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ fontSize: 14 }}>⚠️</div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#e07854' }}>Drought Alert</div>
          <div style={{ fontSize: 10, color: '#c9bfa8' }}>Below-average rainfall expected next 14 days</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[['Irrigation','Needed','var(--gold)'],['Crops','3 Suitable','var(--green)'],['Water Use','68% Opt.','var(--green)'],['Alerts','2 Active','var(--terra)']].map(([l,v,c], i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '10px 12px' }}>
            <div style={{ fontSize: 10, color: '#8aaa80', marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: c as string }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
function IrrigationScreen() {
  return (
    <div style={{ height: '100%', background: '#0d1a0b', padding: '16px 14px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#f0e8d6', marginBottom: 4 }}>Irrigation Advice</div>
      <div style={{ fontSize: 10, color: '#5c9e6a', marginBottom: 16 }}>Based on live weather & soil data</div>
      <div style={{ background: 'linear-gradient(135deg, rgba(212,168,60,0.15), rgba(212,168,60,0.05))', border: '1px solid rgba(212,168,60,0.3)', borderRadius: 10, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#d4a83c', marginBottom: 8 }}>TODAY'S RECOMMENDATION</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: '#f0c84e', marginBottom: 6 }}>Irrigate Now</div>
        <div style={{ fontSize: 12, color: '#c9bfa8', lineHeight: 1.5 }}>Soil moisture at 38% — below optimal 60%. Apply 25–30mm over 2 hours.</div>
      </div>
      {[['Morning Window','05:30 – 07:00','Best','var(--green)'],['Evening Window','17:30 – 19:00','Good','var(--gold)'],['Midday','Avoid high evaporation','Poor','var(--terra)']].map(([t,s,l,c], i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#f0e8d6' }}>{t}</div>
            <div style={{ fontSize: 10, color: '#8aaa80' }}>{s}</div>
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: c as string, background: `${c}18`, padding: '4px 10px', borderRadius: 12 }}>{l}</div>
        </div>
      ))}
    </div>
  )
}
function CropScreen() {
  return (
    <div style={{ height: '100%', background: '#0d1a0b', padding: '16px 14px', overflowY: 'auto' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#f0e8d6', marginBottom: 4 }}>Crop Suggestions</div>
      <div style={{ fontSize: 10, color: '#5c9e6a', marginBottom: 16 }}>Limpopo • Autumn Season</div>
      {[
        { name: 'Sorghum', match: '96%', note: 'Drought-resistant, ideal for dry conditions', tag: 'Top Pick' },
        { name: 'Sweet Potato', match: '88%', note: 'Good heat tolerance, high yield potential', tag: 'Recommended' },
        { name: 'Cowpea', match: '81%', note: 'Nitrogen-fixing, low water requirements', tag: 'Sustainable' },
      ].map((c, i) => (
        <div key={i} style={{ background: i === 0 ? 'rgba(92,158,106,0.1)' : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 0 ? 'rgba(92,158,106,0.4)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 10, padding: 14, marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#f0e8d6' }}>{c.name}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5c9e6a' }}>{c.match} match</div>
          </div>
          <div style={{ fontSize: 11, color: '#8aaa80', marginBottom: 8 }}>{c.note}</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: i === 0 ? '#5c9e6a' : '#8a6a1c', background: i === 0 ? 'rgba(92,158,106,0.15)' : 'rgba(212,168,60,0.1)', padding: '3px 8px', borderRadius: 10, display: 'inline-block' }}>{c.tag}</div>
        </div>
      ))}
    </div>
  )
}
function AlertsScreen() {
  return (
    <div style={{ height: '100%', background: '#0d1a0b', padding: '16px 14px', overflowY: 'auto' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#f0e8d6', marginBottom: 4 }}>Climate Alerts</div>
      <div style={{ fontSize: 10, color: '#8aaa80', marginBottom: 16 }}>2 active warnings in your region</div>
      {[
        { level: 'HIGH', color: '#c05535', bg: 'rgba(192,85,53,0.12)', icon: '🔴', title: 'Drought Warning', detail: 'Rainfall 60% below average. Restrict irrigation to essentials only.', days: 'Next 14 days' },
        { level: 'MEDIUM', color: '#d4a83c', bg: 'rgba(212,168,60,0.1)', icon: '🟡', title: 'Heatwave Advisory', detail: 'Temperatures may reach 38°C. Shade sensitive crops.', days: 'Wed–Sat' },
        { level: 'LOW', color: '#5c9e6a', bg: 'rgba(92,158,106,0.08)', icon: '🟢', title: 'Wind Advisory', detail: 'Light to moderate winds expected. Monitor young seedlings.', days: 'Tomorrow' },
      ].map((a, i) => (
        <div key={i} style={{ background: a.bg, border: `1px solid ${a.color}40`, borderRadius: 10, padding: 14, marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 14 }}>{a.icon}</span>
            <div>
              <span style={{ fontSize: 11, fontWeight: 700, color: a.color }}>{a.level} ALERT • {a.days}</span>
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f0e8d6', marginBottom: 4 }}>{a.title}</div>
          <div style={{ fontSize: 11, color: '#c9bfa8', lineHeight: 1.5 }}>{a.detail}</div>
        </div>
      ))}
    </div>
  )
}
function TrackerScreen() {
  return (
    <div style={{ height: '100%', background: '#0d1a0b', padding: '16px 14px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#f0e8d6', marginBottom: 4 }}>Farm Tracker</div>
      <div style={{ fontSize: 10, color: '#8aaa80', marginBottom: 16 }}>Season overview • Oct–Apr 2025</div>
      {[
        { label: 'Water Efficiency', value: 72, color: '#5c9e6a', unit: '%' },
        { label: 'Crop Health Score', value: 84, color: '#d4a83c', unit: '%' },
        { label: 'Yield Estimate', value: 67, color: '#82c08e', unit: '%' },
      ].map((m, i) => (
        <div key={i} style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: '#c9bfa8' }}>{m.label}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: m.color }}>{m.value}{m.unit}</span>
          </div>
          <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${m.value}%`, height: '100%', background: m.color, borderRadius: 3 }}/>
          </div>
        </div>
      ))}
      <div style={{ background: 'rgba(92,158,106,0.08)', border: '1px solid rgba(92,158,106,0.2)', borderRadius: 8, padding: '10px 12px', marginTop: 8 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#5c9e6a', marginBottom: 4 }}>INSIGHT</div>
        <div style={{ fontSize: 11, color: '#c9bfa8', lineHeight: 1.5 }}>Water savings up 18% vs. same period last season. Switching to sorghum contributed to improved drought resilience.</div>
      </div>
    </div>
  )
}

// ——————————————————————————————
// JOURNEY SECTION
// ——————————————————————————————
function JourneySection() {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease', marginBottom: 72 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: 20 }}>
          — Our Story
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, color: 'var(--cream)' }}>
          The entrepreneurial<br/>
          <em style={{ color: 'var(--terra)', fontStyle: 'italic' }}>journey.</em>
        </h2>
      </div>

      <div style={{ opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.25s' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
          {/* Challenges */}
          <div style={{ background: 'var(--bg)', border: '1px solid rgba(192,85,53,0.2)', borderRadius: 4, padding: '36px 32px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 8, background: 'rgba(192,85,53,0.1)', border: '1px solid rgba(192,85,53,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="var(--terra)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--cream)', margin: '0 0 16px' }}>Challenges Faced</h3>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)', marginBottom: 16 }}>
              Understanding the complex effects of climate change on agriculture required deep research and empathy for farmers living through these realities every day.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)' }}>
              Designing for users with varying levels of technological experience — and addressing limited internet connectivity in rural areas — demanded purposeful simplicity in every decision.
            </p>
          </div>

          {/* Lessons */}
          <div style={{ background: 'var(--bg)', border: '1px solid rgba(212,168,60,0.2)', borderRadius: 4, padding: '36px 32px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 8, background: 'rgba(212,168,60,0.08)', border: '1px solid rgba(212,168,60,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--cream)', margin: '0 0 16px' }}>Lessons Learned</h3>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)', marginBottom: 16 }}>
              This project highlighted the power of combining sustainability with technology to solve environmental problems — and how digital innovation can genuinely improve lives in farming communities.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)' }}>
              It further emphasized that climate-smart agriculture isn't just about technology — it's about empowering people with the right information at the right time.
            </p>
          </div>

          {/* Reflection */}
          <div style={{ background: 'var(--bg)', border: '1px solid rgba(92,158,106,0.2)', borderRadius: 4, padding: '36px 32px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 8, background: 'rgba(92,158,106,0.08)', border: '1px solid rgba(92,158,106,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10z" stroke="var(--green)" strokeWidth="1.5"/><path d="M12 8v4l3 3" stroke="var(--green)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--cream)', margin: '0 0 16px' }}>Broader Impact</h3>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)', marginBottom: 16 }}>
              AgriClimate Assist addresses not just individual farm losses, but the broader challenge of food security across South African communities vulnerable to climate disruption.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--cream-dim)' }}>
              Supporting local farmers with practical tools creates a ripple effect — protecting livelihoods, stabilising food supply, and building resilience across entire rural economies.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ——————————————————————————————
// FUTURE SECTION
// ——————————————————————————————
function FutureSection() {
  const { ref, visible } = useReveal()
  const goals = [
    { title: 'National Expansion', desc: 'Expanding AgriClimate Assist to cover all farming regions across South Africa.' },
    { title: 'AI-Powered Recommendations', desc: 'Advanced machine learning models providing hyper-local, personalised farming advice.' },
    { title: 'Multi-Language Support', desc: 'Supporting isiZulu, Sesotho, Afrikaans, and other local languages for broader accessibility.' },
    { title: 'Government Partnerships', desc: 'Collaborating with agricultural departments and organisations for wider reach and data.' },
    { title: 'Satellite Weather Integration', desc: 'Live satellite tracking for real-time, high-resolution climate data across the continent.' },
    { title: 'Offline Access', desc: 'Full offline functionality for rural farmers with limited or no internet connectivity.' },
    { title: 'Pan-African Vision', desc: 'Expanding the solution to other African countries affected by climate change and food insecurity.' },
  ]
  return (
    <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease', marginBottom: 72 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--green)', marginBottom: 20 }}>
          — What's Next
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'end' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, color: 'var(--cream)' }}>
            Building the<br/>
            <em style={{ color: 'var(--green)', fontStyle: 'italic' }}>future</em><br/>
            of farming.
          </h2>
          <div>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--cream-dim)', margin: 0 }}>
              AgriClimate Assist aims to become the leading climate-smart farming support platform empowering farmers and promoting sustainable agriculture across Africa — starting with South Africa.
            </p>
          </div>
        </div>
      </div>

      <div style={{ opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.25s' }}>
        {/* Goals grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {goals.map((g, i) => (
            <div key={i} className="feature-card" style={{
              background: 'var(--bg-2)',
              border: '1px solid rgba(92,158,106,0.15)',
              borderRadius: 4, padding: '28px 24px',
              display: 'flex', gap: 20, alignItems: 'flex-start',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: 'rgba(92,158,106,0.12)',
                border: '1px solid rgba(92,158,106,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--green)', fontSize: 13, fontWeight: 700,
                fontFamily: 'var(--font-display)',
              }}>
                {i + 1}
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--cream)', margin: '0 0 8px' }}>{g.title}</h4>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--cream-dim)', margin: 0 }}>{g.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Vision statement */}
        <div style={{ marginTop: 48, background: 'linear-gradient(135deg, rgba(92,158,106,0.08), rgba(212,168,60,0.06))', border: '1px solid rgba(212,168,60,0.2)', borderRadius: 4, padding: '48px 40px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.4, marginBottom: 24 }}>
            "Empowering every South African farmer to adapt, thrive, and feed their community — regardless of what the climate brings."
          </div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            {[1,2,3].map(i => <div key={i} style={{ width: i === 2 ? 32 : 10, height: 3, borderRadius: 2, background: i === 2 ? 'var(--green)' : 'rgba(92,158,106,0.3)' }}/>)}
          </div>
          <div style={{ marginTop: 24, fontSize: 13, color: 'var(--cream-dim)', letterSpacing: '0.05em' }}>AgriClimate Assist — South Africa</div>
        </div>
      </div>
    </div>
  )
}
