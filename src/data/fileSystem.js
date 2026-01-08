export const fileSystem = {
  name: 'Desktop',
  type: 'folder',
  children: [
    {
      name: 'readme.md',
      type: 'file',
      icon: 'markdown',
      content: `# Akash Jain
📍 New York, NY  
🎓 MBA Candidate, Cornell Tech (Class of 2026)

Product leader with 7+ years of experience building and scaling products across B2B SaaS, construction tech, healthtech, and omnichannel retail. Known for translating complex workflows into scalable systems, driving adoption, and delivering measurable business outcomes.

Email: aj678@cornell.edu  
LinkedIn: https://www.linkedin.com/in/akash-jain07/`
    },
    {
      name: 'demo',
      type: 'folder',
      icon: 'folder',
      children: [
        {
          name: 'planful',
          type: 'folder',
          icon: 'folder',
          children: [
            {
              name: 'job.md',
              type: 'file',
              icon: 'markdown',
              content: `# Planful, Inc. (B2B SaaS — Financial Planning & Reporting)
Senior Product Manager, Planful for Marketing  
Hyderabad, India | May 2024 – May 2025

- Shipped an automated marketing report export system with 40% org-wide adoption, enabling recurring insights with zero manual effort.
- Identified renewal drop-offs caused by PO import gaps and led delivery of an automated amortization solution, increasing renewals by 3% and enabling new revenue streams.

Owned problem discovery, roadmap definition, cross-functional execution, and adoption strategy.`
            }
          ]
        },
        {
          name: 'powerplay',
          type: 'folder',
          icon: 'folder',
          children: [
            {
              name: 'job.md',
              type: 'file',
              icon: 'markdown',
              content: `# Powerplay (Construction Tech — Procurement & Project Management)
Lead Product Manager, Customer Implementation & Retention  
Bangalore, India | Mar 2022 – Feb 2024

## Impact
- Redesigned mobile onboarding and premium paywall flows using behavioral analytics and customer segmentation, increasing trial-to-premium conversion by **30% within 3 months**.
- Built PO-to-delivery workflow automation to eliminate manual handoffs, improving sustained usage and increasing **DAU/MAU by 10%**.
- Delivered a subcontractor payments module end-to-end through cross-functional collaboration, resolving a core workflow gap and unlocking **$100K in ARR**.
- Conducted competitive analysis and market research to design a petty cash module, expanding the product's procurement surface area and increasing engagement by **5%**.
- Introduced a structured internal escalation and defect triage workflow, reducing engineering backlog by **25%** and improving response times.

## What I Owned
- End-to-end product discovery (analytics, customer interviews, hypothesis validation)
- Roadmap definition and prioritization for retention and monetization initiatives
- Cross-functional execution with Engineering, Design, and Operations
- Post-launch adoption, instrumentation, and iteration`
            }
          ]
        },
        {
          name: 'jio-health',
          type: 'folder',
          icon: 'folder',
          children: [
            {
              name: 'job.md',
              type: 'file',
              icon: 'markdown',
              content: `# Jio Health (Healthtech)
Product Manager  
Gurugram, India | Jun 2021 – Mar 2022

- Revamped COVID vaccination platform during peak demand.
- Reduced registration time by 40% and reduced touchpoints by 20%, improving patient throughput and experience.

Owned workflow redesign and execution under high-urgency operational constraints.`
            }
          ]
        },
        {
          name: 'lenskart',
          type: 'folder',
          icon: 'folder',
          children: [
            {
              name: 'job.md',
              type: 'file',
              icon: 'markdown',
              content: `# Lenskart (Omnichannel Retail)
Associate Product Manager, Store Operations  
Bangalore, India | Nov 2019 – May 2021

- Launched a mobile operations tool reducing delivery turnaround time by 45% across 500+ stores.
- Integrated a loyalty-based "gold unlock" feature into POS, driving a 10% uplift in app downloads.
- Built an insurance-claims integration reducing claim resolution time by 60%.

Owned store-ops workflows, experimentation, and rollout at scale.`
            }
          ]
        },
        {
          name: 'deloitte',
          type: 'folder',
          icon: 'folder',
          children: [
            {
              name: 'job.md',
              type: 'file',
              icon: 'markdown',
              content: `# Deloitte Consulting USI (Deloitte Digital)
Business Technology Analyst  
Bangalore, India | Aug 2017 – Oct 2019

- Worked on architecture and implementation of a high-scale B2B device marketplace enabling bulk enterprise transactions.
- Delivered a real-time health tracking app for chronic care patients, enabling continuous data logging and outcome visibility.

Owned requirements translation and delivery in enterprise environments.`
            }
          ]
        }
      ]
    },
    {
      name: 'projects',
      type: 'folder',
      icon: 'folder',
      children: [
        {
          name: 'portfolio.md',
          type: 'file',
          icon: 'markdown',
          content: `# macOS Portfolio
This portfolio is intentionally designed as a desktop operating system to reflect how I think about products: systems, discoverability, interaction, and clarity.

Explore it like software — not a slide deck.`
        }
      ]
    },
    {
      name: 'system',
      type: 'folder',
      icon: 'folder-system',
      children: [
        {
          name: 'side-projects.md',
          type: 'file',
          icon: 'markdown',
          content: `# Side Projects

## macOS Portfolio Website
An interactive portfolio designed as a desktop operating system, showcasing product thinking through system design, discoverability, and user interaction patterns.

## Technical Interests
- Product analytics and experimentation
- Workflow automation
- Developer tools and internal platforms`
        },
        {
          name: 'darmiyaan.md',
          type: 'file',
          icon: 'markdown',
          content: `# Darmiyaan — Short Film
I wrote and sold the screenplay for Darmiyaan, a short film on identity and mental health.
It reached 14,000+ organic viewers within 9 months.

Watch it via the YouTube app in the Dock.`
        }
      ]
    },
    {
      name: 'resume.pdf',
      type: 'file',
      icon: 'pdf',
      content: null // Will be loaded from public folder
    },
    {
      name: 'trash',
      type: 'folder',
      icon: 'trash',
      children: []
    }
  ]
}

export const getIconForType = (type, icon) => {
  if (icon) return icon
  switch (type) {
    case 'folder':
      return 'folder'
    case 'file':
      return 'file'
    default:
      return 'file'
  }
}
