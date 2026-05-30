import { config } from '../config'
import { useState } from 'react'

const Certifications = () => {
  const [activeImage, setActiveImage] = useState(null)

  return (
    <section id="certifications" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <p className="section-label">Credentials</p>
        <h2 className="section-title">Certifications</h2>
        <div className="divider" />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {config.certifications.map((cert, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr auto',
              gap: '32px', alignItems: 'start',
              padding: '32px 0',
              borderBottom: '1px solid var(--border)',
            }}>
              {/* Year */}
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem', fontWeight: 300,
                fontStyle: 'italic', color: 'var(--text-light)',
                paddingTop: '2px',
              }}>{cert.year}</p>

              {/* Content */}
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem', fontWeight: 400,
                  color: 'var(--text-dark)', marginBottom: '4px',
                }}>{cert.name}</h3>
                <p style={{
                  fontSize: '13px', color: 'var(--accent-dark)',
                  fontWeight: 400, letterSpacing: '0.04em', marginBottom: '8px',
                }}>{cert.issuer}</p>
                <p style={{
                  fontSize: '0.87rem', color: 'var(--text-light)', lineHeight: 1.7,
                }}>{cert.description}</p>
              </div>

              {/* Badge Button */}
              {cert.image && (
                <button
                  onClick={() => setActiveImage(cert)}
                  title="View Certificate"
                  style={{
                    width: '40px', height: '40px',
                    border: '1px solid var(--border-dark)',
                    borderRadius: '50%', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, marginTop: '2px',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--accent-dark, #222)'
                    e.currentTarget.style.borderColor = 'var(--accent-dark, #222)'
                    e.currentTarget.querySelector('span').style.color = '#fff'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'var(--border-dark)'
                    e.currentTarget.querySelector('span').style.color = 'inherit'
                  }}
                >
                  <span style={{ fontSize: '16px', transition: 'color 0.2s' }}>✓</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '24px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: 'var(--bg, #fff)',
              borderRadius: '12px',
              overflow: 'hidden',
              maxWidth: '760px',
              width: '100%',
              boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
            }}
          >
            {/* Modal Header */}
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 24px',
              borderBottom: '1px solid var(--border)',
            }}>
              <div>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.1rem', fontWeight: 400,
                  color: 'var(--text-dark)',
                }}>{activeImage.name}</p>
                <p style={{
                  fontSize: '12px', color: 'var(--text-light)',
                  marginTop: '2px',
                }}>{activeImage.issuer} · {activeImage.year}</p>
              </div>
              <button
                onClick={() => setActiveImage(null)}
                style={{
                  width: '32px', height: '32px',
                  border: '1px solid var(--border)',
                  borderRadius: '50%', background: 'transparent',
                  cursor: 'pointer', fontSize: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-light)',
                  lineHeight: 1,
                }}
              >×</button>
            </div>

            {/* Certificate Image */}
            <div style={{ padding: '24px' }}>
              <img
                src={activeImage.image}
                alt={`${activeImage.name} certificate`}
                style={{
                  width: '100%', borderRadius: '8px',
                  display: 'block',
                  border: '1px solid var(--border)',
                }}
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          #certifications .container > div > div {
            grid-template-columns: 1fr !important;
          }
          #certifications .container > div > div > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Certifications