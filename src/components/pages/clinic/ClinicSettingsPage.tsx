import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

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

export default function ClinicSettingsPage() {
  const [settings, setSettings] = useState<ClinicSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("dermai_clinic_settings");
      if (raw) {
        setSettings({ ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as ClinicSettings) });
      }
    } catch {
      setSettings(DEFAULT_SETTINGS);
    }
  }, []);

  const onSave = () => {
    localStorage.setItem("dermai_clinic_settings", JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Clinic Settings</h1>
        <p className="text-sm text-gray-400 mt-0.5">Configure schedules and booking capacity</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-4 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Open Time</label>
            <input
              type="time"
              value={settings.openTime}
              onChange={(e) => setSettings((prev) => ({ ...prev, openTime: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Close Time</label>
            <input
              type="time"
              value={settings.closeTime}
              onChange={(e) => setSettings((prev) => ({ ...prev, closeTime: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Slots Per Day</label>
            <input
              type="number"
              min={1}
              max={100}
              value={settings.slotsPerDay}
              onChange={(e) => setSettings((prev) => ({ ...prev, slotsPerDay: Number(e.target.value) || 1 }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10"
            />
          </div>
        </div>

        <div className="rounded-xl bg-magenta-50 border border-magenta-100 p-3 text-xs text-magenta-700 inline-flex items-center gap-2">
          <Clock className="w-4 h-4 text-magenta-500" />
          Keep schedules realistic to avoid overbooking and delayed consultations.
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSave}
            className="px-5 py-2.5 rounded-full bg-magenta-500 text-white text-sm font-semibold hover:bg-magenta-600 transition-colors"
          >
            Save Settings
          </button>
          {saved && <span className="text-xs text-green-600 font-semibold">Saved successfully</span>}
        </div>
      </div>
    </div>
  );
}
