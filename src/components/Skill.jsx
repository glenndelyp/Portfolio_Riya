import { config } from '../config'

const Skill = () => {
  return (
    <section id="skills" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <p className="section-label">What I know</p>
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="divider" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2px',
          background: 'var(--border)',
        }}>
          {config.skills.map(cat => (
            <div key={cat.title} style={{
              background: 'var(--bg)',
              padding: '40px 36px',
            }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem', fontWeight: 300,
                fontStyle: 'italic', color: 'var(--accent-dark)',
                marginBottom: '28px',
              }}>{cat.title}</p>

              <ul style={{ listStyle: 'none' }}>
                {cat.items.map(skill => (
                  <li key={skill} style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 0', borderBottom: '1px solid var(--border)',
                    fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                    color: 'var(--text-mid)', fontWeight: 300,
                  }}>
                    <span style={{
                      width: '4px', height: '4px', borderRadius: '50%',
                      background: 'var(--accent)', flexShrink: 0,
                    }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Skill