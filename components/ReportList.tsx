"use client";

import type { Report } from "@/lib/types";
import StatusBadge from "./StatusBadge";

interface ReportListProps {
  reports: Report[];
  onSelect: (report: Report) => void;
  onDelete?: (report: Report) => void;
  selectedId?: string;
}

export default function ReportList({ reports, onSelect, onDelete, selectedId }: ReportListProps) {
  if (reports.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-sm">No reports yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {reports.map((report) => {
        const date = new Date(report.createdAt);
        const preview = report.summary[0]?.slice(0, 60) || report.reportText.slice(0, 60);
        const isSelected = selectedId === report._id;
        return (
          <div
            key={report._id}
            className={`group relative w-full rounded-xl transition-all duration-200 ${
              isSelected
                ? "bg-blue-50 border border-blue-200 shadow-sm"
                : "bg-white border border-gray-100 hover:bg-gray-50 hover:border-gray-200"
            }`}
          >
            <button
              onClick={() => onSelect(report)}
              className="w-full text-left p-3 pr-10"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-sm font-medium text-gray-800 truncate flex-1">
                  {preview}...
                </p>
                <StatusBadge status={report.riskLevel} />
              </div>
              <p className="text-xs text-gray-400">
                {date.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </button>
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm("Delete this report? This cannot be undone.")) {
                    onDelete(report);
                  }
                }}
                aria-label="Delete report"
                className="absolute top-2 right-2 p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
                </svg>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
