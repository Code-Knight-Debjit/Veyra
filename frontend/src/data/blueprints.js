// Ready-made service bundles — fixed brand copy from CLAUDE.md's companion
// content doc. Each combo pack groups several à la carte services (see
// services.js) at a bundled price, for the owner who'd rather pick a
// package than assemble one line by line.
export const BLUEPRINTS = [
  {
    title: 'Full Growth Partner Combo Pack',
    audience: 'For any business that wants one team handling all of it, start to finish.',
    setup: {
      items: ['Website Development (Custom or E-commerce)', 'UI/UX Design', 'Branding & Creative Design'],
      listPrice: '₹60,000',
      price: '₹54,000',
    },
    monthly: {
      items: [
        'SEO — ₹5,000',
        'Social Media Marketing (covers SMO too — one team doing both, not billed twice) — ₹20,000',
        'One ad channel (Meta OR Google, not both — client picks) — ₹5,000 + ad spend',
        'Website Maintenance & Support — ₹5,000',
        'Autopilot AI assistant — ₹1,999',
      ],
      listPrice: '₹36,999/month',
      price: '₹32,999/month',
      note: '+ ad spend',
    },
  },
  {
    title: 'E-commerce Brand Combo Pack',
    audience:
      'For online stores — fashion, D2C, herbal/wellness products, anything selling directly to customers online.',
    setup: {
      items: [
        'E-commerce Website Development',
        'UI/UX Design',
        'Branding & Creative Design',
      ],
      listPrice: '₹60,000',
      price: '₹54,000',
    },
    monthly: {
      items: [
        'SEO',
        'Meta Ads (management)',
        'Website Maintenance & Support',
        'Autopilot AI assistant',
      ],
      listPrice: '₹16,999/month',
      price: '₹14,999/month',
      note: '+ ad spend, paid directly to Meta',
    },
  },
  {
    title: 'Local Business Combo Pack',
    audience: 'For shops, clinics, salons, restaurants — businesses that need customers to find and visit or call them.',
    setup: {
      items: ['Custom Business Website Development'],
      listPrice: '₹40,000',
      price: '₹36,000',
    },
    monthly: {
      items: [
        'SEO',
        'Google Ads Campaign Management',
        'Lead Generation',
        'Website Maintenance & Support',
        'Autopilot AI assistant',
      ],
      listPrice: '₹26,999/month',
      price: '₹23,999/month',
      note: '+ ad spend',
    },
  },
  {
    title: 'Personal Brand Combo Pack',
    audience: 'For coaches, consultants, and creators building a following and reputation online.',
    setup: {
      items: ['Custom Business Website Development', 'Branding & Creative Design'],
      listPrice: '₹50,000',
      price: '₹45,000',
    },
    monthly: {
      items: ['Social Media Marketing', 'Website Maintenance & Support', 'Autopilot AI assistant'],
      listPrice: '₹26,999/month',
      price: '₹23,999/month',
    },
  },
]
