import { config } from '../config'

const Projects = () => {
  return (
    <section id="projects" style={{ background: 'var(--bg-white)' }}>
      <div className="container">
        <p className="section-label">My Work</p>
        <h2 className="section-title">Featured Projects</h2>
        <div className="divider" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2px',
          background: 'var(--border)',
        }}>
          {config.projects.map((project, i) => (
            <div key={i} style={{
              background: 'var(--bg-white)',
              padding: '40px', position: 'relative',
              transition: 'background 0.3s ease', cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-white)'}
            >
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '3.5rem', fontWeight: 300,
                color: 'var(--border-dark)', lineHeight: 1, marginBottom: '20px',
              }}>{String(i + 1).padStart(2, '0')}</p>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem', fontWeight: 400,
                color: 'var(--text-dark)', marginBottom: '12px',
              }}>{project.title}</h3>

              <p style={{
                fontSize: '0.88rem', color: 'var(--text-light)',
                lineHeight: 1.8, marginBottom: '24px',
              }}>{project.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '4px 12px',
                    border: '1px solid var(--border-dark)',
                    fontSize: '11px', letterSpacing: '0.08em',
                    color: 'var(--text-mid)', fontFamily: 'var(--font-body)',
                  }}>{tag}</span>
                ))}
              </div>

              <a href={project.link} style={{
                fontFamily: 'var(--font-body)', fontSize: '12px',
                fontWeight: 500, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'var(--accent-dark)',
                textDecoration: 'none', display: 'flex',
                alignItems: 'center', gap: '8px',
              }}>
                View Project <span style={{ fontSize: '16px' }}>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Projects