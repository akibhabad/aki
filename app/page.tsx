import Link from 'next/link'
import type { Metadata } from 'next'
// The 3D rocket and galaxy (components/rocket, components/galaxy) are retired from the
// home page for now (Dec 2026); the components are kept so they can come back.

export const metadata: Metadata = {
  title: 'Aki Bhabad',
}

const creation = [
  { href: 'https://x.com/akibhabad', label: 'X', icon: <XLogo /> },
  { href: 'https://www.instagram.com/gpt.aki', label: 'Instagram', icon: <InstagramLogo /> },
  { href: 'https://www.linkedin.com/in/aki-bhabad', label: 'LinkedIn', icon: <LinkedInLogo /> },
]

function XLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function InstagramLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedInLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

// Volume's 3-bar mark, in Volume Green
function VolumeLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 599.38 408.53" className="mini-volume-mark" fill="#00E676">
      <path opacity="0.4" d="M547.98,9.1l-73.56,386.14c-1.31,6.9,3.98,13.29,11,13.29h29.22c5.37,0,9.99-3.82,10.99-9.1L599.18,13.29C600.49,6.39,595.21,0,588.18,0h-29.21c-5.37,0-9.99,3.82-11,9.1" />
      <path opacity="0.7" d="M427.38,9.1l-73.56,386.14c-1.31,6.9,3.98,13.29,11,13.29h61.01c5.37,0,9.99-3.82,10.99-9.1L510.38,13.29C511.69,6.39,506.41,0,499.38,0h-61c-5.37,0-9.99,3.82-11,9.1" />
      <path d="M389.79,13.29l-73.56,386.14c-1,5.28-5.62,9.1-10.99,9.1H11.19c-7.02,0-12.31-6.39-10.99-13.29L73.75,9.1c1.01-5.28,5.62-9.1,11-9.1h294.04c7.03,0,12.31,6.39,11,13.29" />
    </svg>
  )
}

// Where the "photography" half of Astrophotography goes. No page or account yet:
// until Aki picks one, it renders as a link with nowhere to go.
const PHOTOGRAPHY_HREF: string | null = null

// Small arrow beside a link: 'ne' points top right, 'nw' top left
function Arrow({ dir }: { dir: 'ne' | 'nw' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={`mini-arrow mini-arrow-${dir}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {dir === 'ne' ? <path d="M3 9 9 3M4 3h5v5" /> : <path d="M9 9 3 3M8 3H3v5" />}
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="mini">
      <h1 className="mini-name">Aki</h1>
      <p className="mini-meta">NYC / 19</p>

      <ul className="mini-list">
        <li>
          Head of growth{' '}
          <a href="https://tryvolume.app" target="_blank" rel="noreferrer"><VolumeLogo />Volume<Arrow dir="ne" /></a>
        </li>
        <li><Link href="/writing">Writing<Arrow dir="ne" /></Link></li>
        <li className="mini-astro">
          <Link href="/astro"><Arrow dir="nw" />Astro</Link>
          {PHOTOGRAPHY_HREF ? (
            <a href={PHOTOGRAPHY_HREF}>photography<Arrow dir="ne" /></a>
          ) : (
            <a aria-disabled="true">photography<Arrow dir="ne" /></a>
          )}
        </li>
        <li>
          Creation
          <span className="mini-links">
            {creation.map(({ href, label, icon }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>{icon}</a>
            ))}
          </span>
        </li>
      </ul>
    </div>
  )
}
