"use client";

import { useState } from "react";
import type { Report } from "@/lib/types";
import ReportList from "./ReportList";
import { ReportListSkeleton } from "./LoadingSkeleton";

interface RightPanelProps {
  reports: Report[];
  onSelectReport: (report: Report) => void;
  onDeleteReport?: (report: Report) => void;
  selectedReportId?: string;
  isLoading: boolean;
}

export default function RightPanel({ reports, onSelectReport, onDeleteReport, selectedReportId, isLoading }: RightPanelProps) {
  const today = new Date();
  const [displayMonth] = useState(today);

  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  // Dates that have reports
  const reportDates = new Set(
    reports.map((r) => {
      const d = new Date(r.createdAt);
      return d.getFullYear() === year && d.getMonth() === month ? d.getDate() : null;
    }).filter(Boolean)
  );

  return (
    <aside className="col-span-3 space-y-4">
      {/* Mini Calendar */}
      <div className="bg-white rounded-2xl shadow-md p-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">
          {displayMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h3>
        <div className="grid grid-cols-7 gap-1 text-center">
          {dayNames.map((d) => (
            <span key={d} className="text-xs text-gray-400 font-medium py-1">{d}</span>
          ))}
          {Array.from({ length: firstDay }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const hasReport = reportDates.has(day);
            return (
              <span
                key={day}
                className={`text-xs py-1.5 rounded-lg relative ${
                  isToday
                    ? "bg-blue-500 text-white font-semibold"
                    : "text-gray-600"
                }`}
              >
                {day}
                {hasReport && !isToday && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-400" />
                )}
              </span>
            );
          })}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-2xl shadow-md p-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Recent Reports</h3>
        {isLoading ? (
          <ReportListSkeleton />
        ) : (
          <ReportList
            reports={reports.slice(0, 5)}
            onSelect={onSelectReport}
            onDelete={onDeleteReport}
            selectedId={selectedReportId}
          />
        )}
      </div>
    </aside>
  );
}
