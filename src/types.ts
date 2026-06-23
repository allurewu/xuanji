export interface UserInfo {
  surname: string;
  gender: 'boy' | 'girl' | 'unisex';
  birthDate: string; // YYYY-MM-DD
  birthTime?: string; // HH:MM (optional)
  birthPlace?: string; // City or Region (optional)
  style: 'classical' | 'modern' | 'poetic' | 'intellectual';
}

export interface WuxingDetail {
  element: '金' | '木' | '水' | '火' | '土';
  count: number;
  percentage: number;
  status: '旺' | '相' | '死' | '囚' | '休'; // Strength status
  description: string;
}

export interface BaziResult {
  lunarDate: string; // Lunar date representation
  eightCharacters: {
    year: string;  // e.g. "丙午"
    month: string; // e.g. "甲午"
    day: string;   // e.g. "乙卯"
    hour: string;  // e.g. "丁丑"
  };
  wuxingDistribution: WuxingDetail[];
  strengthAnalysis: {
    strongest: string[];
    weakest: string[];
    analysis: string;
  };
  yongShen: {
    element: '金' | '木' | '水' | '火' | '土';
    reason: string;
    suggestions: string;
  };
}

export interface FiveGridDetail {
  gridName: '天格' | '人格' | '地格' | '外格' | '总格';
  strokes: number;
  meaning: string;
  fortune: '吉' | '大吉' | '半吉' | '凶' | '平';
}

export interface GeneratedName {
  id: string;
  fullName: string;
  lastName: string;
  firstName: string;
  pinyin: string;
  wuxingMatch: ('金' | '木' | '水' | '火' | '土')[]; // Wuxing for each character in first name
  scores: {
    wuxing: number;      // 0-100
    wugeli: number;      // 0-100 (五格数理)
    yinyang: number;      // 0-100 (音律/声调)
    cultural: number;     // 0-100 (文化含义)
    totalScore: number;   // Combined weighted score
  };
  source: {
    book: string;         // e.g., 《诗经·郑风》
    quote: string;        // e.g., "青青子衿，悠悠我心"
    interpretation: string; // Meaning in context
  };
  analysis: string;       // Overall modern explanation and life aspiration
  wugeliDetails: FiveGridDetail[];
  labels: string[];       // e.g., ["高雅", "温婉", "吉水"]
}

export interface NamingReport {
  userInfo: UserInfo;
  bazi: BaziResult;
  names: GeneratedName[];
}

export type ModuleStatus = 'active' | 'coming_soon' | 'beta';

export interface NavModule {
  id: string;
  name: string;
  icon: string;
  status: ModuleStatus;
  category: 'destiny' | 'business' | 'metaphysics' | 'ai';
  categoryLabel: string;
  description: string;
}

