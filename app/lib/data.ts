export interface Topic {
  id: string;
  name: string;
  description?: string;
  wordCount: number;
  questionCount: number;
  lastUsed: string;
  isNew: boolean;
  tags: string[];
  category?: 'seasonal' | 'holiday' | 'regular';
}

export interface Vocabulary {
  word: string;
  definition?: string;
  level?: 'BEG' | 'INT' | 'ADV';
}

export interface Question {
  qNum: number;
  qTotal: number;
  text: string;
  vocab: string[];
  hints: Array<{ lvl: 'BEG' | 'INT' | 'ADV'; text: string }>;
  followups: Array<{ num: string; q: string }>;
}

export interface SessionNote {
  ts: string;
  text: string;
  tag: 'win' | 'reteach' | 'story' | 'observation';
}

export interface Session {
  id: string;
  date: string;
  topicId: string;
  notes: SessionNote[];
  attendance: number;
  vocabLearned: string[];
}

// Topics data from the spreadsheet
export const TOPICS: Topic[] = [
  {
    id: 'travel',
    name: 'Travel',
    description: 'Places, destinations, and travel experiences',
    wordCount: 5,
    questionCount: 7,
    lastUsed: '3 days ago',
    isNew: false,
    tags: [],
    category: 'regular',
  },
  {
    id: 'food',
    name: 'Food',
    description: 'Cuisine, cooking, and dining',
    wordCount: 6,
    questionCount: 6,
    lastUsed: '2 weeks ago',
    isNew: false,
    tags: [],
    category: 'regular',
  },
  {
    id: 'childhood',
    name: 'Childhood',
    description: 'Growing up and early memories',
    wordCount: 5,
    questionCount: 7,
    lastUsed: 'new',
    isNew: true,
    tags: [],
    category: 'regular',
  },
  {
    id: 'womensday',
    name: "Women's Day",
    description: 'Celebrating women and gender equality',
    wordCount: 6,
    questionCount: 8,
    lastUsed: '6 weeks ago',
    isNew: false,
    tags: ['holiday'],
    category: 'holiday',
  },
  {
    id: 'love',
    name: 'Love',
    description: 'Relationships and connections',
    wordCount: 4,
    questionCount: 7,
    lastUsed: 'new',
    isNew: true,
    tags: [],
    category: 'regular',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Learning and school experiences',
    wordCount: 6,
    questionCount: 6,
    lastUsed: '1 month ago',
    isNew: false,
    tags: [],
    category: 'regular',
  },
  {
    id: 'music',
    name: 'Music',
    description: 'Songs, instruments, and musicians',
    wordCount: 5,
    questionCount: 5,
    lastUsed: '3 weeks ago',
    isNew: false,
    tags: [],
    category: 'regular',
  },
  {
    id: 'dreams',
    name: 'Dreams',
    description: 'Aspirations and sleep dreams',
    wordCount: 4,
    questionCount: 6,
    lastUsed: 'new',
    isNew: true,
    tags: [],
    category: 'regular',
  },
];

// Sample discussion data for Travel topic
export const TRAVEL_DISCUSSION: Question = {
  qNum: 4,
  qTotal: 7,
  text: "A place you've traveled to that you really enjoyed — what made it special?",
  vocab: ['historic', 'scenery', 'off the beaten path', 'local cuisine', 'fascinating'],
  hints: [
    { lvl: 'BEG', text: '"I went to ___. It was ___."' },
    { lvl: 'INT', text: '"The thing I loved most was…"' },
    { lvl: 'ADV', text: '"What made it special was the contrast between…"' },
  ],
  followups: [
    { num: '4a', q: 'What would you tell a first-time visitor?' },
    { num: '4b', q: 'Would you go back? Why — or why not?' },
    { num: '4c', q: 'Does the memory change with time?' },
  ],
};

export const SAMPLE_NOTES: SessionNote[] = [
  { ts: '7:14', text: 'Selin used "fascinating" — first time tonight.', tag: 'win' },
  { ts: '7:19', text: '"off the beaten path" — confused everyone. Re-teach.', tag: 'reteach' },
  { ts: '7:22', text: 'Mehmet: sabbatical story, 4 min. Let it breathe.', tag: 'story' },
];

export const SAMPLE_FOLLOWUPS = [
  { num: '4a', q: 'What would you tell a first-time visitor?' },
  { num: '4b', q: 'Would you go back? Why — or why not?' },
  { num: '4c', q: 'Does the memory change with time?' },
];

// Default user data
export const DEFAULT_USER = {
  id: 'user1',
  name: 'Facilitator',
  role: 'facilitator' as const,
};

// Sample sessions for history
export const SAMPLE_SESSIONS: Session[] = [
  {
    id: 'session1',
    date: '2024-04-18',
    topicId: 'travel',
    notes: SAMPLE_NOTES,
    attendance: 5,
    vocabLearned: ['fascinating', 'off the beaten path', 'scenery'],
  },
  {
    id: 'session2',
    date: '2024-04-15',
    topicId: 'food',
    notes: [
      { ts: '6:45', text: 'Great energy around traditional recipes', tag: 'observation' },
      { ts: '7:10', text: 'Maria explained her grandmother\'s cooking technique', tag: 'story' },
    ],
    attendance: 6,
    vocabLearned: ['savory', 'ingredient', 'preparation'],
  },
];
