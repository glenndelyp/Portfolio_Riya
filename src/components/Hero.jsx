import { config } from '../config'
import myPhoto from '../assets/riya.png'
import BlurText from './reactbits/BlurText'
import Magnet from './reactbits/Magnet'
import SpotlightCard from './reactbits/SpotlightCard'
import ScrollFloat from './reactbits/ScrollFloat'
import TextType from './reactbits/TextType'

const Hero = () => {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Subtle radial blobs — original beige theme */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,168,130,0.12) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-8%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,168,130,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '48px',
        width: '100%',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* ── LEFT: Text ── */}
        <div style={{ maxWidth: '560px', flex: '1', animation: 'fadeUp 0.9s ease forwards' }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px', fontWeight: 500,
            letterSpacing: '0.25em', textTransform: 'uppercase',
            color: 'var(--accent-dark)', marginBottom: '28px',
          }}>
            Welcome to my portfolio
          </p>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.2rem, 6vw, 6.5rem)',
            fontWeight: 300, lineHeight: 1.05,
            color: 'var(--text-dark)', marginBottom: '4px',
            margin: 0,
          }}>
            Hello, I'm
          </h1>

          {/* ── FIX B: BlurText uses className, not style — inject via <style> tag ── */}
          <style>{`
            .hero-name-blur p {
              font-family: var(--font-display) !important;
              font-size: clamp(3.2rem, 6vw, 6.5rem) !important;
              font-weight: 400 !important;
              font-style: italic !important;
              line-height: 1.05 !important;
              color: var(--accent-dark) !important;
              margin: 0 0 8px 0 !important;
            }
          `}</style>
          <div className="hero-name-blur">
            <BlurText
              text={config.name}
              delay={80}
              animateBy="characters"
              direction="top"
            />
          </div>

          {/* TextType from React Bits */}
          <style>{`
            .hero-role-type {
              font-family: var(--font-body) !important;
              font-size: 13px !important;
              font-weight: 500 !important;
              letter-spacing: 0.15em !important;
              text-transform: uppercase !important;
              color: var(--text-mid) !important;
              margin-bottom: 24px !important;
            }
            .hero-role-type .text-type__cursor {
              color: var(--accent-dark) !important;
              font-weight: 300 !important;
            }
          `}</style>
          <TextType
            text={['UI/UX Designer', 'Frontend Developer']}
            className="hero-role-type"
            typingSpeed={60}
            deletingSpeed={40}
            initialDelay={1200}
            pauseDuration={2000}
            loop={true}
            showCursor={true}
            cursorCharacter="|"
            cursorBlinkDuration={0.6}
          />

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem', fontWeight: 300,
            color: 'var(--text-mid)', lineHeight: 1.8,
            maxWidth: '480px', marginBottom: '48px',
          }}>
            {config.tagline}
          </p>

          {/* ── Zone C: Magnet buttons — unchanged, working fine ── */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Magnet padding={40} disabled={false}>
              <a href={config.about.resumeUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-block', padding: '14px 36px',
                background: 'var(--text-dark)', color: 'var(--bg)',
                fontFamily: 'var(--font-body)', fontSize: '13px',
                fontWeight: 400, letterSpacing: '0.08em',
                textDecoration: 'none', transition: 'background 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-dark)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--text-dark)' }}
              >
                View Resume
              </a>
            </Magnet>

            <Magnet padding={40} disabled={false}>
              <a href="#contact" style={{
                display: 'inline-block', padding: '14px 36px',
                background: 'transparent', color: 'var(--text-dark)',
                fontFamily: 'var(--font-body)', fontSize: '13px',
                fontWeight: 400, letterSpacing: '0.08em',
                textDecoration: 'none', border: '1px solid var(--border-dark)',
                transition: 'border-color 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--text-dark)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-dark)' }}
              >
                Get in Touch
              </a>
            </Magnet>
          </div>
        </div>

        {/* ── RIGHT: Photo ── */}
        <div style={{ flex: '0 0 auto', animation: 'fadeUp 0.9s 0.2s ease both' }}>
          <div style={{
            position: 'relative',
            width: 'clamp(260px, 28vw, 400px)',
            aspectRatio: '3 / 4',
          }}>
            <div style={{
              position: 'absolute', top: '16px', left: '16px',
              width: '100%', height: '100%',
              border: '2px solid var(--accent)',
              opacity: 0.5, zIndex: 0,
            }} />

            {/* ── Zone D: SpotlightCard — override its dark default CSS ── */}
            <style>{`
              .hero-spotlight.card-spotlight {
                background: transparent !important;
                border: none !important;
                border-radius: 0 !important;
                padding: 0 !important;
              }
            `}</style>
            <SpotlightCard
              spotlightColor="rgba(196,168,130,0.3)"
              className="hero-spotlight"
            >
              <img
                src={myPhoto}
                alt={config.name}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'center top',
                  display: 'block', filter: 'grayscale(15%)',
                }}
              />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: '30%',
                background: 'linear-gradient(to top, rgba(196,168,130,0.15), transparent)',
                zIndex: 2, pointerEvents: 'none',
              }} />
            </SpotlightCard>

            <div style={{
              position: 'absolute', bottom: '24px', right: '-20px',
              background: 'var(--bg)', padding: '12px 20px',
              border: '1px solid var(--border-dark)',
              zIndex: 3,
            }}>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '11px',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'var(--accent-dark)', margin: 0,
              }}>
                {config.about.role}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* ── FIX E: ScrollFloat — override its giant default font-size ── */}
      <style>{`
        .scroll-indicator-float .scroll-float-text {
          font-size: 11px !important;
          font-weight: 500 !important;
          letter-spacing: 0.15em !important;
          text-transform: uppercase !important;
          font-family: var(--font-body) !important;
          color: var(--text-light) !important;
          line-height: 1 !important;
        }
        .scroll-indicator-float .scroll-float {
          overflow: visible !important;
        }
      `}</style>
      <div style={{
        position: 'absolute', bottom: '40px', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '8px',
        animation: 'fadeUp 1.2s 0.5s ease both',
        zIndex: 1,
      }}>
        <div className="scroll-indicator-float">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom"
            stagger={0.03}
          >
            Scroll
          </ScrollFloat>
        </div>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          animation: 'scrollLine 1.8s ease infinite',
        }} />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0%   { transform: scaleY(0); transform-origin: top; }
          50%  { transform: scaleY(1); transform-origin: top; }
          51%  { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @media (max-width: 768px) {
          #hero .container {
            flex-direction: column-reverse !important;
            text-align: center;
            padding-top: 100px;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero