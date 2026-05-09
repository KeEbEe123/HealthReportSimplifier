import type { Report } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function analyzeReport(
  file: File | null,
  text: string,
  patientAge: string
): Promise<Report> {
  const formData = new FormData();
  if (file) {
    formData.append("file", file);
  }
  if (text) {
    formData.append("text", text);
  }
  if (patientAge) {
    formData.append("patientAge", patientAge);
  }

  const res = await fetch(`${API_BASE}/analyze-report`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || `Server error: ${res.status}`);
  }

  return res.json();
}

export async function fetchReports(): Promise<Report[]> {
  const res = await fetch(`${API_BASE}/reports`);
  if (!res.ok) {
    throw new Error("Failed to fetch reports");
  }
  return res.json();
}

export async function deleteReport(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/reports/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    throw new Error("Failed to delete report");
  }
}

export async function fetchReport(id: string): Promise<Report> {
  const res = await fetch(`${API_BASE}/reports/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch report");
  }
  return res.json();
}
