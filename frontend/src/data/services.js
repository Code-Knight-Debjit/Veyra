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
        price: 'Starting at ₹40,000',
        features: [
          'Up to 10 pages (Home, About, Services, Contact, etc.)',
          'Mobile-friendly design',
          'Contact forms & Google Maps integration',
          'Basic on-page SEO setup',
          '1 round of revisions included',
        ],
      },
      {
        title: 'E-commerce Website Development',
        description:
          'A store that makes it easy to browse, trust, and buy — so more visitors turn into orders.',
        price: 'Starting at ₹40,000',
        features: [
          'Product catalog setup (unlimited products)',
          'Shopping cart & checkout',
          'Payment gateway integration (Razorpay/Stripe/etc.)',
          'Order & inventory management',
          'AI chatbot for customer queries and support',
          'Mobile-friendly design',
        ],
      },
      {
        title: 'UI/UX Design',
        description: 'Every screen designed so people know exactly what to do next.',
        price: 'Starting at ₹10,000',
        features: [
          'Wireframes',
          'Full visual design (colors, layout, typography)',
          'Prototype you can click through before development starts',
        ],
      },
      {
        title: 'Website Maintenance & Support',
        description:
          'Your site stays fast, secure, and up to date — without you having to think about it.',
        price: '₹5,000/month',
        features: ['Regular updates & bug fixes', 'Uptime & speed monitoring', 'Security checks'],
      },
    ],
  },
  {
    category: 'Marketing & Growth',
    services: [
      {
        title: 'SEO',
        description: 'We make sure people searching for what you do can actually find you.',
        price: '₹5,000/month',
        features: ['Keyword research', 'On-page optimization', 'Monthly performance report'],
      },
      {
        title: 'SMO',
        description: 'Your social profiles work as hard as the rest of your online presence.',
        price: '₹20,000/month',
        features: [
          'Profile setup & optimization (Instagram, Facebook, LinkedIn)',
          'Bio, highlights, and branding consistency',
          'Growth strategy recommendations',
          'Guaranteed growth on chosen platforms',
        ],
      },
      {
        title: 'Social Media Marketing',
        description:
          'Content and campaigns that keep your business visible where your customers already spend time.',
        price: '₹20,000/month',
        features: [
          'Content calendar',
          'Basic graphic design for posts',
          'Video editing',
          'Monthly performance report',
          '5 posts/week',
        ],
      },
      {
        title: 'Meta (Facebook & Instagram) Ads',
        description: 'Ads that reach the right people, not just more people.',
        price: '₹5,000/month + ad spend',
        features: [
          'Ad account setup',
          'Ad creative design',
          'Audience targeting & campaign management',
          'Monthly performance report',
        ],
      },
      {
        title: 'Google Ads Campaign Management',
        description: "Your budget spent on the searches that actually turn into customers.",
        price: '₹5,000/month + ad spend',
        features: [
          'Campaign setup & keyword targeting',
          'Ad copywriting',
          'Ongoing optimization',
          'Monthly performance report',
        ],
      },
      {
        title: 'Lead Generation',
        description: "A steady stream of people who are ready to talk to you, not just browse.",
        price: '₹10,000/month',
        features: [
          'Landing page for offers/leads',
          'Lead capture forms',
          'CRM setup to track leads',
          'Monthly leads report',
        ],
      },
      {
        title: 'Content Creation',
        description: 'Photos, videos, and copy that make your business look as good as it is.',
        price: '₹20,000/month',
        features: [
          'Captions & copywriting included',
          '5 posts/week',
          'Content delivered ready to post',
        ],
      },
    ],
  },
  {
    category: 'Creative & Branding',
    services: [
      {
        title: 'Branding & Creative Design',
        description: 'A look and feel people remember and trust, across everything you put out.',
        price: 'Starting at ₹10,000',
        features: [
          'Logo design',
          'Color palette & typography',
          'Brand guidelines document',
          'Business card & letterhead design',
        ],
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
        price: 'Starting at ₹30,000',
        features: [
          'Custom AI solution based on your business need',
          'Integration with your existing tools',
          'Custom-built system (dashboard, tool, or internal app)',
          'Staff training on how to use it',
          'Post-launch support included (testing & handover)',
        ],
      },
      {
        title: 'AI-Powered Business Solutions',
        description:
          'Practical AI tools that save you hours every week, without you needing to know a thing about how they work.',
        price: '₹1,999/month',
        features: [
          'Email & inbox management',
          'Task assignment & tracking',
          'Automatic task completion & reporting',
          'Unlimited usage, flat monthly fee',
        ],
      },
    ],
  },
]

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((service) => ({ ...service, category: cat.category })),
)
