export type Lang = 'tr' | 'en';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface InterviewChapter {
  time: string;
  label: LocalizedText;
}

export interface TranscriptLine {
  time: string;
  seconds: number;
  text: string;
}

export interface Interview {
  id: string;
  departmentId: string;
  facultyId: string;
  professorName: string;
  professorTitle: LocalizedText;
  researchFocus: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  duration: string;
  youtubeId: string;
  localVideoUrl?: string;
  localAudioUrl?: string;
  posterUrl?: string;
  captionsUrl?: string;
  isVertical?: boolean;
  transcript?: TranscriptLine[];
  topics: LocalizedText[];
  chapters: InterviewChapter[];
  recordedDate: string;
  isPlaceholder?: boolean;
}

export interface Department {
  id: string;
  facultyId: string;
  code: string;
  name: LocalizedText;
  tagline: LocalizedText;
  language: LocalizedText;
  highlights: LocalizedText[];
}

export interface Faculty {
  id: string;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  accent: string;
}

export type UserRole = 'prospective' | 'student' | 'alumni';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  createdAt: string;
}

export interface Reply {
  id: string;
  authorId: string;
  author: Pick<User, 'id' | 'name' | 'role' | 'department'>;
  body: string;
  createdAt: string;
}

export interface Question {
  id: string;
  facultyId: string;
  departmentId: string;
  interviewId: string | null;
  title: string;
  body: string;
  authorId: string;
  author: Pick<User, 'id' | 'name' | 'role' | 'department'>;
  createdAt: string;
  upvoteCount: number;
  hasUpvoted: boolean;
  replies: Reply[];
}
