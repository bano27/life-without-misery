import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav className="lbm-navbar navbar navbar-expand-lg">
      <div className="container">
        <a className="navbar-brand" href="#">
          Life <span>Beyond</span> Misery
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          style={{ border: '1px solid rgba(255,255,255,0.2)', padding: '6px 10px' }}
        >
          <span style={{ display: 'block', width: 22, height: 2, background: '#fff', marginBottom: 5 }} />
          <span style={{ display: 'block', width: 22, height: 2, background: '#fff', marginBottom: 5 }} />
          <span style={{ display: 'block', width: 22, height: 2, background: '#fff' }} />
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1">
            <li className="nav-item"><button className="nav-link btn btn-link" onClick={() => handleNav('home')}>Home</button></li>
            <li className="nav-item"><button className="nav-link btn btn-link" onClick={() => handleNav('booking')}>Book Session</button></li>
            <li className="nav-item"><button className="nav-link btn btn-link" onClick={() => handleNav('quotes')}>Inspiration</button></li>
            <li className="nav-item"><button className="nav-link btn btn-link" onClick={() => handleNav('books')}>Resources</button></li>
            <li className="nav-item"><button className="nav-link btn btn-link" onClick={() => handleNav('footer')}>Contact</button></li>
            <li className="nav-item ms-2">
              <button className="nav-link nav-cta btn btn-link" onClick={() => handleNav('booking')}>
                Book Now
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
