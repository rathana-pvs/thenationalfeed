import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us — The National Feed',
  description: 'News and analysis on US policy, governance, legislation, and global affairs. Learn about our mission and editorial standards.',
}

export default async function AboutPage() {
  // Only claims we can back up. Add staff, readership or funding details
  // here once they are real and verifiable.
  const standards = [
    {
      num: '01',
      title: 'Accuracy First',
      body: 'We aim to check facts against primary sources before publishing, and we prefer getting it right over getting it first.',
    },
    {
      num: '02',
      title: 'Policy Explained',
      body: 'We cover legislation, court rulings, and executive actions and try to explain what they mean for ordinary people.',
    },
    {
      num: '03',
      title: 'Corrections',
      body: 'When we get something wrong, we correct it. Send correction requests to the address on our Contact page.',
    },
  ]

  const timeline = [
    {
      year: '2026',
      title: 'Launch',
      event: 'The National Feed went live in September 2026.',
    },
  ]

  return (
    <div className="bbc-container category-page">
      {/* ── HEADER BLOCK (Matching Category Title Block) ── */}
      <header className="category-title-block">
        <span className="story-kicker">The National Feed</span>
        <h1 className="category-title">About Us</h1>
        <p className="category-description">
          News and analysis on US policy, Congress, governance, and global affairs.
        </p>
      </header>

      {/* ── MISSION SECTION ──────────────────────────── */}
      <section className="editorial-section mt-0 mb-12">
        <div className="section-heading-row">
          <h2 className="section-heading">Our Mission</h2>
          <Link href="/policy" className="section-more">Read standards →</Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <blockquote className="font-serif italic text-2xl md:text-3xl text-[var(--ink)] leading-snug pl-4 border-l-4 border-[var(--bbc-red)]">
              "We believe that accurate, data-driven, and unspun information is a fundamental right of every citizen in a free society."
            </blockquote>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base text-[#1f1f1f] leading-relaxed">
            <p>
              The National Feed launched in 2026 on a simple conviction: in a healthy society, citizens need access to verifiable, unbiased facts to evaluate legislation and hold power accountable.
            </p>
            <p>
              We try to explain policy clearly and accurately, without spin or outrage.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/policy"
                className="inline-flex items-center px-4 py-2 bg-[var(--ink)] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#333] transition-colors"
              >
                Editorial Policy & Standards →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-4 py-2 bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] text-xs font-bold uppercase tracking-wider hover:border-[var(--ink)] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE STANDARDS ───────────────────────────── */}
      <section className="editorial-section mb-12" id="standards">
        <div className="section-heading-row">
          <h2 className="section-heading">Editorial Standards & Principles</h2>
          <Link href="/policy" className="section-more">Full policy →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((val, idx) => (
            <div
              key={idx}
              className="p-5 bg-white border border-[var(--line)] hover:border-[var(--bbc-red)] transition-colors"
            >
              <span className="story-kicker block mb-1 font-mono font-bold text-[var(--bbc-red)]">
                {val.num}
              </span>
              <h3 className="story-title text-xl font-bold text-[var(--ink)] mb-2">
                {val.title}
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────── */}
      <section className="editorial-section mb-12">
        <div className="section-heading-row">
          <h2 className="section-heading">Milestones</h2>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 font-serif text-2xl font-bold text-[var(--bbc-red)]">
                {item.year}
              </div>
              <div className="md:col-span-4 font-serif text-base font-bold text-[var(--ink)]">
                {item.title}
              </div>
              <div className="md:col-span-6 text-sm text-[var(--muted)] leading-relaxed">
                {item.event}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────── */}
      <div className="mt-8 p-8 bg-[var(--surface)] border-t-2 border-[var(--ink)] text-center">
        <h3 className="story-title text-2xl font-bold mb-2">
          Have a tip, correction, or question?
        </h3>
        <p className="text-sm text-[var(--muted)] max-w-xl mx-auto mb-6">
          We welcome tips, corrections, and reader feedback.
        </p>
        <Link
          href="/contact"
          className="inline-block px-6 py-3 bg-[var(--bbc-red)] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#900] transition-colors"
        >
          Contact The National Feed
        </Link>
      </div>
    </div>
  )
}


