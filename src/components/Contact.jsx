import { useState } from 'react'
import { config } from '../config'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const { contact, about, name, socials } = config

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return
    setError(false)
    try {
      const response = await fetch('https://formspree.io/f/meeddnln', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (response.ok) {
        setSent(true)
        setForm({ name: '', email: '', message: '' })
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    }
  }

  const inputStyle = {
    width: '100%', padding: '14px 0',
    background: 'transparent', border: 'none',
    borderBottom: '1px solid var(--border-dark)',
    fontFamily: 'var(--font-body)', fontSize: '0.9rem',
    fontWeight: 300, color: 'var(--text-dark)',
    outline: 'none', transition: 'border-color 0.2s',
  }

  const socialLinks = [
    {
      href: socials.linkedin,
      label: 'LinkedIn',
      hoverColor: '#0A66C2',
      path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    },
    {
      href: socials.github,
      label: 'GitHub',
      hoverColor: '#24292e',
      path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
    },
    {
      href: socials.instagram,
      label: 'Instagram',
      hoverColor: '#E1306C',
      path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
    },
  ]

  return (
    <section id="contact" style={{ background: 'var(--bg-white)' }}>
      <div className="container">

        {/* Section header */}
        <div style={{ marginBottom: '72px' }}>
          <p className="section-label">Let's Talk</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Get in <em>Touch</em>
            </h2>

          </div>
          <div className="divider" />
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '80px', alignItems: 'start',
        }}>
          {/* Left */}
          <div>
            <p style={{
              fontSize: '0.95rem', color: 'var(--text-mid)',
              lineHeight: 1.9, marginBottom: '48px',
            }}>
              {contact.message}
            </p>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '48px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                <span style={{
                  fontSize: '11px', fontWeight: 500,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: 'var(--text-light)', minWidth: '90px',
                }}>Email</span>
                <a href={`mailto:${contact.email}`} style={{
                  fontSize: '0.9rem', color: 'var(--text-dark)',
                  textDecoration: 'none', borderBottom: '1px solid transparent',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-dark)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                >
                  {contact.email}
                </a>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                <span style={{
                  fontSize: '11px', fontWeight: 500,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: 'var(--text-light)', minWidth: '90px',
                }}>Location</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>{about.location}</span>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                <span style={{
                  fontSize: '11px', fontWeight: 500,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: 'var(--text-light)', minWidth: '90px',
                }}>Available for</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>{about.availability}</span>
              </div>
            </div>

            {/* Socials */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
              <p style={{
                fontSize: '11px', letterSpacing: '0.15em',
                textTransform: 'uppercase', color: 'var(--text-light)',
                marginBottom: '16px',
              }}>Find me on</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                {socialLinks.map(({ href, label, hoverColor, path }) => href && (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      width: '40px', height: '40px', borderRadius: '50%',
                      border: '1px solid var(--border-dark)',
                      background: 'transparent', textDecoration: 'none',
                      transition: 'all 0.25s ease', flexShrink: 0,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = hoverColor
                      e.currentTarget.style.borderColor = hoverColor
                      e.currentTarget.querySelector('svg').style.fill = '#fff'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.borderColor = 'var(--border-dark)'
                      e.currentTarget.querySelector('svg').style.fill = 'var(--text-mid)'
                    }}
                  >
                    <svg viewBox="0 0 24 24" style={{ width: '17px', height: '17px', fill: 'var(--text-mid)', transition: 'fill 0.25s ease', display: 'block' }}>
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ paddingTop: '4px' }}>
            {sent ? (
              <div style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '16px', textAlign: 'center',
                border: '1px solid var(--border)',
                padding: '56px 32px', minHeight: '380px',
              }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  border: '1px solid var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-dark)', fontSize: '1.4rem',
                }}>✓</div>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '1.6rem',
                  fontWeight: 300, fontStyle: 'italic', color: 'var(--text-dark)',
                }}>Message sent!</p>
                <p style={{
                  fontSize: '0.85rem', color: 'var(--text-light)',
                  lineHeight: 1.8, maxWidth: '260px',
                }}>
                  Thanks for reaching out — I'll get back to you as soon as possible.
                </p>
                <button onClick={() => setSent(false)} style={{
                  marginTop: '8px', padding: '12px 32px',
                  background: 'transparent', color: 'var(--text-dark)',
                  fontFamily: 'var(--font-body)', fontSize: '12px',
                  fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase',
                  border: '1px solid var(--border-dark)', cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--text-dark)'
                  e.currentTarget.style.color = 'var(--bg)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--text-dark)'
                }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                {['name', 'email', 'message'].map(field => (
                  <div key={field}>
                    <label style={{
                      display: 'block', fontSize: '11px', fontWeight: 500,
                      letterSpacing: '0.15em', textTransform: 'uppercase',
                      color: 'var(--text-light)', marginBottom: '10px',
                    }}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                    {field === 'message'
                      ? <textarea name={field} value={form[field]} onChange={handleChange}
                          placeholder="Tell me about your project..." rows={5}
                          style={{ ...inputStyle, resize: 'none' }}
                          onFocus={e => e.target.style.borderColor = 'var(--text-dark)'}
                          onBlur={e => e.target.style.borderColor = 'var(--border-dark)'}
                        />
                      : <input type={field === 'email' ? 'email' : 'text'}
                          name={field} value={form[field]} onChange={handleChange}
                          placeholder={field === 'email' ? 'your@email.com' : 'Your full name'}
                          style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'var(--text-dark)'}
                          onBlur={e => e.target.style.borderColor = 'var(--border-dark)'}
                        />
                    }
                  </div>
                ))}

                {error && (
                  <p style={{ fontSize: '0.85rem', color: '#c0392b', marginTop: '-20px' }}>
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                <button onClick={handleSubmit} style={{
                  padding: '16px 48px', alignSelf: 'flex-start',
                  background: 'var(--text-dark)', color: 'var(--bg)',
                  fontFamily: 'var(--font-body)', fontSize: '12px',
                  fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase',
                  border: '1px solid var(--text-dark)', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--text-dark)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--text-dark)'
                  e.currentTarget.style.color = 'var(--bg)'
                }}
                >
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '32px 40px', borderTop: '1px solid var(--border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        maxWidth: '1100px', margin: '100px auto 0',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontSize: '1.1rem',
          fontStyle: 'italic', color: 'var(--text-light)',
        }}>{name}</p>
        <p style={{ fontSize: '11px', color: 'var(--text-light)', letterSpacing: '0.08em' }}>
          © {new Date().getFullYear()} — All rights reserved
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .container > div:last-of-type {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Contact