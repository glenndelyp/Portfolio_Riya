import { config } from '../config'
import { useState, useEffect, useRef } from 'react'

/* ── Intersection Observer hook ── */
function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { threshold: 0.15, ...options })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

/* ── Count-up hook ── */
function useCountUp(target, inView, duration = 1800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) { setValue(0); return }
    const isFloat = String(target).includes('.')
    const numeric = parseFloat(target)
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(isFloat ? (eased * numeric).toFixed(1) : Math.floor(eased * numeric))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])
  return value
}

/* ── Single animated stat ── */
function AnimatedStat({ stat, inView }) {
  const raw = stat.number.replace(/[^0-9.]/g, '')
  const suffix = stat.number.replace(/[0-9.]/g, '')
  const count = useCountUp(raw, inView)
  return (
    <>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '2.2rem', fontWeight: 300,
        color: 'var(--text-dark)', lineHeight: 1, marginBottom: '6px',
      }}>{count}{suffix}</p>
      <p style={{ fontSize: '12px', color: 'var(--text-light)', letterSpacing: '0.05em' }}>{stat.label}</p>
    </>
  )
}

/* ── Magnetic icon wrapper ── */
function MagneticIcon({ children, href, title, onMouseEnter, onMouseLeave }) {
  const ref = useRef(null)
  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.35
    const dy = (e.clientY - cy) * 0.35
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }
  const handleLeave = (e) => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
    onMouseLeave && onMouseLeave(e)
  }
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      style={{ ...socialIconStyle, transition: 'transform 0.2s ease, background 0.25s ease, border-color 0.25s ease' }}
      onMouseMove={handleMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleLeave}
    >
      {children}
    </a>
  )
}

