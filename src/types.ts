export interface CasinoBrand {
  id: string;
  name: string;
  logo: string;
  revShare: string;
  cpa: string;
  rating: number;
  badge: string;
  conversionRate: string;
  description: string;
  color: string;
}

export interface PartnerFaq {
  id: string;
  question: string;
  answer: string;
}

export interface CommissionTier {
  minPlayers: number;
  maxPlayers: number;
  percentage: number;
  tierName: string;
}

export interface ApplicationFormData {
  name: string;
  email: string;
  trafficSource: string;
  channelUrl: string;
  contactMethod: 'Telegram' | 'Skype' | 'Email' | 'Discord';
  contactId: string;
  experience: 'none' | 'junior' | 'pro';
}
