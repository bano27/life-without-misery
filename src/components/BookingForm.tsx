import { useState } from 'react';
import type { FormEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const SERVICES = [
  'Individual Therapy Session',
  'Depression & Anxiety Counseling',
  'Grief & Loss Support',
  'Life Coaching & Empowerment',
  'Family Conflict Resolution',
  'Stress & Burnout Recovery',
  'Relationship Counseling',
  'Group Support Session',
];

const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

export default function BookingForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', service: '', date: '', time: '', message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Booking failed');
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', service: '', date: '', time: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again or call us directly.');
    }
  };

  return (
    <section id="booking" className="booking-section section-pad">
      <div className="container">
        <div className="row g-5 align-items-start">
          {/* Left: Info */}
          <div className="col-lg-4">
            <div className="section-eyebrow">Book a Session</div>
            <div className="teal-divider" />
            <h2 className="section-title">Take the First<br />Step Today</h2>
            <p className="section-subtitle mb-4">
              Reaching out takes courage. We're here to walk with you through whatever you're facing.
            </p>

            <div className="info-card">
              <h5>🎯 Our Services</h5>
              {SERVICES.slice(0, 5).map((s, i) => (
                <span key={i} className="service-tag">{s}</span>
              ))}
              <span className="service-tag">+ more</span>
            </div>

            <div className="info-card">
              <h5>📋 What to Expect</h5>
              {[
                { icon: '✉️', text: 'Instant email confirmation sent to you' },
                { icon: '📞', text: 'We call to confirm your session within 24hrs' },
                { icon: '🔒', text: 'Fully confidential — your privacy matters' },
                { icon: '💚', text: 'Judgment-free, compassionate environment' },
              ].map((item, i) => (
                <div key={i} className="info-item">
                  <span className="info-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="info-card" style={{ borderColor: 'rgba(244,196,48,0.2)' }}>
              <h5>📍 Reach Us Directly</h5>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <a href="mailto:ruthmureithi80@gmail.com" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                  ruthmureithi80@gmail.com
                </a>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <a href="tel:+254723250104" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                  +254 723 250104
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="col-lg-8">
            <div className="booking-card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 8 }}>
                Schedule Your Consultation
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '0.9rem' }}>
                Fill in your details below — all sessions are completely confidential.
              </p>

              {status === 'success' && (
                <div className="success-banner mb-4">
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>🎉</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>
                    Booking Confirmed!
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--lavender)', fontWeight: 400 }}>
                    Check your email for a confirmation. We'll contact you within 24 hours.
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="error-banner mb-4">⚠️ {errorMsg}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Full Name *</label>
                      <input
                        type="text" className="form-control-lbm"
                        placeholder="Your full name"
                        value={form.name} onChange={set('name')} required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Email Address *</label>
                      <input
                        type="email" className="form-control-lbm"
                        placeholder="your@email.com"
                        value={form.email} onChange={set('email')} required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Phone Number</label>
                      <input
                        type="tel" className="form-control-lbm"
                        placeholder="+254 7XX XXX XXX"
                        value={form.phone} onChange={set('phone')}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Service Type *</label>
                      <select
                        className="form-control-lbm"
                        value={form.service} onChange={set('service')} required
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((s, i) => (
                          <option key={i} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Preferred Date *</label>
                      <input
                        type="date" className="form-control-lbm"
                        min={today}
                        value={form.date} onChange={set('date')} required
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Preferred Time *</label>
                      <select
                        className="form-control-lbm"
                        value={form.time} onChange={set('time')} required
                      >
                        <option value="">Select a time slot...</option>
                        {TIME_SLOTS.map((t, i) => (
                          <option key={i} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group-lbm">
                      <label className="form-label-lbm">Brief Message (Optional)</label>
                      <textarea
                        className="form-control-lbm"
                        placeholder="Share a little about what you're going through, or any questions you have..."
                        rows={4}
                        value={form.message} onChange={set('message')}
                        style={{ resize: 'vertical' }}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>
                      🔒 Your information is kept strictly confidential. By submitting, you agree to be contacted regarding your appointment.
                    </p>
                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <>
                          <span className="spinner-border spinner-border-sm" role="status" />
                          Sending Booking...
                        </>
                      ) : (
                        <>📅 Confirm My Appointment</>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
