export interface ProjectSections {
  context?: string[]
  build?: string[]
  outcome?: string[]
  extension?: string[]
  insight?: string[]
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  date: string
  title: string
  sections: ProjectSections
  stack?: string[]
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    date: 'April 2025',
    title: 'Private ChatGPT Wrapper',
    sections: {
      context: [
        'High school network blocked all AI tools — ChatGPT, etc.',
        'Cell service was unreliable on campus.',
        'I wanted unrestricted access to AI for studying and experimenting.',
      ],
      build: [
        'Built a full wrapper around the OpenAI API (GPT-3.5 at the time).',
        'Deployed on an unblocked domain with authentication to control usage.',
        'Only approved users could access to avoid API abuse.',
      ],
      outcome: [
        'Restored access to AI tools in a restricted environment.',
        'First time building a full-stack product out of pure frustration.',
      ],
      insight: [
        'This was my first experience with what I now think of as "vibe coding" — building fast, iterating without over-planning, using tools as leverage instead of obstacles.',
      ],
    },
    stack: ['React', 'Vercel', 'OpenAI API', 'Supabase'],
  },
  {
    date: 'June 2025',
    title: 'Frontend Experiments + First Client Work',
    sections: {
      context: [
        'Realized frontend development was shifting fast with AI.',
        'Traditional learning (WordPress, raw HTML/CSS) felt increasingly inefficient.',
      ],
      build: [
        'Built and shipped multiple real websites.',
        'detail-lab.store (car detailing business)',
        'usealusa.com (sealcoating company)',
        'At the same time, formalized my own web development brand.',
      ],
      outcome: [
        'First real client-facing builds.',
        'Started thinking in terms of systems, speed, and iteration instead of static development.',
      ],
      extension: [
        'Founded Celestia Solutions — a web development and automation brand.',
      ],
      insight: [
        'Frontend became less about syntax and more about taste, speed, and iteration cycles.',
        'AI shifted the bottleneck from coding to decision-making.',
      ],
    },
    stack: ['Next.js', 'React', 'Vercel', 'Tailwind', 'Modern UI tooling'],
  },
  {
    date: 'August 2025',
    title: 'UNC Class Seat Monitor',
    sections: {
      context: [
        'As a freshman, I missed most of my desired classes due to high demand.',
        'Many classes had no waitlist system.',
      ],
      build: [
        'Built a scraper that checked class seat availability every few minutes.',
        'Used GitHub Actions to run continuously.',
        'Triggered instant email alerts when a seat opened.',
      ],
      outcome: [
        'Successfully secured 6 class sections (for myself + friends).',
        'Turned a broken system into something workable.',
      ],
      insight: [
        'Small tools, built quickly, can massively change outcomes.',
        'Automation > frustration.',
      ],
    },
    stack: ['Web scraping', 'GitHub Actions', 'Email notifications'],
  },
  {
    date: 'Fall 2025',
    title: 'AI-Generated Image Detector',
    sections: {
      context: [
        'Built with Edge Labs, UNC’s computer science club.',
        'AI images were getting hard to tell apart from real photos.',
      ],
      build: [
        'Trained an ML image classifier that scores how likely an image is AI-generated vs. real.',
      ],
    },
    stack: ['Python', 'Machine learning'],
  },
  {
    date: 'Spring 2026',
    title: 'Chatbot for PORCH',
    sections: {
      context: [
        'Technical team project with the UNC AI Consulting Club.',
        'PORCH is a Chapel Hill hunger-relief nonprofit.',
      ],
      build: ['Built an AI chatbot for the organization and presented it to them.'],
    },
  },
  {
    date: 'Spring 2026',
    title: 'GLC Stone: Site, Ads and Estimate Funnel',
    sections: {
      context: [
        'A granite and quartz countertop fabricator in Connecticut needed a new website and more leads.',
        'Started as a Celestia Solutions client.',
      ],
      build: [
        'Rebuilt the company website, then took over its digital marketing.',
        'Run its Meta ad campaigns, with Claude and the Meta Ads MCP automating the ad management.',
        'Built an automated free-estimate funnel and a Claude automation that answers each ad lead.',
      ],
      outcome: ['Faster quote turnaround for the owners and their customers.'],
    },
    stack: ['Next.js', 'Meta Ads', 'Claude', 'MCP'],
    links: [{ label: 'glcstone.com', href: 'https://glcstone.com' }],
  },
  {
    date: 'Spring 2026',
    title: 'uncsep.com',
    sections: {
      context: [
        'Sigma Eta Pi, UNC’s entrepreneurship fraternity, was on an old Wix site. I’m its VP of Technology.',
      ],
      build: [
        'Rebuilt the site with Claude Code on Astro and Cloudflare.',
        'Cataloged 2,000+ chapter photos with Claude vision subagents.',
      ],
    },
    stack: ['Astro', 'Cloudflare', 'Claude Code'],
    links: [{ label: 'uncsep.com', href: 'https://uncsep.com' }],
  },
  {
    date: 'Summer 2026',
    title: 'Bug-Report Pipeline at Arrow',
    sections: {
      context: [
        'Arrow is a fitness app with 1M+ downloads. Crash reports and beta-tester feedback lived in different places.',
      ],
      build: [
        'Claude routines pull crash reports from App Store Connect and tester reports from a custom Discord bot.',
        'They triage each report and file Jira tickets, with a daily sweep.',
      ],
      outcome: ['Bug reports reach Jira end to end with no manual work.'],
    },
    stack: ['Claude', 'MCP', 'Jira', 'Discord'],
  },
  {
    date: 'August 2026',
    title: 'An Agentic Workspace for School',
    sections: {
      context: ['I wanted one place that runs my semester instead of a dozen tabs.'],
      build: [
        'A Claude Code workspace connected to Canvas over MCP.',
        'A skill that turns lecture transcripts into course notes, plus an OCR-indexed course catalog.',
      ],
    },
    stack: ['Claude Code', 'MCP', 'Canvas LMS'],
  },
  {
    date: 'Fall 2026',
    title: 'iOS Templating App for Stone Fabricators',
    sections: {
      context: [
        'Fabricators measure kitchens for countertops by drawing templates by hand, or pay for expensive software.',
      ],
      build: ['Built a native iOS app with Claude Code that replaces the hand-drawn templates.'],
    },
    stack: ['Swift', 'SwiftUI', 'Claude Code'],
  },
]
