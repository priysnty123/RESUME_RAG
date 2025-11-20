export interface AnalysisResult {
  score: number;
  strengths: string[];
  gaps: string[];
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}