import { useState } from "react";
import {
  Search,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Navigation,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const districts = [
  "All Districts",
  "Cebu City",
  "Mandaue City",
  "Lapu-Lapu City",
  "Talisay City",
  "Consolacion",
  "Liloan",
  "Minglanilla",
];

const clinicsData = [
  {
    id: 1,
    name: "Cebu Skin Institute",
    address: "Mango Ave, Cebu City",
    phone: "(032) 234-5678",
    hours: "Mon-Sat: 8:00 AM - 5:00 PM",
    verified: true,
    district: "Cebu City",
    lat: 10.315,
    lng: 123.885,
  },
  {
    id: 2,
    name: "SkinMD Dermatology Center",
    address: "AS Fortuna St, Mandaue City",
    phone: "(032) 345-6789",
    hours: "Mon-Fri: 9:00 AM - 6:00 PM",
    verified: true,
    district: "Mandaue City",
    lat: 10.333,
    lng: 123.932,
  },
  {
    id: 3,
    name: "DermaPlus Clinic",
    address: "Osmeña Blvd, Cebu City",
    phone: "(032) 456-7890",
    hours: "Mon-Sat: 8:00 AM - 7:00 PM",
    verified: true,
    district: "Cebu City",
    lat: 10.307,
    lng: 123.893,
  },
  {
    id: 4,
    name: "Cebu Dermatology Associates",
    address: "Gov. M. Cuenco Ave, Cebu City",
    phone: "(032) 567-8901",
    hours: "Tue-Sat: 9:00 AM - 5:00 PM",
    verified: false,
    district: "Cebu City",
    lat: 10.32,
    lng: 123.91,
  },
  {
    id: 5,
    name: "Island Skin Care Center",
    address: "ML Quezon National Highway, Lapu-Lapu City",
    phone: "(032) 678-9012",
    hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    verified: false,
    district: "Lapu-Lapu City",
    lat: 10.31,
    lng: 123.953,
  },
  {
    id: 6,
    name: "SkinVita Derma Clinic",
    address: "Talisay City, Cebu",
    phone: "(032) 789-0123",
    hours: "Mon-Sat: 9:00 AM - 6:00 PM",
    verified: true,
    district: "Talisay City",
    lat: 10.246,
    lng: 123.849,
  },
];

type FilterType = "all" | "verified" | "non-verified";

export default function FindClinicsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [selectedClinic, setSelectedClinic] = useState<number | null>(null);

  const filteredClinics = clinicsData.filter((clinic) => {
    const matchesSearch =
      clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "verified" && clinic.verified) ||
      (filter === "non-verified" && !clinic.verified);
    const matchesDistrict =
      selectedDistrict === "All Districts" || clinic.district === selectedDistrict;
    return matchesSearch && matchesFilter && matchesDistrict;
  });

  // Sort verified first
  const sortedClinics = [...filteredClinics].sort((a, b) =>
    a.verified === b.verified ? 0 : a.verified ? -1 : 1
  );

  return (
    <div className="min-h-screen bg-magenta-50 pt-8 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-magenta-900 mb-2">
            Find Derma Clinics in Cebu
          </h1>
          <p className="text-magenta-700/60 text-sm">
            Discover verified dermatology clinics near you
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 flex items-center gap-2 bg-magenta-50 rounded-full px-4 py-2.5">
              <Search className="w-4 h-4 text-magenta-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search clinics by name or area"
                className="flex-1 bg-transparent outline-none text-sm text-magenta-900 placeholder:text-magenta-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* District */}
            <div className="relative">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="appearance-none bg-magenta-50 rounded-full px-4 py-2.5 pr-10 text-sm text-magenta-900 outline-none cursor-pointer w-full sm:w-auto"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-magenta-400 pointer-events-none" />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 mt-3">
            {[
              { key: "all" as FilterType, label: "All" },
              { key: "verified" as FilterType, label: "Verified" },
              { key: "non-verified" as FilterType, label: "Non-Verified" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-[0.96]",
                  filter === f.key
                    ? "bg-magenta-500 text-white"
                    : "bg-magenta-50 text-magenta-600 hover:bg-magenta-100"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 pb-16">
          {/* Clinic List */}
          <div className="lg:col-span-2 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {sortedClinics.map((clinic, i) => (
              <motion.div
                key={clinic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedClinic(clinic.id)}
                className={cn(
                  "bg-white rounded-[20px] p-5 cursor-pointer transition-all",
                  selectedClinic === clinic.id
                    ? "shadow-[0_4px_24px_rgba(160,25,90,0.15)] border-2 border-magenta-300"
                    : "shadow-[0_2px_12px_rgba(160,25,90,0.06)] border-2 border-transparent hover:border-magenta-100"
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-magenta-900 text-sm">
                    {clinic.name}
                  </h3>
                  {clinic.verified ? (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold flex-shrink-0">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold flex-shrink-0 opacity-70">
                      Pending
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 mb-4">
                  <p className="flex items-center gap-2 text-xs text-magenta-600">
                    <MapPin className="w-3.5 h-3.5 text-magenta-400 flex-shrink-0" />
                    {clinic.address}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-magenta-600">
                    <Phone className="w-3.5 h-3.5 text-magenta-400 flex-shrink-0" />
                    {clinic.phone}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-magenta-600">
                    <Clock className="w-3.5 h-3.5 text-magenta-400 flex-shrink-0" />
                    {clinic.hours}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full border-2 border-magenta-500 text-magenta-500 text-xs font-semibold hover:bg-magenta-50 transition-colors active:scale-[0.96]">
                    <Navigation className="w-3.5 h-3.5" /> Get Directions
                  </button>
                  <a
                    href={`tel:${clinic.phone}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-magenta-500 text-white text-xs font-semibold hover:bg-magenta-600 transition-colors active:scale-[0.96]"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call Now
                  </a>
                </div>
              </motion.div>
            ))}

            {sortedClinics.length === 0 && (
              <div className="bg-white rounded-[20px] p-8 text-center">
                <Search className="w-10 h-10 text-magenta-200 mx-auto mb-3" />
                <p className="text-magenta-400 text-sm">No clinics found matching your criteria</p>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="lg:col-span-3 bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] overflow-hidden min-h-[400px] lg:min-h-[600px] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62666.97855504!2d123.84851!3d10.3157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a999258a7e3e0f%3A0x47e65c500a82e9b2!2sCebu%20City%2C%20Cebu%2C%20Philippines!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cebu City Map"
            />
            {/* Frosted overlay info */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg">
              <p className="text-xs text-magenta-700 font-medium">
                📍 Showing {sortedClinics.length} clinics in Cebu
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
