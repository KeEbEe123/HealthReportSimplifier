interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  Normal: "bg-green-50 text-green-700 border-green-200",
  "Slightly High": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Slightly Low": "bg-yellow-50 text-yellow-700 border-yellow-200",
  Concerning: "bg-red-50 text-red-700 border-red-200",
  Low: "bg-green-50 text-green-700 border-green-200",
  Moderate: "bg-yellow-50 text-yellow-700 border-yellow-200",
  High: "bg-red-50 text-red-700 border-red-200",
};

const statusDots: Record<string, string> = {
  Normal: "bg-green-500",
  "Slightly High": "bg-yellow-500",
  "Slightly Low": "bg-yellow-500",
  Concerning: "bg-red-500",
  Low: "bg-green-500",
  Moderate: "bg-yellow-500",
  High: "bg-red-500",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const style = statusStyles[status] || "bg-gray-50 text-gray-700 border-gray-200";
  const dot = statusDots[status] || "bg-gray-500";

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${style}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  );
}
