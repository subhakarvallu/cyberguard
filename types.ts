
export type Classification = "Safe" | "Phishing" | "Malicious" | "Suspicious";

export interface AnalysisReport {
  classification: Classification;
  riskScore: number;
  explanation: string;
  detectedFeatures: string[];
}
