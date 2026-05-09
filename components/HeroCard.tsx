"use client";

interface HeroCardProps {
  onAnalyzeClick: () => void;
  reportCount: number;
}

export default function HeroCard({ onAnalyzeClick, reportCount }: HeroCardProps) {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-8 text-white shadow-md relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />

      <div className="relative z-10">
        <p className="text-blue-100 text-sm font-medium mb-1">Welcome back</p>
        <h1 className="text-2xl font-bold mb-2">AI Medical Report Simplifier</h1>
        <p className="text-blue-100 text-sm max-w-md mb-6">
          Upload your medical reports and get clear, patient-friendly explanations powered by AI.
          {reportCount > 0 && ` You have ${reportCount} report${reportCount > 1 ? "s" : ""} analyzed.`}
        </p>
        <button
          onClick={onAnalyzeClick}
          className="bg-white text-blue-600 font-semibold px-6 py-2.5 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
        >
          Analyze Report
        </button>
      </div>
    </div>
  );
}
