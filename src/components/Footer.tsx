export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="row g-5">
          {/* Brand / About */}
          <div className="col-lg-4">
            <div className="footer-brand">
              Life <span>Beyond</span> Misery
            </div>
            <p className="footer-tagline">
              A safe, compassionate space for healing. We believe that every person, no matter how
              deep the pain, carries within them the seed of resilience and hope.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              Based in Nairobi, Kenya, we serve clients across the country with professional,
              empathetic consultation services. Your journey beyond misery starts here.
            </p>

            <div style={{ marginTop: 24, display: 'flex', gap: 10 }}>
              {['💚', '🌟', '🕊️'].map((e, i) => (
                <span key={i} style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem', cursor: 'default',
                }}>{e}</span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <div className="footer-heading">Navigate</div>
            <ul className="footer-links">
              <li><button onClick={() => scrollTo('home')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => (e.currentTarget.style.color = 'white')} onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}>Home</button></li>
              <li><button onClick={() => scrollTo('booking')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => (e.currentTarget.style.color = 'white')} onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}>Book a Session</button></li>
              <li><button onClick={() => scrollTo('quotes')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => (e.currentTarget.style.color = 'white')} onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}>Inspiration</button></li>
              <li><button onClick={() => scrollTo('books')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => (e.currentTarget.style.color = 'white')} onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}>Resources</button></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-6 col-lg-2">
            <div className="footer-heading">Services</div>
            <ul className="footer-links">
              {[
                'Individual Therapy',
                'Depression Counseling',
                'Grief Support',
                'Life Coaching',
                'Family Counseling',
                'Group Sessions',
              ].map((s, i) => (
                <li key={i}>
                  <button onClick={() => scrollTo('booking')}
                    style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.87rem', cursor: 'pointer', textAlign: 'left', lineHeight: 2 }}
                    onMouseOver={e => (e.currentTarget.style.color = 'white')} onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >{s}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4">
            <div className="footer-heading">Contact Us</div>
            <a href="mailto:ruthmureithi80@gmail.com" className="footer-contact-item">
              <span className="icon">📧</span>
              <div>
                <div style={{ color: 'white', fontSize: '0.88rem', fontWeight: 500 }}>Email</div>
                <div style={{ fontSize: '0.82rem' }}>ruthmureithi80@gmail.com</div>
              </div>
            </a>
            <a href="tel:+254723250104" className="footer-contact-item">
              <span className="icon">📞</span>
              <div>
                <div style={{ color: 'white', fontSize: '0.88rem', fontWeight: 500 }}>Phone / WhatsApp</div>
                <div style={{ fontSize: '0.82rem' }}>+254 723 250104</div>
              </div>
            </a>
            <div className="footer-contact-item" style={{ cursor: 'default' }}>
              <span className="icon">📍</span>
              <div>
                <div style={{ color: 'white', fontSize: '0.88rem', fontWeight: 500 }}>Location</div>
                <div style={{ fontSize: '0.82rem' }}>Nairobi, Kenya</div>
              </div>
            </div>
            <div className="footer-contact-item" style={{ cursor: 'default' }}>
              <span className="icon">🕐</span>
              <div>
                <div style={{ color: 'white', fontSize: '0.88rem', fontWeight: 500 }}>Office Hours</div>
                <div style={{ fontSize: '0.82rem' }}>Monday – Saturday, 8:00 AM – 6:00 PM</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => scrollTo('booking')}
              style={{
                marginTop: 8,
                background: 'linear-gradient(135deg, var(--teal), #00a88a)',
                color: 'var(--navy)',
                border: 'none',
                padding: '12px 24px',
                borderRadius: 10,
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              📅 Book a Session Now
            </button>
          </div>
        </div>

        {/* Crisis line notice */}
        <div style={{
          marginTop: 48,
          padding: '20px 28px',
          background: 'rgba(239, 68, 68, 0.07)',
          border: '1px solid rgba(239, 68, 68, 0.15)',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '1.5rem' }}>🆘</span>
          <div>
            <span style={{ color: '#FCA5A5', fontWeight: 700, fontSize: '0.9rem' }}>In Crisis? </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              If you or someone you know is in immediate danger, call Kenya's emergency line{' '}
              <a href="tel:999" style={{ color: '#FCA5A5', fontWeight: 600 }}>999</a>{' '}
              or the Befrienders Kenya line:{' '}
              <a href="tel:+254722178177" style={{ color: '#FCA5A5', fontWeight: 600 }}>+254 722 178 177</a>.
              You are not alone.
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="footer-copy">
                © {year} Life Beyond Misery. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end mt-2 mt-md-0">
              <p className="footer-copy">
                Made with 💚 in Nairobi, Kenya · Serving clients with compassion since 2016
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
