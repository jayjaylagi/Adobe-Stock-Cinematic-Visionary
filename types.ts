
export interface AnalysisResult {
  keyword: string;
  demandPotential: string;
  demandType: string;
  marketInsight: string;
  targetBuyer: string;
  useCase: string;
  recommendedFormat: string;
  formatReason: string;
  competitionLevel: string;
  competitionNotes: string;
  cinematicPotential: string;
  cinematicReason: string;
  status: 'LAYAK PRODUKSI' | 'TIDAK LAYAK';
  conclusion: string;
  solution: string; // Field baru untuk solusi/revisi
}

export interface VideoPrompt {
  subject: string;
  movement: string;
  environment: string;
  lighting: string;
  camera_angle: string;
  camera_movement: string;
  style: 'cinematic' | 'documentary';
}

export type AppStep = 'IDLE' | 'ANALYSIS' | 'PROMPT_GEN';
