const books = [
  {
    emoji: '📗',
    gradient: 'linear-gradient(135deg, #1a472a, #2d6a4f)',
    title: 'Feeling Good: The New Mood Therapy',
    author: 'David D. Burns',
    tag: 'Depression',
    desc: 'The best-selling guide to overcoming depression using cognitive behavioral therapy. Practical and science-backed.',
    link: 'https://www.goodreads.com/book/show/46674.Feeling_Good',
  },
  {
    emoji: '📘',
    gradient: 'linear-gradient(135deg, #0a3060, #1e5f9e)',
    title: 'The Gifts of Imperfection',
    author: 'Brené Brown',
    tag: 'Self-Worth',
    desc: 'Let go of who you think you should be and embrace who you are — a guide to whole-hearted living.',
    link: 'https://www.goodreads.com/book/show/6617154-the-gifts-of-imperfection',
  },
  {
    emoji: '📙',
    gradient: 'linear-gradient(135deg, #7b2d00, #c45b00)',
    title: "Man's Search for Meaning",
    author: 'Viktor E. Frankl',
    tag: 'Purpose',
    desc: 'A Holocaust survivor\'s profound exploration of finding meaning in suffering — a life-changing masterpiece.',
    link: 'https://www.goodreads.com/book/show/4069.Man_s_Search_for_Meaning',
  },
  {
    emoji: '📕',
    gradient: 'linear-gradient(135deg, #5e0a0a, #a31515)',
    title: 'Lost Connections',
    author: 'Johann Hari',
    tag: 'Depression',
    desc: 'A revelatory investigation into the real causes of depression and anxiety, and what truly helps us heal.',
    link: 'https://www.goodreads.com/book/show/34921573-lost-connections',
  },
  {
    emoji: '📔',
    gradient: 'linear-gradient(135deg, #2e1760, #5e35b1)',
    title: 'The Body Keeps the Score',
    author: 'Bessel van der Kolk',
    tag: 'Trauma & Healing',
    desc: 'How trauma reshapes body and brain, and innovative treatments that can heal — essential reading for survivors.',
    link: 'https://www.goodreads.com/book/show/18693771-the-body-keeps-the-score',
  },
  {
    emoji: '📒',
    gradient: 'linear-gradient(135deg, #1a4028, #2e7d32)',
    title: 'You Are a Badass',
    author: 'Jen Sincero',
    tag: 'Motivation',
    desc: 'A refreshingly frank guide to stop doubting your greatness and start living an awesome life.',
    link: 'https://www.goodreads.com/book/show/20949671-you-are-a-badass',
  },
  {
    emoji: '📓',
    gradient: 'linear-gradient(135deg, #0d3b4e, #1565c0)',
    title: 'The Mindfulness and Acceptance Workbook for Depression',
    author: 'Kirk D. Strosahl',
    tag: 'Workbook',
    desc: 'A practical, workbook-style guide using acceptance and commitment therapy to break the cycle of depression.',
    link: 'https://www.goodreads.com/book/show/6534234-the-mindfulness-and-acceptance-workbook-for-depression',
  },
  {
    emoji: '📖',
    gradient: 'linear-gradient(135deg, #3e1a00, #7b3f00)',
    title: 'Option B',
    author: 'Sheryl Sandberg & Adam Grant',
    tag: 'Resilience',
    desc: 'Facing adversity, building resilience, and finding joy after devastating loss — a powerful, comforting read.',
    link: 'https://www.goodreads.com/book/show/32027301-option-b',
  },
  {
    emoji: '🗒️',
    gradient: 'linear-gradient(135deg, #004040, #006666)',
    title: 'First, We Make the Beast Beautiful',
    author: 'Sarah Wilson',
    tag: 'Anxiety',
    desc: 'A deeply personal and practical guide to living with anxiety — and turning it into your greatest strength.',
    link: 'https://www.goodreads.com/book/show/34169360-first-we-make-the-beast-beautiful',
  },
];

export default function Books() {
  return (
    <section id="books" className="books-section section-pad">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">Healing Library</div>
          <div className="teal-divider mx-auto" />
          <h2 className="section-title">Books That Transform</h2>
          <p className="section-subtitle mx-auto">
            Carefully selected books that have helped thousands overcome depression, find purpose,
            and rebuild their lives. Click any book to learn more.
          </p>
        </div>

        {/* Category filters (visual only) */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 40 }}>
          {['All', 'Depression', 'Anxiety', 'Trauma & Healing', 'Self-Worth', 'Resilience', 'Motivation'].map((cat, i) => (
            <span key={i} style={{
              padding: '6px 18px',
              borderRadius: 100,
              fontSize: '0.82rem',
              fontWeight: 600,
              background: i === 0 ? 'var(--teal)' : 'var(--glass)',
              color: i === 0 ? 'var(--navy)' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: i === 0 ? 'transparent' : 'var(--glass-border)',
              cursor: 'pointer',
            }}>{cat}</span>
          ))}
        </div>

        <div className="row g-4">
          {books.map((book, i) => (
            <div key={i} className="col-sm-6 col-lg-4 col-xl-3">
              <div className="book-card">
                <div className="book-cover" style={{ background: book.gradient }}>
                  <span>{book.emoji}</span>
                  {/* Shine effect */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%)',
                  }} />
                </div>
                <div className="book-body">
                  <span className="book-tag">{book.tag}</span>
                  <div className="book-title">{book.title}</div>
                  <div className="book-author">by {book.author}</div>
                  <p className="book-desc">{book.desc}</p>
                  <a href={book.link} target="_blank" rel="noopener noreferrer" className="book-link">
                    Read More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Online resources */}
        <div style={{
          marginTop: 60,
          background: 'linear-gradient(135deg, rgba(0,201,167,0.08), rgba(244,196,48,0.04))',
          border: '1px solid rgba(0,201,167,0.15)',
          borderRadius: 20,
          padding: '40px',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 8 }}>
            🌐 Free Online Resources
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 28 }}>
            Access these freely available resources anytime.
          </p>
          <div className="row g-3">
            {[
              { name: 'Befrienders Kenya', url: 'https://www.befrienderskenya.org', desc: 'Kenya-based emotional support & crisis line', icon: '🇰🇪' },
              { name: 'Mind.org.uk', url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/depression/', desc: 'Comprehensive depression information & support', icon: '🧠' },
              { name: 'Psychology Today', url: 'https://www.psychologytoday.com/us/basics/depression', desc: 'Expert articles on mental health & depression', icon: '📚' },
              { name: 'Headspace', url: 'https://www.headspace.com/articles/depression', desc: 'Meditation & mindfulness for mental wellbeing', icon: '🧘' },
            ].map((r, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <a href={r.url} target="_blank" rel="noopener noreferrer" style={{
                  display: 'block',
                  background: 'var(--glass)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 12,
                  padding: '20px',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                  onMouseOver={e => (e.currentTarget.style.borderColor = 'rgba(0,201,167,0.3)')}
                  onMouseOut={e => (e.currentTarget.style.borderColor = 'var(--glass-border)')}
                >
                  <div style={{ fontSize: '2rem', marginBottom: 10 }}>{r.icon}</div>
                  <div style={{ color: 'var(--white)', fontWeight: 600, fontSize: '0.9rem', marginBottom: 6 }}>{r.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{r.desc}</div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
