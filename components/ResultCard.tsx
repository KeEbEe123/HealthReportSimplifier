"use client";

import type { Report } from "@/lib/types";
import StatusBadge from "./StatusBadge";

interface ResultCardProps {
  report: Report;
}

export default function ResultCard({ report }: ResultCardProps) {
  return (
    <div className="space-y-4">
      {/* Risk Level Banner */}
      <div className={`rounded-2xl p-5 shadow-md transition-shadow hover:shadow-lg ${
        report.riskLevel === "High"
          ? "bg-gradient-to-r from-red-500 to-red-600 text-white"
          : report.riskLevel === "Moderate"
            ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900"
            : "bg-gradient-to-r from-green-400 to-green-500 text-white"
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium opacity-80">Overall Risk Level</p>
            <p className="text-2xl font-bold">{report.riskLevel}</p>
          </div>
          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
            {report.riskLevel === "High" ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl shadow-md p-6 transition-shadow hover:shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Simple Summary
        </h3>
        <ul className="space-y-2">
          {report.summary.map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* Key Findings */}
      <div className="bg-white rounded-2xl shadow-md p-6 transition-shadow hover:shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Key Findings
        </h3>
        <div className="space-y-3">
          {report.keyFindings.map((finding, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">{finding.name}</p>
                <p className="text-xs text-gray-500">{finding.value}</p>
              </div>
              <StatusBadge status={finding.status} />
            </div>
          ))}
        </div>
      </div>

      {/* What It Means */}
      <div className="bg-white rounded-2xl shadow-md p-6 transition-shadow hover:shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          What It Means
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">{report.meaning}</p>
      </div>

      {/* Next Steps */}
      <div className="bg-white rounded-2xl shadow-md p-6 transition-shadow hover:shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          Next Steps
        </h3>
        <ul className="space-y-2">
          {report.nextSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-semibold shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <p className="text-sm text-amber-800">
          <strong>Disclaimer:</strong> This is not a medical diagnosis. Consult a doctor for professional medical advice.
        </p>
      </div>
    </div>
  );
}
