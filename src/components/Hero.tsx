import ParticleCanvas from './ParticleCanvas';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <ParticleCanvas />

      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,201,167,0.07) 0%, transparent 70%)',
        top: '10%', right: '-10%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(244,196,48,0.05) 0%, transparent 70%)',
        bottom: '10%', left: '-5%', pointerEvents: 'none'
      }} />

      <div className="container hero-content">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hero-eyebrow">
              Professional Consultation · Kenya
            </div>
            <h1 className="hero-title">
              Your Path to<br />
              <span className="accent">Healing</span> &amp;<br />
              <span className="gold">Inner Peace</span>
            </h1>
            <p className="hero-subtitle">
              Life Beyond Misery offers compassionate, professional consultation services
              to help you overcome depression, anxiety, and life's deepest challenges —
              and emerge stronger on the other side.
            </p>
            <div className="hero-actions">
              <button className="btn-primary-lbm" onClick={() => scrollTo('booking')}>
                Book a Free Consultation →
              </button>
              <button className="btn-outline-lbm" onClick={() => scrollTo('books')}>
                Explore Resources
              </button>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mt-lg-0 d-flex justify-content-center">
            <div className="float-anim" style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
              {/* Central card */}
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,201,167,0.2)',
                borderRadius: 24,
                padding: '36px 32px',
                backdropFilter: 'blur(20px)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '4.5rem', marginBottom: 16 }}>🌅</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 10 }}>
                  Every day is a new beginning
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 20 }}>
                  "The sun rises every morning, regardless of the storms the night before.
                  So can you."
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                  {['💪', '🌿', '✨', '🕊️'].map((e, i) => (
                    <span key={i} style={{
                      width: 38, height: 38, borderRadius: '50%',
                      background: 'rgba(0,201,167,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.2rem'
                    }}>{e}</span>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div className="float-anim-2" style={{
                position: 'absolute', top: -20, right: -20,
                background: 'rgba(244,196,48,0.15)',
                border: '1px solid rgba(244,196,48,0.3)',
                borderRadius: 12, padding: '10px 16px',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{ fontSize: '1.3rem' }}>🏆</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gold)', fontWeight: 700 }}>500+</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Lives Changed</div>
              </div>

              <div className="float-anim" style={{
                position: 'absolute', bottom: -16, left: -20,
                background: 'rgba(0,201,167,0.1)',
                border: '1px solid rgba(0,201,167,0.2)',
                borderRadius: 12, padding: '10px 16px',
                backdropFilter: 'blur(10px)',
                animationDelay: '3s'
              }}>
                <div style={{ fontSize: '1.3rem' }}>❤️</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--teal)', fontWeight: 700 }}>Compassionate</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Care</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          <div className="row text-center g-3">
            {[
              { number: '500+', label: 'Clients Helped' },
              { number: '8+', label: 'Years Experience' },
              { number: '95%', label: 'Success Rate' },
              { number: '4', label: 'Service Types' },
            ].map((s, i) => (
              <div key={i} className="col-6 col-md-3 stat-item">
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
