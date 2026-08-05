// Fixed brand copy from CLAUDE.md — not a database model. Outcome-first
// language throughout; Internal Systems and AI are described by what they
// save the owner, never by the technology (DESIGN.md rule #5).
export const SERVICE_CATEGORIES = [
  {
    category: 'Web & Digital Presence',
    services: [
      {
        title: 'Custom Business Website Development',
        description:
          "A website built around how customers actually find and choose you — not a template with your logo dropped on it.",
      },
      {
        title: 'E-commerce Website Development',
        description:
          'A store that makes it easy to browse, trust, and buy — so more visitors turn into orders.',
      },
      {
        title: 'UI/UX Design',
        description: 'Every screen designed so people know exactly what to do next.',
      },
      {
        title: 'Website Maintenance & Support',
        description:
          'Your site stays fast, secure, and up to date — without you having to think about it.',
      },
    ],
  },
  {
    category: 'Marketing & Growth',
    services: [
      {
        title: 'SEO',
        description: 'We make sure people searching for what you do can actually find you.',
      },
      {
        title: 'SMO',
        description: 'Your social profiles work as hard as the rest of your online presence.',
      },
      {
        title: 'Social Media Marketing',
        description:
          'Content and campaigns that keep your business visible where your customers already spend time.',
      },
      {
        title: 'Meta (Facebook & Instagram) Ads',
        description: 'Ads that reach the right people, not just more people.',
      },
      {
        title: 'Google Ads Campaign Management',
        description: "Your budget spent on the searches that actually turn into customers.",
      },
      {
        title: 'Lead Generation',
        description: "A steady stream of people who are ready to talk to you, not just browse.",
      },
    ],
  },
  {
    category: 'Creative & Branding',
    services: [
      {
        title: 'Content Creation',
        description: 'Photos, videos, and copy that make your business look as good as it is.',
      },
      {
        title: 'Branding & Creative Design',
        description: 'A look and feel people remember and trust, across everything you put out.',
      },
    ],
  },
  {
    category: 'Software & Automation',
    services: [
      {
        title: 'Internal Systems & Business Software Development',
        description:
          'Custom tools — booking systems, admin dashboards, inventory trackers — built around how your business actually runs, so you spend less time on busywork.',
      },
      {
        title: 'AI-Powered Business Solutions',
        description:
          'Practical AI tools that save you hours every week, without you needing to know a thing about how they work.',
      },
    ],
  },
]

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((service) => ({ ...service, category: cat.category })),
)
