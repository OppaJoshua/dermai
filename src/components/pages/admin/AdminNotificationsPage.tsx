import { useMemo, useState } from "react";
import { Bell, CheckCircle2, Filter, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

type AdminNotification = {
  id: string;
  type: "clinic-approved" | "clinic-rejected";
  clinicName: string;
  message: string;
  timestamp: string;
};

type FilterType = "all" | "clinic-approved" | "clinic-rejected";

const seedAlerts = [
  {
    id: "seed-1",
    title: "Low confidence analysis detected",
    text: "Analysis confidence dropped below 60% on a recent scan.",
    level: "warning",
  },
  {
    id: "seed-2",
    title: "Possible low-quality image",
    text: "A newly uploaded image may be blurry and needs review.",
    level: "warning",
  },
];

export default function AdminNotificationsPage() {
  const [filter, setFilter] = useState<FilterType>("all");

  const notifications = useMemo<AdminNotification[]>(() => {
    try {
      const raw = localStorage.getItem("dermai_admin_notifications");
      return raw ? (JSON.parse(raw) as AdminNotification[]) : [];
    } catch {
      return [];
    }
  }, []);

  const filtered = notifications.filter((n) => filter === "all" || n.type === filter);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-900">Notifications</h1>
        <p className="text-sm text-gray-400 mt-0.5">Clinic approval/rejection and quality alerts</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-magenta-500" />
          <p className="text-sm font-semibold text-gray-800">Filter</p>
        </div>
        <div className="flex gap-2">
          {([
            { key: "all", label: "All" },
            { key: "clinic-approved", label: "Approved" },
            { key: "clinic-rejected", label: "Rejected" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                filter === tab.key
                  ? "bg-magenta-500 text-white"
                  : "bg-magenta-50 text-magenta-700 hover:bg-magenta-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {filtered.length === 0 && (
          <div className="bg-white border border-dashed border-magenta-200 rounded-2xl p-8 text-center">
            <Bell className="w-8 h-8 text-magenta-300 mx-auto mb-2" />
            <p className="text-sm text-magenta-500">No notifications found.</p>
          </div>
        )}

        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="bg-white border border-magenta-100 rounded-2xl p-4"
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  item.type === "clinic-approved"
                    ? "bg-green-100"
                    : "bg-red-100"
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 ${
                    item.type === "clinic-approved" ? "text-green-700" : "text-red-700"
                  }`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{item.clinicName}</p>
                <p className="text-xs text-gray-600 mt-0.5">{item.message}</p>
                <p className="text-[11px] text-gray-400 mt-1.5">{new Date(item.timestamp).toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-3 inline-flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" /> System Quality Alerts
        </h2>
        <div className="space-y-2">
          {seedAlerts.map((alert) => (
            <div key={alert.id} className="rounded-xl bg-amber-50 border border-amber-100 px-3 py-2.5">
              <p className="text-xs font-semibold text-amber-800">{alert.title}</p>
              <p className="text-xs text-amber-700 mt-0.5">{alert.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
