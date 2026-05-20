export interface Persona {
  id: string;
  name: string;
  role: string;
  sentiment: 'loved' | 'meh' | 'bounced';
  reaction: string;
}

export interface SimulationDNA {
  problem: string;
  solution: string;
  novelty: string;
  risk: string;
}

export interface SimulationStats {
  retention: number;
  rageQuits: number;
  fans: number;
  confused: number;
  wouldPay: number;
  wouldShare: number;
}

export interface SimulationReport {
  landed: string[];
  killed: string[];
  getsIt: string[];
  bounced: string[];
  verdict: string;
  category: string;
}

export interface SimulationResult {
  dna: SimulationDNA;
  stats: SimulationStats;
  personas: Persona[];
  report: SimulationReport;
}

export interface PivotSuggestion {
  title: string;
  description: string;
  targetAudience: string;
  tradeoff: string;
}

export interface MarketSize {
  tam: { size: string; description: string };
  sam: { size: string; description: string };
  som: { size: string; description: string };
  confidence: 'low' | 'medium' | 'high';
  note: string;
}

export interface Headline {
  headline: string;
  subheadline: string;
  cta: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}
