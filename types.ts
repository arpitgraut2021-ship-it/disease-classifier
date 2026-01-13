
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ClassificationResult {
  id: string;
  timestamp: number;
  diseaseName: string;
  confidence: number;
  description: string;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  recommendations: string[];
  imageUrl: string;
}

export interface AnalysisResponse {
  isValidSkinImage: boolean;
  diseaseName?: string;
  confidence?: number;
  description?: string;
  severity?: 'Low' | 'Moderate' | 'High' | 'Critical';
  recommendations?: string[];
  rejectionReason?: string;
}

export enum AppState {
  LOGIN,
  DASHBOARD,
  SCANNING,
  RESULT,
  HISTORY
}
