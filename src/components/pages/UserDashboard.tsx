import { Link } from "react-router-dom";
import {
  Camera,
  MapPin,
  Bell,
  ChevronRight,
  Calendar,
  User,
  BookOpen,
  TrendingUp,
  Shield,
  Clock,
  Activity,
  LogOut,
  Settings,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const recentAnalyses = [
  {
    id: 1,
    condition: "Tinea Versicolor",
    confidence: 87,
    date: "Jan 15, 2025",
    severity: "Mild",
    severityColor: "bg-green-50 text-green-600 border border-green-200",
    bodyPart: "Back",
  },
  {
    id: 2,
    condition: "Acne Vulgaris",
    confidence: 72,
    date: "Jan 10, 2025",
    severity: "Moderate",
    severityColor: "bg-amber-50 text-amber-600 border border-amber-200",
    bodyPart: "Face",
  },
  {
    id: 3,
    condition: "Melasma",
    confidence: 65,
    date: "Dec 28, 2024",
    severity: "Mild",
    severityColor: "bg-green-50 text-green-600 border border-green-200",
    bodyPart: "Cheeks",
  },
];

const notifications = [
  {
    id: 1,
    text: "Your scan result for Tinea Versicolor is ready",
    time: "2 hours ago",
    icon: Activity,
  },
  {
    id: 2,
    text: "New verified clinic near you: SkinMD Dermatology",
    time: "1 day ago",
    icon: MapPin,
  },
  {
    id: 3,
    text: "DERMAI updated with 5 new skin conditions",
    time: "3 days ago",
    icon: BookOpen,
  },
];

const skinTips = [
  {
    title: "Daily Sunscreen",
    desc: "Apply SPF 30+ sunscreen daily, even on cloudy days in Cebu.",
    icon: Shield,
  },
  {
    title: "Stay Hydrated",
    desc: "Drink 8+ glasses of water daily for healthy skin.",
    icon: TrendingUp,
  },
];

const cebuDistricts = [
  { name: "Cebu City", count: 4821, x: 48, y: 42 },
  { name: "Mandaue", count: 1523, x: 52, y: 35 },
  { name: "Lapu-Lapu", count: 987, x: 62, y: 40 },
  { name: "Talisay", count: 743, x: 46, y: 52 },
  { name: "Minglanilla", count: 412, x: 44, y: 58 },
  { name: "Consolacion", count: 356, x: 50, y: 28 },
  { name: "Liloan", count: 289, x: 55, y: 24 },
  { name: "Naga", count: 198, x: 42, y: 64 },
  { name: "Danao", count: 167, x: 56, y: 16 },
  { name: "Carcar", count: 143, x: 40, y: 70 },
];

export default function UserDashboard() {
  const [activeNotifTab, setActiveNotifTab] = useState<"all" | "unread">("all");
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50/80">
      {/* Dashboard Top Bar */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-magenta-500 flex items-center justify-center text-white text-sm font-bold">
                M
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Maria Santos</p>
                <p className="text-[11px] text-gray-400">Cebu City</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search conditions..."
                  className="pl-9 pr-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-magenta-400 focus:ring-2 focus:ring-magenta-500/10 w-56 transition-all"
                />
              </div>
              <button className="relative p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-500" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-magenta-500 rounded-full" />
              </button>
              <button className="p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <Settings className="w-5 h-5 text-gray-500" />
              </button>
              <Link
                to="/"
                className="p-2.5 rounded-xl hover:bg-red-50 transition-colors text-gray-400 hover:text-red-500"
              >
                <LogOut className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
            Good morning, Maria! 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Here's your skin health overview — stay informed, stay healthy.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Scans", value: "12", icon: Camera, color: "text-magenta-500 bg-magenta-50" },
            { label: "Conditions Found", value: "5", icon: Activity, color: "text-blue-500 bg-blue-50" },
            { label: "Clinics Saved", value: "3", icon: MapPin, color: "text-emerald-500 bg-emerald-50" },
            { label: "Last Scan", value: "2d ago", icon: Clock, color: "text-amber-500 bg-amber-50" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all hover:shadow-sm"
            >
              <div className={`w-9 h-9 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <p className="text-xl font-display font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Link
              to="/scan"
              className="group flex items-center gap-5 bg-gradient-to-r from-magenta-500 to-magenta-600 rounded-2xl p-6 text-white hover:shadow-lg hover:shadow-magenta-500/20 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <Camera className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-0.5">Scan Your Skin</h3>
                <p className="text-magenta-100 text-sm">AI-powered analysis in seconds</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/60 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Link
              to="/clinics"
              className="group flex items-center gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:border-magenta-200 hover:shadow-sm transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-magenta-50 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <MapPin className="w-7 h-7 text-magenta-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg text-gray-900 mb-0.5">Find a Clinic</h3>
                <p className="text-gray-400 text-sm">Verified dermatologists near you</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:translate-x-1 group-hover:text-magenta-400 transition-all" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Analyses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 pt-5 pb-4">
                <h2 className="font-display font-bold text-gray-900">Recent Analyses</h2>
                <a href="#" className="text-xs text-magenta-500 font-semibold flex items-center gap-1 hover:text-magenta-600 transition-colors">
                  View All <ChevronRight className="w-3 h-3" />
                </a>
              </div>
              <div className="px-6 pb-5 space-y-3">
                {recentAnalyses.map((analysis, i) => (
                  <motion.div
                    key={analysis.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.08 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50/70 hover:bg-gray-50 transition-colors group cursor-pointer"
                  >
                    <div className="relative w-12 h-12 shrink-0">
                      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-gray-200"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <path
                          className="text-magenta-500"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeDasharray={`${analysis.confidence}, 100`}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-gray-700">
                        {analysis.confidence}%
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 text-sm truncate">{analysis.condition}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${analysis.severityColor}`}>
                          {analysis.severity}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {analysis.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" /> {analysis.bodyPart}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-magenta-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Cebu Skin Analysis Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 pt-5 pb-4">
                <div>
                  <h2 className="font-display font-bold text-gray-900">Cebu Skin Analysis Map</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Community skin analysis data across Cebu</p>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full bg-magenta-50 text-magenta-600 font-semibold">Live Data</span>
              </div>
              <div className="px-6 pb-6">
                <div className="relative bg-gray-50 rounded-2xl overflow-hidden h-[320px] border border-gray-100">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.05))" }}>
                    <path
                      d="M 52 5 C 54 8, 57 12, 58 18 C 59 22, 57 26, 56 30 C 55 34, 54 36, 53 38 C 52 40, 54 42, 55 44 C 56 46, 58 44, 60 42 C 62 40, 65 38, 66 40 C 67 42, 64 44, 62 46 C 60 48, 56 48, 54 48 C 52 48, 50 50, 49 52 C 48 54, 48 56, 47 58 C 46 60, 46 62, 45 64 C 44 66, 43 68, 42 70 C 41 72, 40 74, 39 76 C 38 78, 37 80, 36 82 C 35 84, 34 86, 35 88 C 36 90, 38 90, 39 88 C 40 86, 41 84, 42 82 C 43 80, 44 78, 44 76 C 44 74, 45 72, 46 70 C 47 68, 48 66, 48 64 C 48 62, 49 60, 50 58 C 51 56, 52 54, 52 52 C 52 50, 53 48, 55 46 C 57 44, 56 42, 55 40 C 54 38, 55 36, 56 34 C 57 32, 58 28, 57 24 C 56 20, 55 16, 54 12 C 53 8, 52 6, 52 5Z"
                      fill="#f3f4f6"
                      stroke="#e5e7eb"
                      strokeWidth="0.5"
                    />
                    <ellipse cx="64" cy="42" rx="5" ry="2.5" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="0.5" />
                  </svg>
                  {cebuDistricts.map((district) => {
                    const isHovered = hoveredDistrict === district.name;
                    const size = Math.min(Math.max(district.count / 300, 1), 3.5);
                    return (
                      <div
                        key={district.name}
                        className="absolute cursor-pointer"
                        style={{ left: `${district.x}%`, top: `${district.y}%`, transform: "translate(-50%, -50%)", zIndex: isHovered ? 30 : 10 }}
                        onMouseEnter={() => setHoveredDistrict(district.name)}
                        onMouseLeave={() => setHoveredDistrict(null)}
                      >
                        <div
                          className="absolute inset-0 rounded-full bg-magenta-400 opacity-20 animate-ping"
                          style={{ width: `${12 * size}px`, height: `${12 * size}px`, left: `${-(12 * size - 10 * size) / 2}px`, top: `${-(12 * size - 10 * size) / 2}px`, animationDuration: "2s" }}
                        />
                        <div
                          className={`rounded-full border-2 border-white shadow-md transition-all ${isHovered ? "bg-magenta-600 scale-125" : "bg-magenta-500"}`}
                          style={{ width: `${10 * size}px`, height: `${10 * size}px` }}
                        />
                        {isHovered && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 whitespace-nowrap z-40">
                            <p className="text-xs font-bold text-gray-900">{district.name}</p>
                            <p className="text-[10px] text-gray-400">{district.count.toLocaleString()} analyses</p>
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-r border-b border-gray-100 rotate-45 -mt-1" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Analysis Density</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-magenta-300" /><span className="text-[9px] text-gray-400">Low</span></div>
                      <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-magenta-400" /><span className="text-[9px] text-gray-400">Med</span></div>
                      <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full bg-magenta-600" /><span className="text-[9px] text-gray-400">High</span></div>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 border border-gray-100">
                    <p className="text-lg font-display font-bold text-magenta-600">{cebuDistricts.reduce((a, b) => a + b.count, 0).toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400">Total analyses in Cebu</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Skin Tips */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skinTips.map((tip) => (
                <div key={tip.title} className="bg-white rounded-2xl p-5 border border-gray-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta-50 flex items-center justify-center shrink-0">
                    <tip.icon className="w-5 h-5 text-magenta-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-0.5">{tip.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <div className="px-5 pt-5 pb-3">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display font-bold text-gray-900 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-magenta-500" />
                    Notifications
                  </h2>
                  <span className="w-5 h-5 rounded-full bg-magenta-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {notifications.length}
                  </span>
                </div>
                <div className="flex gap-1">
                  {(["all", "unread"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveNotifTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${activeNotifTab === tab ? "bg-magenta-50 text-magenta-600" : "text-gray-400 hover:text-gray-600"}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="px-5 pb-5 space-y-2">
                {notifications.map((notif, i) => {
                  const Icon = notif.icon;
                  return (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-magenta-50 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-magenta-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-700 leading-relaxed line-clamp-2 group-hover:text-gray-900">{notif.text}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{notif.time}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-display font-bold text-gray-900 text-sm mb-3">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: "Skin Library", path: "/library", icon: BookOpen, color: "bg-blue-50 text-blue-500" },
                  { label: "Find Clinics", path: "/clinics", icon: MapPin, color: "bg-emerald-50 text-emerald-500" },
                  { label: "New Scan", path: "/scan", icon: Camera, color: "bg-magenta-50 text-magenta-500" },
                ].map((link) => (
                  <Link key={link.path} to={link.path} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className={`w-8 h-8 rounded-lg ${link.color} flex items-center justify-center`}>
                      <link.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900">{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300 ml-auto group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Health Reminder */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-magenta-50 to-pink-50 rounded-2xl border border-magenta-100 p-5">
              <p className="text-xs font-semibold text-magenta-600 mb-1">⚕️ Reminder</p>
              <p className="text-xs text-magenta-500 leading-relaxed">
                DERMAI provides AI-assisted analysis only. Always consult a licensed dermatologist for proper diagnosis and treatment.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
