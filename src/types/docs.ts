export interface DocTocItem {
  id: string;
  title: string;
  level: 2 | 3;
}

export interface TableColumnData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ComparisonPair {
  literary: string;
  spoken: string;
  note: string;
}

export interface FormulaItem {
  parts: string[];
  result: string;
  meaning: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  example?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VerseWordToken {
  form: string;
  split?: string;
  root: string;
  grammar: string;
  meaning: string;
  spoken: string;
}

export interface ClassicVerse {
  id: string;
  collection:
    | 'திருக்குறள்'
    | 'புறநானூறு'
    | 'குறுந்தொகை'
    | 'நற்றிணை'
    | 'ஐங்குறுநூறு'
    | 'கலித்தொகை'
    | 'அகநானூறு'
    | 'பதிற்றுப்பத்து'
    | 'பரிபாடல்'
    | 'பத்துப்பாட்டு'
    | 'நாலடியார்'
    | 'பழமொழி நானூறு'
    | 'சிலப்பதிகாரம்'
    | 'மூதுரை'
    | 'தொல்காப்பியம்';
  reference: string;
  author: string;
  lines: string[];
  summary: string;
  spokenTranslation: string;
  grammarHint: string;
  words: VerseWordToken[];
}

export interface WordBreakerExample {
  id: string;
  category: 'திருக்குறள்' | 'புறநானூறு' | 'சங்க இலக்கியம்' | 'பொது';
  joined: string;
  parts: { text: string; role: string }[];
  rule: string;
  meaning: string;
}

export interface GlossaryEntry {
  word: string;
  meaning: string;
  category: 'இயற்கை' | 'மனிதர்' | 'வீரம்' | 'உணர்வு' | 'செயல்' | 'அறம்';
  example: string;
  source: string;
}

export type DocBlock =
  | { type: 'hero-image'; src: string; alt: string; caption?: string }
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'analogy'; title: string; text: string }
  | { type: 'callout'; title: string; text: string; tone?: 'info' | 'tip' | 'key' }
  | { type: 'list'; items: { lead?: string; text: string }[] }
  | { type: 'table'; data: TableColumnData }
  | { type: 'comparison'; title?: string; pairs: ComparisonPair[] }
  | { type: 'formula-grid'; title?: string; items: FormulaItem[] }
  | { type: 'steps'; items: StepItem[] }
  | { type: 'verse-card'; verseId: string }
  | { type: 'quiz'; quiz: QuizQuestion }
  | { type: 'quick-links'; items: { pageId: string; title: string; description: string }[] }
  | { type: 'ainthinai-explorer' }
  | { type: 'word-breaker-lab' }
  | { type: 'glossary-explorer' };

export interface DocPage {
  id: string;
  groupId: string;
  groupTitle: string;
  title: string;
  shortTitle: string;
  description: string;
  readTime: string;
  blocks: DocBlock[];
}

export interface NavGroup {
  id: string;
  title: string;
  pages: DocPage[];
}
