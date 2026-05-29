export interface User {
  id: string;
  email: string;
  name: string;
  role: "student" | "academic" | "admin";
  createdScans: number;
  plan: "Free" | "Pro" | "Institution";
  subscriptionStatus: string;
}

export interface MatchSection {
  text: string;
  matchedText?: string;
  similarity: number;
  source: string;
  sourceTitle: string;
  aiProbability: number;
  category: "Copy-Paste" | "Paraphrased" | "AI Assisted";
}

export interface EmotionalTone {
  tone: string;
  scores: { label: string; value: number }[];
}

export interface Fingerprint {
  rhythmScore: number;
  lexicalDiversity: number;
  syntacticComplexity: number;
  vocabularyStyle: string;
}

export interface ScanReport {
  id: string;
  userId: string;
  title: string;
  content: string;
  timestamp: string;
  overallSimilarityScore: number;
  aiGeneratedProbability: number;
  academicHonestyScore: number;
  rewriteSuspicionIndex: number;
  citationVerification: string;
  emotionalTone: EmotionalTone;
  matchSections: MatchSection[];
  fingerprint: Fingerprint;
  isSimulated?: boolean;
}

export interface AdminStats {
  totalUsers: number;
  totalScans: number;
  activeScansToday: number;
  systemLoad: string;
  averagePlagiarismScore: number;
  averageAIScore: number;
  subscribersDistribution: { name: string; value: number }[];
  abuseIncidents: number;
  recentScansFeed: {
    id: string;
    title: string;
    userEmail: string;
    similarity: number;
    aiScore: number;
    timestamp: string;
  }[];
}
