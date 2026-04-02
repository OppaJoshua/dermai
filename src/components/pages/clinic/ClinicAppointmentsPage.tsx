import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Video,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { skinConditions } from "@/components/pages/user/SkinLibraryPage";

type AppointmentRecord = {
  id: string;
  clinicId: number;
  clinicName: string;
  patientName?: string;
  patientAge?: number;
  patientAvatar?: string;
  consultationType: "online" | "face-to-face";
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

type ClinicSettings = {
  openTime: string;
  closeTime: string;
  slotsPerDay: number;
};

const DEFAULT_SETTINGS: ClinicSettings = {
  openTime: "09:00",
  closeTime: "18:00",
  slotsPerDay: 10,
};

const normalizeText = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;

const buildPrototypeFlowAppointments = (
  clinicName: string,
  clinicSeedKey: string
): AppointmentRecord[] => {
  const getConditionImage = (conditionId: string) =>
    skinConditions.find((item) => item.id === conditionId)?.image || skinConditions[0]?.image;
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);

  return [
    {
      id: `${clinicSeedKey}-demo-flow-001`,
      clinicId: 2,
      clinicName,
      patientName: "Maria Santos",
      patientAge: 27,
      patientAvatar: "https://randomuser.me/api/portraits/women/44.jpg",
      consultationType: "online",
      conditionId: "tinea-versicolor",
      conditionName: "Tinea Versicolor",
      conditionImage: getConditionImage("tinea-versicolor"),
      date: "",
      time: "",
      notes: "The patient has frequent skin rashes and allergic reactions.",
      status: "pending",
      createdAt: now.toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-002`,
      clinicId: 2,
      clinicName,
      patientName: "Juan Cruz",
      patientAge: 31,
      patientAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
      consultationType: "face-to-face",
      conditionId: "acne-vulgaris",
      conditionName: "Acne Vulgaris",
      conditionImage: getConditionImage("acne-vulgaris"),
      date: "",
      time: "",
      notes: "The patient reports acne breakouts after dietary changes.",
      status: "pending",
      createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-003`,
      clinicId: 2,
      clinicName,
      patientName: "Ana Reyes",
      patientAge: 24,
      patientAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
      consultationType: "online",
      conditionId: "melasma",
      conditionName: "Melasma",
      conditionImage: getConditionImage("melasma"),
      date: "",
      time: "",
      notes: "The patient notices pigmentation and uneven skin tone.",
      status: "pending",
      createdAt: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-004`,
      clinicId: 2,
      clinicName,
      patientName: "Liza Morales",
      consultationType: "face-to-face",
      conditionId: "eczema",
      conditionName: "Atopic Dermatitis",
      conditionImage: getConditionImage("eczema"),
      date: formatDateKey(tomorrow),
      time: "10:00",
      notes: "Follow-up consultation.",
      status: "scheduled",
      createdAt: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-005`,
      clinicId: 2,
      clinicName,
      patientName: "Carlos Bautista",
      patientAge: 29,
      patientAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      consultationType: "face-to-face",
      conditionId: "eczema",
      conditionName: "Atopic Dermatitis",
      conditionImage: getConditionImage("eczema"),
      date: "",
      time: "",
      notes: "Dry and itchy skin patches for over a week.",
      status: "pending",
      createdAt: new Date(now.getTime() - 10 * 60 * 1000).toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-006`,
      clinicId: 2,
      clinicName,
      patientName: "Diana Lim",
      patientAge: 26,
      patientAvatar: "https://randomuser.me/api/portraits/women/33.jpg",
      consultationType: "online",
      conditionId: "melasma",
      conditionName: "Melasma",
      conditionImage: getConditionImage("melasma"),
      date: "",
      time: "",
      notes: "Facial dark patches becoming more visible under sun exposure.",
      status: "pending",
      createdAt: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
    },
    {
      id: `${clinicSeedKey}-demo-flow-007`,
      clinicId: 2,
      clinicName,
      patientName: "Mark Aquino",
      patientAge: 34,
      patientAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
      consultationType: "online",
      conditionId: "acne-vulgaris",
      conditionName: "Acne Vulgaris",
      conditionImage: getConditionImage("acne-vulgaris"),
      date: formatDateKey(tomorrow),
      time: "11:30",
      notes: "Recurring acne flare-up and redness.",
      status: "scheduled",
      meetingLink: "https://meet.google.com/dermai-followup",
      createdAt: new Date(now.getTime() - 90 * 60 * 1000).toISOString(),
    },
  ];
};

export default function ClinicAppointmentsPage() {
  const fallbackConditionImage = skinConditions[0]?.image;
  const clinicName = localStorage.getItem("dermai_clinic_name") || "SkinMD Dermatology Center";
  const clinicKey = normalizeText(clinicName);
  const daySlotsStorageKey = `dermai_clinic_day_slots_${clinicKey}`;

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;
  });

  const [daySlotLimits, setDaySlotLimits] = useState<Record<string, number>>({});
  const [slotInput, setSlotInput] = useState("");

  const [pendingAssign, setPendingAssign] = useState<{
    appointmentId: string;
    date: string;
    time: string;
  } | null>(null);

  const [assignError, setAssignError] = useState("");

  const clinicSettings = useMemo(() => {
    try {
      const raw = localStorage.getItem("dermai_clinic_settings");
      return raw
        ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as ClinicSettings) }
        : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }, []);

  const refreshClinicAppointments = () => {
    try {
      const raw = localStorage.getItem("dermai_appointments");
      let parsed = raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];

      let clinicAppointments = parsed.filter((item) => {
        const normalizedItemClinic = normalizeText(item.clinicName);
        return (
          normalizedItemClinic === clinicKey ||
          normalizedItemClinic.includes(clinicKey) ||
          clinicKey.includes(normalizedItemClinic)
        );
      });

      const clinicQueue = clinicAppointments.filter((item) => !item.date && item.status === "pending");

      // Keep demo queue visible for this clinic whenever pending queue is empty.
      if (clinicAppointments.length === 0 || clinicQueue.length === 0) {
        const seeded = buildPrototypeFlowAppointments(clinicName, clinicKey);
        const needed = clinicAppointments.length === 0
          ? seeded
          : seeded.filter((item) => !item.date && item.status === "pending");

        const existingIds = new Set(parsed.map((item) => item.id));
        const toAdd = needed.filter((item) => !existingIds.has(item.id));

        if (toAdd.length > 0) {
          parsed = [...toAdd, ...parsed];
          localStorage.setItem("dermai_appointments", JSON.stringify(parsed));

          clinicAppointments = parsed.filter((item) => {
            const normalizedItemClinic = normalizeText(item.clinicName);
            return (
              normalizedItemClinic === clinicKey ||
              normalizedItemClinic.includes(clinicKey) ||
              clinicKey.includes(normalizedItemClinic)
            );
          });
        }
      }

      setAppointments(clinicAppointments);
    } catch {
      setAppointments([]);
    }
  };

  useEffect(() => {
    refreshClinicAppointments();
    try {
      const raw = localStorage.getItem(daySlotsStorageKey);
      const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
      setDaySlotLimits(parsed);
    } catch {
      setDaySlotLimits({});
    }
  }, [clinicKey, daySlotsStorageKey]);

  const getSlotsForDate = (date: string) => daySlotLimits[date] ?? clinicSettings.slotsPerDay;

  useEffect(() => {
    setSlotInput(String(getSlotsForDate(selectedDate)));
  }, [selectedDate, daySlotLimits, clinicSettings.slotsPerDay]);

  const saveSlotForSelectedDate = () => {
    const value = Number(slotInput);
    if (!Number.isFinite(value) || value < 1) {
      setAssignError("Slots per day must be at least 1.");
      return;
    }
    setAssignError("");
    const next = { ...daySlotLimits, [selectedDate]: value };
    setDaySlotLimits(next);
    localStorage.setItem(daySlotsStorageKey, JSON.stringify(next));
  };

  const calendarCells = useMemo(() => {
    const start = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const offset = (start.getDay() + 6) % 7;
    const gridStart = new Date(start);
    gridStart.setDate(start.getDate() - offset);

    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + i);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
        date.getDate()
      ).padStart(2, "0")}`;

      return {
        key,
        date,
        inCurrentMonth: date.getMonth() === currentMonth.getMonth(),
      };
    });
  }, [currentMonth]);

  const appointmentsByDate = useMemo(() => {
    return appointments.reduce<Record<string, AppointmentRecord[]>>((acc, item) => {
      if (!item.date) return acc;
      if (!acc[item.date]) acc[item.date] = [];
      acc[item.date].push(item);
      return acc;
    }, {});
  }, [appointments]);

  const unscheduledQueue = appointments
    .filter((a) => !a.date && a.status === "pending")
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const selectedDayAppointments = (appointmentsByDate[selectedDate] || []).sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const scheduledCount = appointments.filter(
    (a) => !!a.date && (a.status === "scheduled" || a.status === "accepted")
  ).length;
  const rejectedCount = appointments.filter((a) => a.status === "rejected").length;

  const getScheduledCount = (date: string) =>
    (appointmentsByDate[date] || []).filter((a) => a.status !== "rejected").length;

  const rejectRequest = (id: string) => {
    let allAppointments: AppointmentRecord[] = [];
    try {
      const raw = localStorage.getItem("dermai_appointments");
      allAppointments = raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
    } catch {
      allAppointments = [];
    }

    const updatedAll = allAppointments.map((appt) =>
      appt.id === id
        ? {
            ...appt,
            status: "rejected" as const,
            clinicNote: "Request declined by clinic scheduling.",
          }
        : appt
    );

    localStorage.setItem("dermai_appointments", JSON.stringify(updatedAll));
    refreshClinicAppointments();
  };

  const startScheduleAssignment = (appointmentId: string) => {
    setAssignError("");
    setPendingAssign({
      appointmentId,
      date: selectedDate,
      time: clinicSettings.openTime,
    });
  };

  const confirmAssign = () => {
    if (!pendingAssign) return;
    setAssignError("");

    if (
      pendingAssign.time < clinicSettings.openTime ||
      pendingAssign.time > clinicSettings.closeTime
    ) {
      setAssignError(
        `Time must be between ${clinicSettings.openTime} and ${clinicSettings.closeTime}.`
      );
      return;
    }

    const capacity = getSlotsForDate(pendingAssign.date);
    const used = getScheduledCount(pendingAssign.date);
    if (used >= capacity) {
      setAssignError(
        `Cannot assign to ${pendingAssign.date}. Day is full (${used}/${capacity} slots).`
      );
      return;
    }

    let allAppointments: AppointmentRecord[] = [];
    try {
      const raw = localStorage.getItem("dermai_appointments");
      allAppointments = raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
    } catch {
      allAppointments = [];
    }

    const updatedAll = allAppointments.map((appt) => {
      if (appt.id !== pendingAssign.appointmentId) return appt;
      return {
        ...appt,
        date: pendingAssign.date,
        time: pendingAssign.time,
        status: "scheduled" as const,
        clinicNote: "Your schedule has been assigned by the clinic.",
        ...(appt.consultationType === "online"
          ? { meetingLink: appt.meetingLink || "https://meet.google.com/dermai-consult" }
          : {}),
      };
    });

    localStorage.setItem("dermai_appointments", JSON.stringify(updatedAll));
    refreshClinicAppointments();
    setPendingAssign(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Appointments</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Select a patient, set date and time in a modal, then confirm.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          {
            label: "Total Requests",
            value: appointments.length,
            icon: Calendar,
            tone: "text-gray-700 bg-gray-100",
            accent: "from-gray-400/20 to-transparent",
          },
          {
            label: "Queue",
            value: unscheduledQueue.length,
            icon: Clock,
            tone: "text-amber-700 bg-amber-100",
            accent: "from-amber-400/25 to-transparent",
          },
          {
            label: "Scheduled",
            value: scheduledCount,
            icon: CheckCircle2,
            tone: "text-green-700 bg-green-100",
            accent: "from-green-400/25 to-transparent",
          },
          {
            label: "Rejected",
            value: rejectedCount,
            icon: XCircle,
            tone: "text-red-700 bg-red-100",
            accent: "from-red-400/25 to-transparent",
          },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4"
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accent}`} />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">{item.label}</p>
                  <p className="text-3xl leading-none font-bold text-gray-900 mt-2">{item.value}</p>
                </div>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.tone}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {assignError && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {assignError}
        </p>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-5">
        <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-gray-900 inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-magenta-500" /> {monthLabel}
            </h2>
            <div className="inline-flex items-center gap-1">
              <button
                onClick={() =>
                  setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                }
                className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                }
                className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mb-4 rounded-xl border border-magenta-100 bg-magenta-50 p-3">
            <p className="text-xs font-semibold text-magenta-700 mb-2">Dynamic Slots for {selectedDate}</p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                value={slotInput}
                onChange={(e) => setSlotInput(e.target.value)}
                className="w-24 px-3 py-2 rounded-lg border border-magenta-200 text-xs text-magenta-900 outline-none"
              />
              <button
                onClick={saveSlotForSelectedDate}
                className="px-3 py-2 rounded-lg bg-magenta-500 text-white text-xs font-semibold hover:bg-magenta-600"
              >
                Save Day Slots
              </button>
              <span className="text-[11px] text-magenta-600">
                Default: {clinicSettings.slotsPerDay}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <p key={day}>{day}</p>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarCells.map((cell) => {
              const dayAppointments = appointmentsByDate[cell.key] || [];
              const used = dayAppointments.filter((a) => a.status !== "rejected").length;
              const capacity = getSlotsForDate(cell.key);
              const isSelected = selectedDate === cell.key;

              return (
                <div
                  key={cell.key}
                  onClick={() => setSelectedDate(cell.key)}
                  className={`min-h-[106px] rounded-xl border p-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-magenta-300 bg-magenta-50"
                      : cell.inCurrentMonth
                      ? "border-gray-100 bg-white hover:bg-gray-50"
                      : "border-gray-100 bg-gray-50 text-gray-300"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      cell.inCurrentMonth ? "text-gray-900" : "text-gray-300"
                    }`}
                  >
                    {cell.date.getDate()}
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">{used}/{capacity} slots</p>

                  <div className="mt-2 space-y-1">
                    {dayAppointments.some((a) => a.status === "scheduled" || a.status === "accepted") && (
                      <div className="h-1.5 rounded-full bg-green-400" />
                    )}
                    {dayAppointments.some((a) => a.status === "pending") && (
                      <div className="h-1.5 rounded-full bg-amber-400" />
                    )}
                    {dayAppointments.some((a) => a.status === "rejected") && (
                      <div className="h-1.5 rounded-full bg-red-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Scheduled on {selectedDate}</h3>
            {selectedDayAppointments.length === 0 && (
              <div className="border border-dashed border-gray-200 rounded-xl p-3 text-xs text-gray-500">
                No scheduled patients yet.
              </div>
            )}
            <div className="space-y-2">
              {selectedDayAppointments.map((appointment, i) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-xl border border-gray-100 p-3"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={appointment.conditionImage || fallbackConditionImage}
                      alt={appointment.conditionName || "Condition"}
                      className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {appointment.patientName || appointment.id}
                        </p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 font-semibold">
                          {appointment.time || "time pending"}
                        </span>
                      </div>
                      {appointment.patientAge && (
                        <p className="text-[10px] text-gray-400 mt-0.5">{appointment.patientAge} years old</p>
                      )}
                      <p className="text-[11px] text-magenta-600 mt-0.5">
                        {appointment.conditionName || "Skin concern"}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-1">{appointment.notes || "No patient notes"}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-gray-900">List of Queue</h2>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold">
              {unscheduledQueue.length} pending
            </span>
          </div>

          <p className="text-xs text-gray-500 mb-3">
            Click "Schedule Date & Time" on a patient card to open the scheduler modal.
          </p>

          <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
            {unscheduledQueue.length === 0 && (
              <div className="border border-dashed border-gray-200 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500">No unscheduled requests.</p>
              </div>
            )}

            {unscheduledQueue.map((appointment) => (
              <div
                key={appointment.id}
                className="rounded-xl border border-gray-100 p-3 bg-gray-50/70"
              >
                <div className="flex items-start gap-3 mb-2">
                  <img
                    src={
                      appointment.patientAvatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        appointment.patientName || "Patient"
                      )}&background=fce7f3&color=c0166a`
                    }
                    alt={appointment.patientName || "Patient"}
                    className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {appointment.patientName || `Queue #${appointment.id.slice(-4)}`}
                        </p>
                        {appointment.patientAge && (
                          <p className="text-[10px] text-gray-400">{appointment.patientAge} years old</p>
                        )}
                        <p className="text-[11px] text-magenta-600 mt-0.5">
                          {appointment.conditionName || "Skin concern"}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {new Date(appointment.createdAt).toLocaleString("en-US", {
                            month: "short",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold border bg-amber-50 text-amber-700 border-amber-200">
                        pending
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-gray-700 mb-2">
                  <p className="inline-flex items-center gap-1.5">
                    {appointment.consultationType === "online" ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5" />
                    )}
                    {appointment.consultationType === "online" ? "Online" : "Face-to-Face"}
                  </p>
                  <p className="text-[11px] text-gray-500">{appointment.notes || "No patient notes"}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => startScheduleAssignment(appointment.id)}
                    className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#c0166a] text-white text-[11px] font-semibold hover:bg-[#a01258] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Schedule Date & Time
                  </button>
                  <button
                    onClick={() => rejectRequest(appointment.id)}
                    className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-red-500 text-white text-[11px] font-semibold hover:bg-red-600 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-gray-50 border border-gray-100 p-3 text-[11px] text-gray-600">
            <p className="font-semibold mb-1">Queue Rule</p>
            <p>First submitted requests stay on top. Open scheduler modal, set date/time, then confirm.</p>
          </div>
        </div>
      </div>

      {pendingAssign && (
        <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-magenta-100 shadow-xl p-5">
            <h3 className="text-base font-display font-bold text-gray-900 mb-1">Schedule Date & Time</h3>
            <p className="text-xs text-gray-500 mb-4">Choose appointment date and time, then confirm.</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
                <input
                  type="date"
                  value={pendingAssign.date}
                  onChange={(e) =>
                    setPendingAssign((prev) =>
                      prev
                        ? {
                            ...prev,
                            date: e.target.value,
                          }
                        : prev
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Time</label>
                <input
                  type="time"
                  value={pendingAssign.time}
                  onChange={(e) =>
                    setPendingAssign((prev) =>
                      prev
                        ? {
                            ...prev,
                            time: e.target.value,
                          }
                        : prev
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-400"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                onClick={() => setPendingAssign(null)}
                className="py-2.5 rounded-lg border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmAssign}
                className="py-2.5 rounded-lg bg-magenta-500 text-white text-sm font-semibold hover:bg-magenta-600"
              >
                Confirm Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
