"use client";

import { useState, useEffect, useRef } from "react";
import type { Report } from "@/lib/types";
import { analyzeReport, fetchReports, deleteReport } from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import HeroCard from "@/components/HeroCard";
import UploadBox from "@/components/UploadBox";
import ResultCard from "@/components/ResultCard";
import RightPanel from "@/components/RightPanel";
import { ResultSkeleton } from "@/components/LoadingSkeleton";

export default function Dashboard() {
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLoadingReports, setIsLoadingReports] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const uploadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    try {
      const data = await fetchReports();
      setReports(data);
    } catch {
      // Reports list fetch is non-critical
    } finally {
      setIsLoadingReports(false);
    }
  }

  async function handleSubmit(file: File | null, text: string, age: string) {
    setIsAnalyzing(true);
    setError(null);
    setSelectedReport(null);
    try {
      const result = await analyzeReport(file, text, age);
      setSelectedReport(result);
      setReports((prev) => [result, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleDelete(report: Report) {
    const prevReports = reports;
    const prevSelected = selectedReport;
    // Optimistic update — revert if the request fails.
    setReports((rs) => rs.filter((r) => r._id !== report._id));
    if (selectedReport?._id === report._id) {
      setSelectedReport(null);
    }
    try {
      await deleteReport(report._id);
    } catch (err) {
      setReports(prevReports);
      setSelectedReport(prevSelected);
      setError(err instanceof Error ? err.message : "Failed to delete report.");
    }
  }

  function scrollToUpload() {
    uploadRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-12 gap-4 p-4 max-w-[1440px] mx-auto min-h-screen">
        {/* Sidebar */}
        <div className="col-span-1">
          <div className="sticky top-4">
            <Sidebar />
          </div>
        </div>

        {/* Main Content */}
        <main className="col-span-8 space-y-4">
          <HeroCard onAnalyzeClick={scrollToUpload} reportCount={reports.length} />

          <div ref={uploadRef}>
            <UploadBox onSubmit={handleSubmit} isLoading={isAnalyzing} />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
              <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-red-800">Analysis Failed</p>
                <p className="text-sm text-red-600 mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Loading state */}
          {isAnalyzing && <ResultSkeleton />}

          {/* Results */}
          {selectedReport && !isAnalyzing && <ResultCard report={selectedReport} />}
        </main>

        {/* Right Panel */}
        <RightPanel
          reports={reports}
          onSelectReport={setSelectedReport}
          onDeleteReport={handleDelete}
          selectedReportId={selectedReport?._id}
          isLoading={isLoadingReports}
        />
      </div>
    </div>
  );
}
