"use client";


const socials = [
  ["𝕏", "X", "https://x.com/"],
  ["▶", "YouTube", "https://youtube.com/"],
  ["♪", "TikTok", "https://tiktok.com/"],
  ["◎", "Instagram", "https://instagram.com/"],
  ["in", "LinkedIn", "https://linkedin.com/"],
  ["butterfly", "Bluesky", "https://bsky.app/"]
];

function BlueskyIcon() {
  return (
    <svg className="bluesky-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero-section" id="top">
        <header className="topbar">
          <nav aria-label="Main navigation">
            <a className="site-cta" href="https://www.bmoretechweek.com/">Will you be at BTW 2027? <span className="cta-arrow" aria-hidden="true">→</span></a>
          </nav>
        </header>

        <div className="hero-content">
          <img className="profile-photo" src="/profile.jpeg" alt="Khalif Cooper" />
          <h1>I&apos;m building in public<br className="desktop-break" /> from <span>zero</span>, out loud.</h1>
          <p className="hero-copy"><strong>Build Out Loud</strong> is a behind-the-scenes look at turning ideas into something real: experiments, setbacks, decisions, and the occasional win.</p>
          <div className="follow-form">
            <a className="newsletter-button" href="https://buildoutloud.substack.com/" target="_blank" rel="noreferrer">Get the next chapter <span className="cta-arrow" aria-hidden="true">→</span></a>
          </div>
          <p className="fine-print">Weekly notes from the work: what I&apos;m trying, learning, and shipping. No polish required.</p>
        </div>

        <div className="social-row" aria-label="Social links">
          <span className="social-label">Follow along</span>
          {socials.map(([mark, label, href]) => <a className={`social-link social-${label.toLowerCase()}`} href={href} aria-label={label} key={label}>{label === "Bluesky" ? <BlueskyIcon /> : <span className="social-mark" aria-hidden="true">{mark}</span>}<span className="social-name">{label}</span></a>)}
        </div>

      </section>

    </main>
  );
}
