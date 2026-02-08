
export interface TimelineItem {
  time: string;
  activity: string;
  description: string;
  cost?: string;
  tags?: string[];
  links?: { label: string; url: string; type: 'map' | 'link' }[];
  alert?: {
    title: string;
    content: string;
    type: 'warning' | 'info';
  };
}

export interface DayPlan {
  id: number;
  title: string;
  date: string;
  dayOfWeek: string;
  isOpen?: boolean;
  timeline: TimelineItem[];
}

export interface Phrase {
  jp: string;
  romaji: string;
  cn: string;
}

export interface PhraseCategory {
  category: string;
  icon: string;
  phrases: Phrase[];
}
