import Link from 'next/link'
import type { Metadata } from 'next'
// The 3D rocket and galaxy (components/rocket, components/galaxy) are retired from the
// home page for now (Dec 2026); the components are kept so they can come back.

export const metadata: Metadata = {
  title: 'Aki Bhabad',
}

const creation = [
  { href: 'https://x.com/akibhabad', label: 'X' },
  { href: 'https://www.instagram.com/gpt.aki', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/aki-bhabad', label: 'LinkedIn' },
]

export default function HomePage() {
  return (
    <div className="mini">
      <h1 className="mini-name">Aki</h1>
      <p className="mini-meta">NYC / 19</p>

      <ul className="mini-list">
        <li>
          Head of growth @{' '}
          <a href="https://tryvolume.app" target="_blank" rel="noreferrer">Volume</a>
        </li>
        <li><Link href="/writing">Writing</Link></li>
        <li><Link href="/astro">Astro</Link></li>
        <li>
          Creation
          <span className="mini-links">
            {creation.map(({ href, label }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </span>
        </li>
      </ul>
    </div>
  )
}
