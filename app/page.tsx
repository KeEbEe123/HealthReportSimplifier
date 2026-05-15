"use client";

import { useState, useEffect, useRef } from "react";
import type { Report } from "@/lib/types";
import { analyzeReport, fetchReports, deleteReport } from "@/lib/api";
import Sidebar, { type NavKey } from "@/components/Sidebar";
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
  const heroRef = useRef<HTMLDivElement>(null);
  const reportsRef = useRef<HTMLElement>(null);
  const [activeNav, setActiveNav] = useState<NavKey>("dashboard");
  const [showSettings, setShowSettings] = useState(false);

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

  function handleNavigate(key: NavKey) {
    setActiveNav(key);
    if (key === "dashboard") {
      heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (key === "upload") {
      uploadRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (key === "reports") {
      reportsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (key === "settings") {
      setShowSettings(true);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-12 gap-4 p-4 max-w-[1440px] mx-auto min-h-screen">
        {/* Sidebar */}
        <div className="col-span-1">
          <div className="sticky top-4">
            <Sidebar active={activeNav} onNavigate={handleNavigate} />
          </div>
        </div>

        {/* Main Content */}
        <main className="col-span-8 space-y-4">
          <div ref={heroRef}>
            <HeroCard onAnalyzeClick={scrollToUpload} reportCount={reports.length} />
          </div>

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
        <aside ref={reportsRef} className="col-span-3">
          <RightPanel
            reports={reports}
            onSelectReport={setSelectedReport}
            onDeleteReport={handleDelete}
            selectedReportId={selectedReport?._id}
            isLoading={isLoadingReports}
          />
        </aside>
      </div>

      {showSettings && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">API endpoint</dt>
                <dd className="text-gray-800 font-mono text-xs truncate">
                  {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Reports stored</dt>
                <dd className="text-gray-800">{reports.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
