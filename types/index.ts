export interface Agent {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface AnalysisState {
  url: string;
  screenshot?: string;
  vision?: VisionAnalysis;
  research?: ResearchData;
  positioning?: PositioningAnalysis;
  critique?: CritiqueAnalysis;
  advocate?: AdvocateResponse;
  synthesis?: SynthesisReport;
  strategy?: StrategyRecommendations;
  generative?: GenerativeOutput;
}

export interface VisionAnalysis {
  layout: string;
  hierarchy: string;
  colorScheme: string;
  typography: string;
  cta: string;
  frictionPoints: string[];
  strengths: string[];
  weaknesses: string[];
}

export interface ResearchData {
  companyInfo: string;
  competitors: string[];
  funding?: string;
  reviews?: string;
  marketPosition: string;
}

export interface PositioningAnalysis {
  valueProposition: string;
  targetAudience: string;
  messaging: string;
  differentiation: string;
  weakPoints: string[];
}

export interface CritiqueAnalysis {
  summary: string;
  keyFindings: string[];
  opportunities: string[];
  threats: string[];
}

export interface AdvocateResponse {
  challenges: string[];
  counterpoints: string[];
  risksOfRecommendations: string[];
}

export interface SynthesisReport {
  resolvedFindings: string[];
  confidenceScores: Record<string, number>;
  uncertainties: string[];
}

export interface StrategyRecommendations {
  immediate: string[];
  shortTerm: string[];
  longTerm: string[];
  prioritization: string;
}

export interface GenerativeOutput {
  ctaSuggestions?: string[];
  wireframeSvg?: string;
  messagingAlternatives?: string[];
}

export interface FinalReport {
  url: string;
  timestamp: string;
  screenshot: string;
  vision: VisionAnalysis;
  research: ResearchData;
  positioning: PositioningAnalysis;
  critique: CritiqueAnalysis;
  advocate: AdvocateResponse;
  synthesis: SynthesisReport;
  strategy: StrategyRecommendations;
  generative: GenerativeOutput;
}