const About = () => {
  const { about, name, photos, socials } = config
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [animating, setAnimating] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const [sectionRef, sectionInView] = useInView()
  const [textRef, textInView] = useInView()
  const [statsRef, statsInView] = useInView()

  const handleClick = () => {
    if (animating) return
    setAnimating(true)
    setFlipped(true)
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % photos.length)
      setFlipped(false)
      setAnimating(false)
    }, 350)
  }

  const handleTiltMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 18
    setTilt({ x, y })
  }
  const handleTiltLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <section id="about" style={{ background: 'var(--bg-white)', overflow: 'hidden' }}>
      <div className="container">
        <div
          ref={sectionRef}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          {/* ── Left: Tilt + Flip Card ── */}
          <div
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
              opacity: sectionInView ? 1 : 0,
              transform: sectionInView ? 'translateX(0)' : 'translateX(-60px)',
              transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div
              ref={cardRef}
              onClick={handleClick}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
              style={{ width: '100%', aspectRatio: '4/5', perspective: '1200px', cursor: 'pointer' }}
            >
              <div style={{
                position: 'relative', width: '100%', height: '100%',
                transformStyle: 'preserve-3d',
                transition: flipped ? 'transform 0.7s cubic-bezier(0.4,0.2,0.2,1)' : 'transform 0.4s ease',
                transform: flipped
                  ? 'rotateY(90deg)'
                  : `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                boxShadow: `${-tilt.x * 1.5}px ${tilt.y * 1.5}px 40px rgba(0,0,0,0.18)`,
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  border: '1px solid var(--border)',
                  overflow: 'hidden',
                }}>
                  <img
                    src={photos[current]}
                    alt={name}
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'cover', objectPosition: 'center top',
                      display: 'block',
                      transition: 'transform 0.4s ease',
                      transform: `scale(1.04) translate(${tilt.x * 0.3}px, ${-tilt.y * 0.3}px)`,
                    }}
                  />
                  {/* Glare */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `radial-gradient(circle at ${50 + tilt.x * 2}% ${50 - tilt.y * 2}%, rgba(255,255,255,0.13) 0%, transparent 65%)`,
                    pointerEvents: 'none',
                    transition: 'background 0.15s ease',
                  }} />
                  <div style={{
                    position: 'absolute', bottom: '12px', right: '12px',
                    background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)',
                    borderRadius: '20px', padding: '4px 10px',
                    fontSize: '11px', color: '#fff', letterSpacing: '0.04em',
                    pointerEvents: 'none',
                  }}>click to flip</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              {photos.map((_, i) => (
                <div key={i} style={{
                  width: i === current ? '20px' : '8px', height: '8px',
                  borderRadius: '4px',
                  background: i === current ? 'var(--text-dark)' : 'var(--border-dark)',
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </div>
          </div>

          {/* ── Right: Text ── */}
          <div
            ref={textRef}
            style={{
              opacity: textInView ? 1 : 0,
              transform: textInView ? 'translateX(0)' : 'translateX(60px)',
              transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s',
            }}
          >
            <p className="section-label" style={{
              opacity: textInView ? 1 : 0,
              transform: textInView ? 'translateY(0)' : 'translateY(12px)',
              transition: 'all 0.6s ease 0.2s',
            }}>About Me</p>

            {/* Split-word heading */}
            <h2 className="section-title">
              {'A little bit'.split(' ').map((word, i) => (
                <span key={i} style={{
                  display: 'inline-block', marginRight: '0.3em',
                  opacity: textInView ? 1 : 0,
                  transform: textInView ? 'translateY(0)' : 'translateY(40px)',
                  transition: `opacity 0.7s ease ${0.3 + i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.08}s`,
                }}>{word}</span>
              ))}
              <br />
              <em>
                {'about myself'.split(' ').map((word, i) => (
                  <span key={i} style={{
                    display: 'inline-block', marginRight: '0.3em',
                    opacity: textInView ? 1 : 0,
                    transform: textInView ? 'translateY(0)' : 'translateY(40px)',
                    transition: `opacity 0.7s ease ${0.45 + i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.45 + i * 0.08}s`,
                  }}>{word}</span>
                ))}
              </em>
            </h2>

            {/* Animated divider line */}
            <div style={{ position: 'relative', margin: '24px 0', height: '1px', background: 'var(--border)' }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, height: '100%',
                width: textInView ? '100%' : '0%',
                background: 'var(--text-dark)',
                transition: 'width 1s cubic-bezier(0.16,1,0.3,1) 0.5s',
              }} />
            </div>

            <p style={{
              color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '20px',
              opacity: textInView ? 1 : 0, transform: textInView ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.7s ease 0.55s',
            }}>{about.bio}</p>

            <p style={{
              color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '32px',
              opacity: textInView ? 1 : 0, transform: textInView ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.7s ease 0.65s',
            }}>{about.bio2}</p>

            {/* ── Socials ── */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px',
              opacity: textInView ? 1 : 0, transform: textInView ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.7s ease 0.75s',
            }}>
              <span style={{
                fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'var(--text-light)', marginRight: '4px',
              }}></span>

              {socials.linkedin && (
                <MagneticIcon href={socials.linkedin} title="LinkedIn"
                  onMouseEnter={e => { e.currentTarget.style.background = '#0A66C2'; e.currentTarget.style.borderColor = '#0A66C2'; e.currentTarget.querySelector('svg').style.fill = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.querySelector('svg').style.fill = 'var(--text-mid)' }}
                >
                  <svg viewBox="0 0 24 24" style={svgStyle}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </MagneticIcon>
              )}

              {socials.github && (
                <MagneticIcon href={socials.github} title="GitHub"
                  onMouseEnter={e => { e.currentTarget.style.background = '#24292e'; e.currentTarget.style.borderColor = '#24292e'; e.currentTarget.querySelector('svg').style.fill = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.querySelector('svg').style.fill = 'var(--text-mid)' }}
                >
                  <svg viewBox="0 0 24 24" style={svgStyle}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                </MagneticIcon>
              )}

              {socials.instagram && (
                <MagneticIcon href={socials.instagram} title="Instagram"
                  onMouseEnter={e => { e.currentTarget.style.background = '#E1306C'; e.currentTarget.style.borderColor = '#E1306C'; e.currentTarget.querySelector('svg').style.fill = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.querySelector('svg').style.fill = 'var(--text-mid)' }}
                >
                  <svg viewBox="0 0 24 24" style={svgStyle}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </MagneticIcon>
              )}
            </div>

            {/* ── Stats with count-up ── */}
            <div
              ref={statsRef}
              style={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '24px', paddingTop: '32px', borderTop: '1px solid var(--border)',
              }}
            >
              {about.stats.map((stat, i) => (
                <div key={stat.label} style={{
                  opacity: statsInView ? 1 : 0,
                  transform: statsInView ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
                }}>
                  <AnimatedStat stat={stat} inView={statsInView} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}

const socialIconStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  border: '1px solid var(--border-dark)',
  borderRadius: '50%',
  background: 'transparent',
  textDecoration: 'none',
  flexShrink: 0,
}

const svgStyle = {
  width: '18px',
  height: '18px',
  fill: 'var(--text-mid)',
  transition: 'fill 0.25s ease',
  display: 'block',
}

export default About