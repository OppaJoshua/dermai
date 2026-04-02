import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Navigation,
  ChevronDown,
  Facebook,
  Calendar,
  X,
  User,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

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

// Map event handler to close modal on interactions
const MapEventHandler = ({ onMapInteraction }: { onMapInteraction: () => void }) => {
  useMapEvents({
    dragstart: () => onMapInteraction(),
    zoomstart: () => onMapInteraction(),
  });
  return null;
};

// Magenta pin icon for consistent design
const createMagentaPin = () => {
  const svgString = `
    <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C9.37 0 4 5.37 4 12c0 7 11 26 12 28c1-2 12-21 12-28c0-6.63-5.37-12-12-12z" fill="#A0195A" stroke="#600F35" stroke-width="1"/>
      <circle cx="16" cy="12" r="3.5" fill="white"/>
    </svg>
  `;
  
  return L.icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(svgString)}`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });
};

const magentaPinIcon = createMagentaPin();

// Use custom icon as the default for all Leaflet markers.
L.Marker.prototype.options.icon = magentaPinIcon;

const clinicsData = [
  {
    id: 1,
    name: "Cebu Skin Institute",
    address: "Mango Ave, Cebu City",
    phone: "(032) 234-5678",
    facebook: "https://facebook.com/cebuskinstitute",
    hours: "Mon-Sat: 8:00 AM - 5:00 PM",
    verified: true,
    district: "Cebu City",
    lat: 10.315,
    lng: 123.885,
    doctors: [
      { name: "Dr. Maria Santos", specialization: "Fungal & Parasitic Infections" },
      { name: "Dr. Juan Reyes", specialization: "Acne & Inflammatory Conditions" },
    ],
    conditionsTreated: ["Tinea Versicolor", "Acne Vulgaris", "Atopic Dermatitis", "Melasma"],
  },
  {
    id: 2,
    name: "SkinMD Dermatology Center",
    address: "AS Fortuna St, Mandaue City",
    phone: "(032) 345-6789",
    facebook: "https://facebook.com/skinmdcenter",
    hours: "Mon-Fri: 9:00 AM - 6:00 PM",
    verified: true,
    district: "Mandaue City",
    lat: 10.333,
    lng: 123.932,
    doctors: [
      { name: "Dr. Anna Cruz", specialization: "Pigmentation & Dermatitis" },
    ],
    conditionsTreated: ["Melasma", "Contact Dermatitis", "Prickly Heat"],
  },
  {
    id: 3,
    name: "DermaPlus Clinic",
    address: "Osmeña Blvd, Cebu City",
    phone: "(032) 456-7890",
    facebook: "https://facebook.com/dermaplusclinic",
    hours: "Mon-Sat: 8:00 AM - 7:00 PM",
    verified: true,
    district: "Cebu City",
    lat: 10.307,
    lng: 123.893,
    doctors: [
      { name: "Dr. Ramon Lopez", specialization: "Bacterial & Fungal Infections" },
    ],
    conditionsTreated: ["Tinea Corporis", "Impetigo", "Tinea Pedis"],
  },
  {
    id: 4,
    name: "Cebu Dermatology Associates",
    address: "Gov. M. Cuenco Ave, Cebu City",
    phone: "(032) 567-8901",
    facebook: "https://facebook.com/cebudermassoc",
    hours: "Tue-Sat: 9:00 AM - 5:00 PM",
    verified: false,
    district: "Cebu City",
    lat: 10.32,
    lng: 123.91,
    doctors: [
      { name: "Dr. Lisa Fernandez", specialization: "General Dermatology" },
    ],
    conditionsTreated: ["Multiple conditions"],
  },
  {
    id: 5,
    name: "Island Skin Care Center",
    address: "ML Quezon National Highway, Lapu-Lapu City",
    phone: "(032) 678-9012",
    facebook: "https://facebook.com/islandskincare",
    hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    verified: false,
    district: "Lapu-Lapu City",
    lat: 10.31,
    lng: 123.953,
    doctors: [
      { name: "Dr. Miguel Torres", specialization: "Skin Allergies" },
    ],
    conditionsTreated: ["Skin Allergies", "Allergic Reactions"],
  },
  {
    id: 6,
    name: "SkinVita Derma Clinic",
    address: "Talisay City, Cebu",
    phone: "(032) 789-0123",
    facebook: "https://facebook.com/skinvitaclinic",
    hours: "Mon-Sat: 9:00 AM - 6:00 PM",
    verified: true,
    district: "Talisay City",
    lat: 10.246,
    lng: 123.849,
    doctors: [
      { name: "Dr. Patricia Mercado", specialization: "Acne & Skincare" },
    ],
    conditionsTreated: ["Acne Vulgaris", "Prickly Heat", "Tinea Versicolor"],
  },
];

type FilterType = "all" | "verified";

type AdminClinicApplication = {
  id: number;
  name: string;
  status: "pending" | "verified" | "rejected";
};

const normalizeClinicName = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const isClinicNameMatch = (left: string, right: string) => {
  const a = normalizeClinicName(left);
  const b = normalizeClinicName(right);
  return a === b || a.includes(b) || b.includes(a);
};

export default function FindClinicsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [detailModal, setDetailModal] = useState<number | null>(null);

  const adminClinicApplications = useMemo<AdminClinicApplication[]>(() => {
    try {
      const raw = localStorage.getItem("dermai_clinic_applications");
      return raw ? (JSON.parse(raw) as AdminClinicApplication[]) : [];
    } catch {
      return [];
    }
  }, []);

  const clinicsWithVerification = useMemo(
    () =>
      clinicsData.map((clinic) => {
        const matched = adminClinicApplications.find((app) =>
          isClinicNameMatch(app.name, clinic.name)
        );

        if (!matched) return clinic;

        return {
          ...clinic,
          verified: matched.status === "verified",
        };
      }),
    [adminClinicApplications]
  );

  // Pending/rejected clinics are not searchable; only verified clinics are visible.
  const searchableClinics = clinicsWithVerification.filter((clinic) => clinic.verified);

  const filteredClinics = searchableClinics.filter((clinic) => {
    const matchesSearch =
      clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.doctors.some((doc) =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) ||
      clinic.conditionsTreated.some((cond) =>
        cond.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesDistrict =
      selectedDistrict === "All Districts" || clinic.district === selectedDistrict;
    return matchesSearch && matchesDistrict;
  });

  const selectedClinicData = clinicsWithVerification.find((c) => c.id === detailModal);

  const goToAppointment = (clinicId: number) => {
    const isAuthed = localStorage.getItem("dermai_auth") === "true";
    const target = `/appointment?clinic=${clinicId}`;
    if (!isAuthed) {
      navigate("/login", { state: { from: target } });
      return;
    }
    navigate(target);
  };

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

          <div className="flex gap-2 mt-3">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3" /> Showing verified clinics only
            </span>
          </div>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 pb-16">
          {/* Clinic List */}
          <div className="lg:col-span-2 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredClinics.map((clinic, i) => (
              <motion.div
                key={clinic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setDetailModal(clinic.id)}
                className={cn(
                  "bg-white rounded-[20px] p-5 cursor-pointer transition-all",
                  "shadow-[0_2px_12px_rgba(160,25,90,0.06)] border-2 border-transparent hover:shadow-[0_4px_24px_rgba(160,25,90,0.15)] hover:border-magenta-100"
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
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToAppointment(clinic.id);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-magenta-500 text-white text-xs font-semibold hover:bg-magenta-600 transition-colors active:scale-[0.96]"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Appointment
                  </button>
                </div>
              </motion.div>
            ))}

            {filteredClinics.length === 0 && (
              <div className="bg-white rounded-[20px] p-8 text-center">
                <Search className="w-10 h-10 text-magenta-200 mx-auto mb-3" />
                <p className="text-magenta-400 text-sm">No clinics found matching your criteria</p>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="lg:col-span-3 bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] overflow-hidden min-h-[400px] lg:min-h-[600px] relative">
            {React.createElement(
              MapContainer as any,
              {
                center: [10.3157, 123.8854],
                zoom: 12,
                style: { height: "100%", width: "100%" },
                className: "rounded-[20px]",
                onClick: (e: any) => {
                  // Only close modal on direct map click, not on marker click
                  if (e.originalEvent?.target?.classList?.contains("leaflet-marker-icon")) {
                    return;
                  }
                },
              },
              <>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapEventHandler onMapInteraction={() => setDetailModal(null)} />
                {filteredClinics.map((clinic) => (
                  <Marker
                    key={clinic.id}
                    position={[clinic.lat, clinic.lng] as L.LatLngExpression}
                    eventHandlers={{
                      click: (e) => {
                        e.originalEvent?.stopPropagation?.();
                        setDetailModal(clinic.id);
                      },
                    } as any}
                  >
                    <Popup>
                      <div className="w-max">
                        <h4 className="font-bold text-magenta-900">{clinic.name}</h4>
                        {clinic.verified && (
                          <p className="text-xs text-green-600 font-semibold">✓ Verified</p>
                        )}
                        <p className="text-xs text-magenta-700 mt-1">{clinic.address}</p>
                        <p className="text-xs text-magenta-700">{clinic.phone}</p>
                        <button
                          onClick={() => setDetailModal(clinic.id)}
                          className="w-full mt-2 px-2 py-1 rounded bg-magenta-500 text-white text-xs font-semibold hover:bg-magenta-600"
                        >
                          View Details
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </>
            )}

            {/* Details Panel Overlay - Shows when clinic is selected */}
            <AnimatePresence>
              {detailModal && selectedClinicData && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="absolute bottom-4 right-4 z-40 pointer-events-auto"
                >
                  {/* Info Card */}
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="bg-white rounded-2xl shadow-2xl p-3 w-80 border border-magenta-100 max-h-[70vh] overflow-y-auto"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-magenta-900 text-sm leading-tight">
                          {selectedClinicData.name}
                        </h3>
                        {selectedClinicData.verified && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold mt-1">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setDetailModal(null)}
                        className="p-1 hover:bg-magenta-50 rounded-full transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4 text-magenta-400" />
                      </button>
                    </div>

                    {/* Quick Info */}
                    <div className="space-y-1.5 mb-3 pb-3 border-b border-magenta-50">
                      <p className="flex items-start gap-1.5 text-[11px] text-magenta-700">
                        <MapPin className="w-3 h-3 text-magenta-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{selectedClinicData.address}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[11px] text-magenta-700">
                        <Phone className="w-3 h-3 text-magenta-500 flex-shrink-0" />
                        {selectedClinicData.phone}
                      </p>
                      <p className="flex items-center gap-1.5 text-[11px] text-magenta-700">
                        <Clock className="w-3 h-3 text-magenta-500 flex-shrink-0" />
                        {selectedClinicData.hours}
                      </p>
                    </div>

                    {/* Doctors */}
                    <div className="mb-3 pb-3 border-b border-magenta-50">
                      <p className="font-semibold text-magenta-900 text-[10px] mb-1 flex items-center gap-1">
                        <User className="w-2.5 h-2.5" /> Doctors
                      </p>
                      <div className="space-y-1">
                        {selectedClinicData.doctors.map((doctor, i) => (
                          <div key={i} className="text-[10px]">
                            <p className="font-medium text-magenta-900">{doctor.name}</p>
                            <p className="text-magenta-600 flex items-center gap-0.5 mt-0.5">
                              <Stethoscope className="w-2.5 h-2.5" /> {doctor.specialization}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Conditions */}
                    <div className="mb-3 pb-3 border-b border-magenta-50">
                      <p className="font-semibold text-magenta-900 text-[10px] mb-1">Conditions Treated</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedClinicData.conditionsTreated.map((condition, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-full bg-magenta-100 text-magenta-700 text-[9px] font-medium"
                          >
                            {condition}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-3 gap-1.5">
                      <a
                        href={selectedClinicData.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-blue-500 text-white text-[9px] font-semibold hover:bg-blue-600 transition-colors"
                      >
                        <Facebook className="w-2.5 h-2.5" /> FB
                      </a>
                      <a
                        href={`tel:${selectedClinicData.phone}`}
                        className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-green-500 text-white text-[9px] font-semibold hover:bg-green-600 transition-colors"
                      >
                        <Phone className="w-2.5 h-2.5" /> Call
                      </a>
                      <button
                        onClick={() => {
                          goToAppointment(detailModal);
                        }}
                        className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-magenta-500 text-white text-[9px] font-semibold hover:bg-magenta-600 transition-colors"
                      >
                        <Calendar className="w-2.5 h-2.5" /> Book
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Frosted overlay info */}
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg z-30 pointer-events-none">
              <p className="text-xs text-magenta-700 font-medium">
                📍 {filteredClinics.length} clinic{filteredClinics.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
