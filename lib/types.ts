export interface KeyFinding {
  name: string;
  status: "Normal" | "Slightly High" | "Slightly Low" | "Concerning";
  value: string;
}

export interface Report {
  _id: string;
  reportText: string;
  patientAge?: string | null;
  summary: string[];
  keyFindings: KeyFinding[];
  meaning: string;
  nextSteps: string[];
  riskLevel: "Low" | "Moderate" | "High";
  createdAt: string;
}
