import { CasinoBrand, PartnerFaq, CommissionTier } from './types';

export const CASINO_BRANDS: CasinoBrand[] = [
  {
    id: 'brand-1',
    name: 'NEON VELOCITY',
    logo: '⚡',
    revShare: 'Up to 45%',
    cpa: '€250 - €450',
    rating: 4.9,
    badge: 'TOP CONVERTING',
    conversionRate: '21.4%',
    description: 'High-speed instant plays with on-chain verification and lighting payouts. Best for modern crypto & tech audiences.',
    color: 'from-amber-500/10 to-cyan-500/10'
  },
  {
    id: 'brand-2',
    name: 'CYBER SPINS',
    logo: '🪐',
    revShare: 'Up to 40%',
    cpa: '€200 - €380',
    rating: 4.8,
    badge: 'POPULAR REVS',
    conversionRate: '19.8%',
    description: 'Metaverse integrated immersive virtual casino. Offers 12 premium software bundles & infinite game depth.',
    color: 'from-purple-500/10 to-cyan-500/10'
  },
  {
    id: 'brand-3',
    name: 'APEX BETS',
    logo: '🔺',
    revShare: 'Up to 45%',
    cpa: '€300 - €500',
    rating: 4.9,
    badge: 'VIP REVENUE',
    conversionRate: '24.2%',
    description: 'High-roller sports betting engine combined with dynamic live dealer action. Premium conversions for organic traffic.',
    color: 'from-red-500/10 to-cyan-500/10'
  },
  {
    id: 'brand-4',
    name: 'HYPER WAGER',
    logo: '🧬',
    revShare: 'Up to 35%',
    cpa: '€150 - €300',
    rating: 4.6,
    badge: 'NEW ARRIVAL',
    conversionRate: '18.5%',
    description: 'AI-personalized slots and loyalty tournaments with gamified high-octane dashboard rewards.',
    color: 'from-green-500/10 to-blue-500/10'
  }
];

export const COMMISSION_TIERS: CommissionTier[] = [
  { minPlayers: 1, maxPlayers: 10, percentage: 30, tierName: 'Initiate' },
  { minPlayers: 11, maxPlayers: 30, percentage: 35, tierName: 'Cyber Elite' },
  { minPlayers: 31, maxPlayers: 80, percentage: 40, tierName: 'Vanguard Agent' },
  { minPlayers: 81, maxPlayers: 1000, percentage: 45, tierName: 'Apex Overlord' }
];

export const PROGRAM_FAQ: PartnerFaq[] = [
  {
    id: 'faq-1',
    question: 'How often are affiliate commission payouts processed?',
    answer: 'All settlements at APEX Partners are paid weekly on Mondays automatically via USDT (ERC20/TRC20), Bitcoin, or premium bank transfer. Minimum payout threshold is only €100.'
  },
  {
    id: 'faq-2',
    question: 'Is there a negative carryover rule applied?',
    answer: 'Absolutely not. APEX Partners runs a strictly customized "NO Negative Carryover" policy per month. Any negative balance incurred by standard high-winning players is reset to €0 on every 1st of the month.'
  },
  {
    id: 'faq-3',
    question: 'What geo targets convert best with APEX brand partners?',
    answer: 'Our main premium casino brands are fully licensed and optimized for highly localized flows throughout Europe, North America, LATAM, and select high-NGR APAC regions.'
  },
  {
    id: 'faq-4',
    question: 'Can I access dynamic marketing resources and APIs?',
    answer: 'Yes, your affiliate panel grants access to real-time pixel postbacks, personalized HTML5 banners, landing page customization APIs, and smart promo widgets.'
  }
];

export const HIGHLIGHTS = [
  { unit: 'Payout Speed', value: '24H-48H', sub: 'Fully automated weekly intervals' },
  { unit: 'Cookie Lifetime', value: '30 Days', sub: 'Session-persistent smart attribution' },
  { unit: 'RevShare Ceiling', value: 'Up to 45%', sub: 'No hidden caps or volume-frictions' },
  { unit: 'Zero Carryover', value: 'No Negative', sub: 'Fresh start at the beginning of each moon' }
];
