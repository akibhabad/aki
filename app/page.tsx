import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import AnimatedName from '@/components/AnimatedName'
// The 3D rocket and galaxy (components/rocket, components/galaxy) are retired from the
// home page for now (Dec 2026); the components are kept so they can come back.

export const metadata: Metadata = {
  title: 'Aki Bhabad',
}

const EMAIL = 'akibhabad7@gmail.com'

// ── Intro: short first-person lines, plain text plus inline links ──
type InlineLink = { label: string; href: string; icon?: 'volume' | 'instagram' | 'x'; internal?: boolean }
type Part = string | InlineLink

const intro: Part[][] = [
  [
    'Right now I’m building at ',
    { label: 'Volume', href: 'https://tryvolume.app', icon: 'volume' },
    ', a short-form slideshow and video editor, and running its Instagram growth.',
  ],
  [
    'I’m also a product & software intern at Arrow (a fitness app with 1M+ downloads), where I built the AI nutrition coach. Through my studio ',
    { label: 'Celestia Solutions', href: 'https://celestiasolutions.cloud' },
    ', I build websites, ads and internal tools for small businesses like ',
    { label: 'GLC Stone', href: 'https://glcstone.com' },
    '.',
  ],
  [
    'I study computer science at UNC, where I’m VP of Technology at Sigma Eta Pi. On the side I make AI explainers as ',
    { label: '@gpt.aki', href: 'https://www.instagram.com/gpt.aki', icon: 'instagram' },
    ', write about where the tech is going, and photograph the ',
    { label: 'night sky', href: '/astro', internal: true },
    '.',
  ],
]

// ── Work: a flat, newest-first list (name, what I did, when) ──
type WorkItem = { org: string; href?: string; role: string; detail: string; when: string }

const work: WorkItem[] = [
  {
    org: 'Volume',
    href: 'https://tryvolume.app',
    role: 'Building, growth',
    detail: 'Faceless reels and the Instagram account for a slideshow and video editor.',
    when: '2026 –',
  },
  {
    org: 'Arrow Fitness',
    role: 'Product & software intern',
    detail: 'Built and backtested the AI nutrition coach; automated bug reports into Jira.',
    when: '2026 –',
  },
  {
    org: 'GLC Stone',
    href: 'https://glcstone.com',
    role: 'Web, ads & tools',
    detail: 'Rebuilt the site, run the Meta ads, built the estimate funnel and an iOS templating app.',
    when: '2026 –',
  },
  {
    org: 'Sigma Eta Pi',
    href: 'https://uncsep.com',
    role: 'VP of Technology',
    detail: 'Rebuilt uncsep.com and run the chapter’s tech at UNC’s entrepreneurship fraternity.',
    when: '2026 –',
  },
  {
    org: 'Celestia Solutions',
    href: 'https://celestiasolutions.cloud',
    role: 'Founder',
    detail: 'Web development and digital marketing for small-business clients.',
    when: '2025 –',
  },
  {
    org: 'Vizium360',
    role: 'Software intern',
    detail: 'Built a RAG chatbot on company data on AWS; shipped PHP/MySQL features.',
    when: '2024 – 25',
  },
]

const links = [
  { href: '/projects', label: 'Projects', internal: true },
  { href: '/writing', label: 'Writing', internal: true },
  { href: '/astro', label: 'Astrophotography', internal: true },
  { href: 'https://x.com/akibhabad', label: 'X' },
  { href: 'https://www.instagram.com/gpt.aki', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/aki-bhabad', label: 'LinkedIn' },
]

function InlineIcon({ icon }: { icon: NonNullable<InlineLink['icon']> }) {
  if (icon === 'volume') return <VolumeMark />
  if (icon === 'instagram') return <InstagramIcon className="home-bio-icon" />
  return (
    <Image src="/x-logo.svg" alt="" aria-hidden="true" width={16} height={16} className="home-bio-icon" />
  )
}

// Volume's 3-bar mark, in Volume Green
function VolumeMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 599.38 408.53" className="home-bio-logo" fill="#00E676">
      <path opacity="0.4" d="M547.98,9.1l-73.56,386.14c-1.31,6.9,3.98,13.29,11,13.29h29.22c5.37,0,9.99-3.82,10.99-9.1L599.18,13.29C600.49,6.39,595.21,0,588.18,0h-29.21c-5.37,0-9.99,3.82-11,9.1" />
      <path opacity="0.7" d="M427.38,9.1l-73.56,386.14c-1.31,6.9,3.98,13.29,11,13.29h61.01c5.37,0,9.99-3.82,10.99-9.1L510.38,13.29C511.69,6.39,506.41,0,499.38,0h-61c-5.37,0-9.99,3.82-11,9.1" />
      <path d="M389.79,13.29l-73.56,386.14c-1,5.28-5.62,9.1-10.99,9.1H11.19c-7.02,0-12.31-6.39-10.99-13.29L73.75,9.1c1.01-5.28,5.62-9.1,11-9.1h294.04c7.03,0,12.31,6.39,11,13.29" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IntroLink({ part }: { part: InlineLink }) {
  const content = (
    <>
      {part.icon && <InlineIcon icon={part.icon} />}
      {part.label}
    </>
  )
  return part.internal ? (
    <Link href={part.href} className="home-bio-link">{content}</Link>
  ) : (
    <a href={part.href} target="_blank" rel="noreferrer" className="home-bio-link">{content}</a>
  )
}

export default function HomePage() {
  return (
    <div className="home-shell">
      <section className="home-hero">
        <div className="home-hero-text">
          <AnimatedName />

          <div className="home-intro">
            {intro.map((parts, i) => (
              <p key={i}>
                {parts.map((part, j) =>
                  typeof part === 'string' ? <span key={j}>{part}</span> : <IntroLink key={j} part={part} />
                )}
              </p>
            ))}
          </div>

          <section className="home-work" aria-labelledby="home-work-heading">
            <h2 id="home-work-heading" className="home-work-heading">What I’ve done</h2>
            <ul className="home-work-list">
              {work.map((item) => (
                <li key={item.org} className="home-work-item">
                  <div className="home-work-top">
                    <span className="home-work-org">
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer">{item.org}</a>
                      ) : (
                        item.org
                      )}
                    </span>
                    <span className="home-work-role">{item.role}</span>
                    <span className="home-work-when">{item.when}</span>
                  </div>
                  <p className="home-work-detail">{item.detail}</p>
                </li>
              ))}
            </ul>
            <Link href="/projects" className="home-work-more">
              Things I’ve built →
            </Link>
          </section>

          <nav className="home-linkrow" aria-label="Elsewhere">
            {links.map(({ href, label, internal }) =>
              internal ? (
                <Link key={href} href={href}>{label}</Link>
              ) : (
                <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
              )
            )}
            <a href={`mailto:${EMAIL}`}>Email</a>
          </nav>
        </div>
      </section>
    </div>
  )
}
