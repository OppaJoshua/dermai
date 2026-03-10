import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  Clock,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const specializations = [
  "General Dermatology",
  "Cosmetic Dermatology",
  "Pediatric Dermatology",
  "Surgical Dermatology",
  "Dermatopathology",
  "Other",
];

export default function ClinicRegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-magenta-50 pt-8 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-10 text-center max-w-md mx-4"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h2 className="text-2xl font-display font-bold text-magenta-900 mb-2">
            Application Submitted!
          </h2>
          <p className="text-sm text-magenta-700/60 mb-6 leading-relaxed">
            Thank you for registering your clinic with DERMAI. Our admin team will review your application
            within 3-5 business days.
          </p>
          <div className="bg-magenta-50 rounded-xl p-4 mb-6 flex items-center gap-3">
            <Clock className="w-5 h-5 text-magenta-500 flex-shrink-0" />
            <p className="text-xs text-magenta-700 text-left">
              You'll receive an email notification once your application is reviewed.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-magenta-500 text-white rounded-full font-semibold text-sm hover:bg-magenta-600 transition-colors"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-magenta-50 pt-8 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Link
          to="/for-clinics"
          className="inline-flex items-center gap-1 text-sm text-magenta-500 font-medium mb-6 hover:text-magenta-600"
        >
          <ArrowLeft className="w-4 h-4" /> Back to For Clinics
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-magenta-100 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-magenta-500" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-magenta-900">
                Register Your Clinic
              </h1>
              <p className="text-xs text-magenta-400">
                Fill in the details below to get your clinic listed
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            {/* Clinic Name */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Clinic Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Cebu Skin Care Center"
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Complete Address in Cebu *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., 123 Mango Ave, Cebu City"
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Contact Number *
              </label>
              <input
                type="tel"
                required
                placeholder="(032) 234-5678"
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
              />
            </div>

            {/* Hours */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                  Opening Time *
                </label>
                <input
                  type="time"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                  Closing Time *
                </label>
                <input
                  type="time"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
                />
              </div>
            </div>

            {/* Specialization */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Specialization *
              </label>
              <select
                required
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all appearance-none bg-white"
              >
                <option value="">Select specialization</option>
                {specializations.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Doctor */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Doctor in Charge (Full Name) *
              </label>
              <input
                type="text"
                required
                placeholder="Dr. Maria Santos"
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
              />
            </div>

            {/* PRC License */}
            <div>
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                PRC License Number *
              </label>
              <input
                type="text"
                required
                placeholder="Enter PRC license number"
                className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
              />
            </div>

            {/* File Uploads */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                  Business Permit *
                </label>
                <div className="border-2 border-dashed border-magenta-200 rounded-xl p-4 text-center cursor-pointer hover:border-magenta-400 hover:bg-magenta-50/50 transition-colors">
                  <Upload className="w-5 h-5 text-magenta-300 mx-auto mb-1" />
                  <p className="text-xs text-magenta-400">Click to upload PDF or image</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                  PRC License (Scanned Copy) *
                </label>
                <div className="border-2 border-dashed border-magenta-200 rounded-xl p-4 text-center cursor-pointer hover:border-magenta-400 hover:bg-magenta-50/50 transition-colors">
                  <Upload className="w-5 h-5 text-magenta-300 mx-auto mb-1" />
                  <p className="text-xs text-magenta-400">Click to upload PDF or image</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                  Clinic Photos (up to 5)
                </label>
                <div className="border-2 border-dashed border-magenta-200 rounded-xl p-4 text-center cursor-pointer hover:border-magenta-400 hover:bg-magenta-50/50 transition-colors">
                  <Upload className="w-5 h-5 text-magenta-300 mx-auto mb-1" />
                  <p className="text-xs text-magenta-400">Click to upload multiple images</p>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="bg-magenta-50 rounded-xl p-4 flex items-start gap-3">
              <Clock className="w-5 h-5 text-magenta-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-magenta-700 leading-relaxed">
                Our admin team will review your application within <strong>3-5 business days</strong>.
                You'll receive an email notification once your clinic is verified.
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.96]"
            >
              Submit for Verification
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
