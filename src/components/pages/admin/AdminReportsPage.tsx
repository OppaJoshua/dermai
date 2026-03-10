import { useState } from "react";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

const reportTypes = [
  "Skin Analysis Report",
  "Condition Frequency Report",
  "Clinic Records Report",
  "User Activity Report",
];

const sampleData = [
  { id: 1, date: "Jan 15, 2025", type: "Skin Analysis", user: "Maria Santos", result: "Tinea Versicolor", confidence: "87%" },
  { id: 2, date: "Jan 14, 2025", type: "Skin Analysis", user: "Juan Cruz", result: "Acne Vulgaris", confidence: "72%" },
  { id: 3, date: "Jan 13, 2025", type: "Skin Analysis", user: "Ana Reyes", result: "Eczema", confidence: "65%" },
  { id: 4, date: "Jan 12, 2025", type: "Skin Analysis", user: "Pedro Garcia", result: "Melasma", confidence: "91%" },
  { id: 5, date: "Jan 11, 2025", type: "Skin Analysis", user: "Liza Tan", result: "Scabies", confidence: "78%" },
  { id: 6, date: "Jan 10, 2025", type: "Skin Analysis", user: "Carlo Sy", result: "Tinea Versicolor", confidence: "83%" },
];

export default function AdminReportsPage() {
  const [selectedReport, setSelectedReport] = useState(reportTypes[0]);
  const [generated, setGenerated] = useState(false);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-900">
          Reports
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">Generate and export platform reports</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Scans", value: "12,847" },
          { label: "Unique Users", value: "3,291" },
          { label: "Avg Confidence", value: "79.3%" },
          { label: "DOH Referrals", value: "5" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-4 border border-gray-100">
            <p className="text-xl font-display font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {/* Report Type */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5">
              Report Type
            </label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500 appearance-none bg-white"
            >
              {reportTypes.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Date From */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5">
              From
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500"
            />
          </div>

          {/* Date To */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5">
              To
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500"
            />
          </div>
        </div>

        <button
          onClick={() => setGenerated(true)}
          className="px-6 py-2.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-md shadow-magenta-500/20 active:scale-[0.96]"
        >
          Generate Report
        </button>
      </div>

      {/* Results */}
      {generated && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="font-display font-bold text-gray-900">
              {selectedReport}
            </h3>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 transition-colors">
                <Download className="w-3.5 h-3.5" /> Export PDF
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-50 text-green-600 text-xs font-semibold hover:bg-green-100 transition-colors">
                <Download className="w-3.5 h-3.5" /> Export Excel
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">#</th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Date</th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">User</th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Result</th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {sampleData.map((row) => (
                  <tr key={row.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-6 py-3 text-sm text-gray-400">{row.id}</td>
                    <td className="px-6 py-3 text-sm text-gray-500">{row.date}</td>
                    <td className="px-6 py-3 text-sm text-gray-900 font-medium">{row.user}</td>
                    <td className="px-6 py-3 text-sm text-gray-900">{row.result}</td>
                    <td className="px-6 py-3">
                      <span className="font-mono-accent font-semibold text-sm text-magenta-500">
                        {row.confidence}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Showing 1-6 of 247 results
            </p>
            <div className="flex gap-1">
              {[1, 2, 3, "...", 42].map((page, i) => (
                <button
                  key={i}
                  className={cn(
                    "w-8 h-8 rounded-lg text-xs font-medium transition-colors",
                    page === 1
                      ? "bg-magenta-500 text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
