export type Lang = 'en' | 'gu';

export interface Text {
  en: string;
  gu: string;
}

export type Block =
  | { type: 'h'; text: Text }
  | { type: 'p'; text: Text }
  | { type: 'list'; items: Text[] }
  | { type: 'code'; code: string; output?: string }
  | { type: 'tip'; text: Text }
  | { type: 'table'; head: Text[]; rows: Text[][] };

export interface Question {
  q: Text;
  a: Text;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Lesson {
  slug: string;
  title: Text;
  summary: Text;
  difficulty: Difficulty;
  minutes: number;
  blocks: Block[];
  questions: Question[];
}

export interface Level {
  id: string;
  title: Text;
  lessons: Lesson[];
}
