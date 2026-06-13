const quotes = [
  {
    text: "You don't have to see the whole staircase, just take the first step.",
    author: "Martin Luther King Jr.",
  },
  {
    text: "Rock bottom became the solid foundation on which I rebuilt my life.",
    author: "J.K. Rowling",
  },
  {
    text: "The darkest nights produce the brightest stars.",
    author: "John Green",
  },
  {
    text: "You are not your illness. You have an individual story to tell. You have a name, a history, a personality. Staying yourself is part of the battle.",
    author: "Julian Seifter",
  },
  {
    text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson",
  },
  {
    text: "Even the darkest night will end and the sun will rise.",
    author: "Victor Hugo",
  },
  {
    text: "Healing is not linear. It's okay to have good days and bad days — both are part of the journey.",
    author: "Life Beyond Misery",
  },
  {
    text: "The most beautiful people we have known are those who have known defeat, known suffering, known struggle, and have found their way out.",
    author: "Elisabeth Kübler-Ross",
  },
  {
    text: "You are braver than you believe, stronger than you seem, and smarter than you think.",
    author: "A.A. Milne",
  },
];

export default function Quotes() {
  return (
    <section id="quotes" className="quotes-section section-pad">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">Daily Inspiration</div>
          <div className="teal-divider mx-auto" />
          <h2 className="section-title">Words That Heal</h2>
          <p className="section-subtitle mx-auto text-center">
            When words fail, wisdom speaks. Let these quotes be your companions on the path to recovery.
          </p>
        </div>

        {/* Feature quote */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,201,167,0.1), rgba(244,196,48,0.05))',
          border: '1px solid rgba(0,201,167,0.2)',
          borderRadius: 24,
          padding: '48px 52px',
          textAlign: 'center',
          marginBottom: 48,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 20, left: 30,
            fontFamily: 'var(--font-display)', fontSize: '8rem',
            lineHeight: 1, color: 'var(--teal)', opacity: 0.12,
          }}>"</div>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
            fontStyle: 'italic',
            color: 'var(--lavender)',
            lineHeight: 1.6,
            marginBottom: 20,
            position: 'relative',
            zIndex: 1,
          }}>
            Sometimes the bravest and most important thing you can do is just show up.
          </p>
          <div style={{ color: 'var(--gold)', fontWeight: 600, letterSpacing: 1 }}>— Brené Brown</div>
        </div>

        <div className="row g-4">
          {quotes.map((q, i) => (
            <div key={i} className="col-md-6 col-lg-4">
              <div className="quote-card">
                <span className="quote-mark">"</span>
                <p className="quote-text">{q.text}</p>
                <div className="quote-author">— {q.author}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Affirmation band */}
        <div style={{
          marginTop: 60,
          padding: '32px',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--glass-border)',
          borderRadius: 16,
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '1.05rem', color: 'var(--lavender)', marginBottom: 16 }}>
            <strong style={{ color: 'var(--teal)' }}>Daily Affirmation:</strong> I am worthy of healing. I am capable of growth. Today, I choose to take one step forward.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            {['I am enough ✨', 'I will heal 🌱', 'I am not alone 🤝', 'I choose hope 🌅'].map((a, i) => (
              <span key={i} style={{
                color: 'var(--text-muted)', fontSize: '0.9rem',
                padding: '6px 14px',
                background: 'var(--glass)',
                borderRadius: 100,
                border: '1px solid var(--glass-border)',
              }}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
