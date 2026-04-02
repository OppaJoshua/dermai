import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, CheckCircle2, Clock, Video } from "lucide-react";
import { skinConditions } from "./SkinLibraryPage";

const clinicOptionsBase = [
  { id: 1, name: "Cebu Skin Institute", verified: true },
  { id: 2, name: "SkinMD Dermatology Center", verified: true },
  { id: 3, name: "DermaPlus Clinic", verified: true },
  { id: 4, name: "Cebu Dermatology Associates", verified: false },
  { id: 5, name: "Island Skin Care Center", verified: false },
  { id: 6, name: "SkinVita Derma Clinic", verified: true },
];

type ConsultationType = "online" | "face-to-face";

type AppointmentRecord = {
  id: string;
  clinicId: number;
  clinicName: string;
  patientName?: string;
  consultationType: ConsultationType;
  conditionId?: string;
  conditionName?: string;
  conditionImage?: string;
  date: string;
  time: string;
  notes: string;
  status: "pending" | "accepted" | "scheduled" | "rejected";
  meetingLink?: string;
  clinicNote?: string;
  createdAt: string;
};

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

export default function AppointmentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const clinicFromQuery = Number(searchParams.get("clinic"));
  const [clinicId, setClinicId] = useState<number>(clinicFromQuery || 0);
  const [consultationType, setConsultationType] = useState<ConsultationType>("online");
  const [conditionId, setConditionId] = useState<string>(skinConditions[0]?.id || "");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    const isAuthed = localStorage.getItem("dermai_auth") === "true";
    if (!isAuthed) {
      const clinicParam = searchParams.get("clinic");
      const target = clinicParam ? `/appointment?clinic=${clinicParam}` : "/appointment";
      navigate("/login", { state: { from: target }, replace: true });
    }
  }, [navigate, searchParams]);

  const adminClinicApplications = useMemo<AdminClinicApplication[]>(() => {
    try {
      const raw = localStorage.getItem("dermai_clinic_applications");
      return raw ? (JSON.parse(raw) as AdminClinicApplication[]) : [];
    } catch {
      return [];
    }
  }, []);

  const bookableClinics = useMemo(
    () =>
      clinicOptionsBase
        .map((clinic) => {
          const matched = adminClinicApplications.find((app) =>
            isClinicNameMatch(app.name, clinic.name)
          );

          return {
            ...clinic,
            verified: matched ? matched.status === "verified" : clinic.verified,
          };
        })
        .filter((clinic) => clinic.verified),
    [adminClinicApplications]
  );

  const availableClinics = useMemo(() => {
    if (!clinicFromQuery) return bookableClinics;
    const fromBookable = bookableClinics.find((c) => c.id === clinicFromQuery);
    if (fromBookable) return [fromBookable];

    const fallback = clinicOptionsBase.find((c) => c.id === clinicFromQuery);
    return fallback ? [fallback] : bookableClinics;
  }, [bookableClinics, clinicFromQuery]);

  useEffect(() => {
    if (clinicFromQuery && availableClinics.some((c) => c.id === clinicFromQuery)) {
      setClinicId(clinicFromQuery);
      return;
    }
    if (availableClinics.length === 0) return;
    if (!availableClinics.some((c) => c.id === clinicId)) {
      setClinicId(availableClinics[0].id);
    }
  }, [availableClinics, clinicFromQuery, clinicId]);

  const selectedClinicName = useMemo(
    () => availableClinics.find((c) => c.id === clinicId)?.name ?? "Selected Clinic",
    [clinicId, availableClinics]
  );

  const selectedCondition = useMemo(
    () => skinConditions.find((item) => item.id === conditionId) || skinConditions[0],
    [conditionId]
  );

  const refreshAppointments = () => {
    try {
      const raw = localStorage.getItem("dermai_appointments");
      const parsed = raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
      setAppointments(parsed);
    } catch {
      setAppointments([]);
    }
  };

  useEffect(() => {
    refreshAppointments();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!availableClinics.some((c) => c.id === clinicId)) {
      setSubmitError("This clinic is pending/rejected and cannot accept appointments yet.");
      return;
    }

    let existing: AppointmentRecord[] = [];
    try {
      const raw = localStorage.getItem("dermai_appointments");
      existing = raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
    } catch {
      existing = [];
    }

    const newRecord: AppointmentRecord = {
      id: `appt-${Date.now()}`,
      clinicId,
      clinicName: selectedClinicName,
      patientName: "Maria Santos",
      consultationType,
      conditionId: selectedCondition?.id,
      conditionName: selectedCondition?.name,
      conditionImage: selectedCondition?.image,
      date: "",
      time: "",
      notes,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem("dermai_appointments", JSON.stringify([newRecord, ...existing]));
    } catch {
      // Keep UX working even if localStorage parsing fails.
      localStorage.setItem("dermai_appointments", JSON.stringify([newRecord]));
    }

    refreshAppointments();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-magenta-50 flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-[24px] shadow-[0_12px_48px_rgba(160,25,90,0.12)] p-8 border border-magenta-100 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-display font-bold text-magenta-900 mb-2">
            Appointment Requested
          </h1>
          <p className="text-sm text-magenta-600 mb-5">
            Your request has been sent. The clinic will assign your schedule and notify you.
          </p>

          <div className="text-left rounded-2xl border border-magenta-100 bg-magenta-50 p-4 mb-5 space-y-2">
            <p className="text-xs text-magenta-800"><strong>Clinic:</strong> {selectedClinicName}</p>
            <p className="text-xs text-magenta-800"><strong>Type:</strong> {consultationType === "online" ? "Online" : "Face-to-Face"}</p>
            <p className="text-xs text-magenta-800"><strong>Schedule:</strong> To be assigned by clinic</p>
          </div>

          <div className="flex gap-2">
            <Link
              to="/clinics"
              className="flex-1 py-2.5 rounded-full border border-magenta-300 text-magenta-700 text-sm font-semibold hover:bg-magenta-50 transition-colors"
            >
              Back to Clinics
            </Link>
            <Link
              to="/dashboard"
              className="flex-1 py-2.5 rounded-full bg-magenta-500 text-white text-sm font-semibold hover:bg-magenta-600 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-magenta-50 px-4 py-10">
      <div className="max-w-xl mx-auto">
        <Link
          to="/clinics"
          className="inline-flex items-center gap-1 text-sm text-magenta-500 font-medium mb-4 hover:text-magenta-600"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Clinics
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[24px] shadow-[0_12px_48px_rgba(160,25,90,0.12)] border border-magenta-100 p-6 sm:p-8"
        >
          <h1 className="text-2xl font-display font-bold text-magenta-900 mb-1">
            Book an Appointment
          </h1>
          <p className="text-sm text-magenta-500 mb-6">
            Select clinic and consultation type. The clinic will assign your final schedule.
          </p>

          <div className="mb-4 rounded-xl bg-magenta-50 border border-magenta-100 p-3 text-xs text-magenta-700">
            Clinic admin will set your appointment date/time based on daily slot limits.
          </div>

          <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-4">
            <p className="text-xs font-semibold text-gray-900 mb-2">How Appointment Flow Works (Prototype)</p>
            <div className="space-y-2">
              {[
                "1. Patient submits appointment request.",
                "2. Clinic receives it in the queue list.",
                "3. Clinic assigns date/time and meeting link for online.",
                "4. Patient sees Scheduled details in dashboard.",
              ].map((step) => (
                <p key={step} className="text-xs text-gray-600 rounded-lg bg-gray-50 border border-gray-100 px-3 py-2">
                  {step}
                </p>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Condition</label>
              <select
                value={conditionId}
                onChange={(e) => setConditionId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all appearance-none bg-white"
              >
                {skinConditions.map((condition) => (
                  <option key={condition.id} value={condition.id}>
                    {condition.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Clinic</label>
              <select
                value={clinicId}
                onChange={(e) => setClinicId(Number(e.target.value))}
                disabled={clinicFromQuery > 0 || availableClinics.length === 0}
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all appearance-none bg-white"
              >
                {availableClinics.map((clinic) => (
                  <option key={clinic.id} value={clinic.id}>{clinic.name}</option>
                ))}
              </select>
            </div>

            {clinicFromQuery > 0 && (
              <p className="text-xs text-magenta-600 bg-magenta-50 border border-magenta-100 rounded-xl px-3 py-2">
                Clinic is preselected from Find Clinics.
              </p>
            )}

            {availableClinics.length === 0 && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                No verified clinics are available for booking yet.
              </p>
            )}

            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Consultation Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultationType("online")}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                    consultationType === "online"
                      ? "border-magenta-500 bg-magenta-50 text-magenta-800"
                      : "border-magenta-200 text-magenta-600 hover:border-magenta-300"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5"><Video className="w-4 h-4" /> Online</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConsultationType("face-to-face")}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                    consultationType === "face-to-face"
                      ? "border-magenta-500 bg-magenta-50 text-magenta-800"
                      : "border-magenta-200 text-magenta-600 hover:border-magenta-300"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Face-to-Face</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Notes (Optional)</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add symptoms or preferences for your consultation."
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all resize-none"
              />
            </div>

            {submitError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {submitError}
              </p>
            )}

            <div className="bg-magenta-50 border border-magenta-100 rounded-xl p-3 text-xs text-magenta-700 inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-magenta-500" />
              The clinic will review your request and send a confirmation.
            </div>

            <button
              type="submit"
              disabled={availableClinics.length === 0}
              className="w-full py-3.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.98]"
            >
              Submit Appointment Request
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-magenta-100">
            <h2 className="text-sm font-display font-bold text-magenta-900 mb-3">My Appointment Requests</h2>
            <div className="space-y-3">
              {appointments.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-xl border border-magenta-100 bg-magenta-50/60 p-3 flex gap-3">
                  <img
                    src={item.conditionImage || selectedCondition?.image}
                    alt={item.conditionName || "Condition"}
                    className="w-14 h-14 rounded-lg object-cover border border-magenta-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-xs font-semibold text-magenta-900 truncate">{item.conditionName || "Skin concern"}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded-full border border-amber-200 bg-amber-50 text-amber-700 font-semibold capitalize">
                        {item.status === "accepted" ? "scheduled" : item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-magenta-700">{item.clinicName}</p>
                    <p className="text-[11px] text-magenta-500">{item.date || "To be assigned"} {item.time || ""}</p>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-xs text-magenta-500">No appointment requests yet.</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
