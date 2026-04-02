import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, User, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const cebuDistricts = [
  "Cebu City",
  "Mandaue City",
  "Lapu-Lapu City",
  "Talisay City",
  "Consolacion",
  "Liloan",
  "Minglanilla",
  "Naga City",
  "Carcar City",
  "Danao City",
  "Toledo City",
  "Other",
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [accountType, setAccountType] = useState<"patient" | "clinic" | null>(null);
  const [registerError, setRegisterError] = useState("");

  const handlePatientRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegisterError("");

    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      setRegisterError("Passwords do not match.");
      return;
    }

    type PatientAccount = {
      fullName: string;
      email: string;
      password: string;
      role: "user";
      createdAt: string;
    };

    let existingAccounts: PatientAccount[] = [];
    try {
      const raw = localStorage.getItem("dermai_patient_accounts");
      existingAccounts = raw ? (JSON.parse(raw) as PatientAccount[]) : [];
    } catch {
      existingAccounts = [];
    }

    const alreadyExists = existingAccounts.some((acc) => acc.email === email);
    if (alreadyExists) {
      setRegisterError("This email is already registered. Please login instead.");
      return;
    }

    const newAccount: PatientAccount = {
      fullName,
      email,
      password,
      role: "user",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "dermai_patient_accounts",
      JSON.stringify([newAccount, ...existingAccounts])
    );

    localStorage.setItem("dermai_pending_subscription_email", email);
    navigate("/register/subscription");
  };

  return (
    <div className="min-h-screen bg-magenta-50 flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-magenta-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-magenta-200/50 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-[24px] shadow-[0_12px_48px_rgba(160,25,90,0.12)] p-6 sm:p-8 border border-magenta-100 relative"
      >
        <div className="flex items-center justify-center mb-5">
          <img src="/images/logo.png" alt="DERMAI logo" className="h-12 w-auto object-contain" />
        </div>

        <h1 className="text-2xl font-display font-bold text-magenta-900 text-center mb-1">
          Create Your Account
        </h1>
        <p className="text-sm text-magenta-500 text-center mb-6">
          Choose your account type first, then complete the form
        </p>

        {!accountType && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setAccountType("patient")}
              className="w-full text-left rounded-2xl border border-magenta-200 p-5 hover:border-magenta-400 hover:bg-magenta-50/60 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-magenta-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-magenta-600" />
                </div>
                <p className="text-base font-bold text-magenta-900">Register as Patient</p>
              </div>
              <p className="text-sm text-magenta-600">
                For individuals who want skin scan access, condition tracking, and clinic booking.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/for-clinics/register")}
              className="w-full text-left rounded-2xl border border-magenta-200 p-5 hover:border-magenta-400 hover:bg-magenta-50/60 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-magenta-100 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-magenta-600" />
                </div>
                <p className="text-base font-bold text-magenta-900">Register as Clinic</p>
              </div>
              <p className="text-sm text-magenta-600">
                For dermatology clinics that want to be listed and verified on DERMAI.
              </p>
            </button>
          </div>
        )}

        {accountType === "patient" && (
          <>
            <button
              type="button"
              onClick={() => setAccountType(null)}
              className="inline-flex items-center gap-1 text-sm text-magenta-500 font-medium mb-4 hover:text-magenta-600"
            >
              <ArrowLeft className="w-4 h-4" /> Back to account type
            </button>

            <form
              onSubmit={handlePatientRegister}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Full Name</label>
                <input
                  name="fullName"
                  type="text"
                  required
                  placeholder="Juan Dela Cruz"
                  className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Email Address</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Create a password"
                    className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-magenta-400 hover:text-magenta-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    required
                    placeholder="Confirm your password"
                    className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-magenta-400 hover:text-magenta-600"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Age</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="120"
                    placeholder="Age"
                    className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Gender</label>
                  <select
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all appearance-none bg-white"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-magenta-900 mb-1.5">Location in Cebu</label>
                <select
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all appearance-none bg-white"
                >
                  <option value="">Select district</option>
                  {cebuDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 w-4 h-4 rounded border-magenta-300 text-magenta-500 focus:ring-magenta-500"
                />
                <span className="text-xs text-magenta-600 leading-relaxed">
                  I agree to the <a href="#" className="text-magenta-500 font-semibold hover:underline">Terms and Conditions</a> and <a href="#" className="text-magenta-500 font-semibold hover:underline">Privacy Policy</a>
                </span>
              </label>

              {registerError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {registerError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.96]"
              >
                Create Patient Account
              </button>
            </form>
          </>
        )}

        <p className="text-center text-sm text-magenta-600 mt-6">
          Already have an account? <Link to="/login" className="text-magenta-500 font-bold hover:text-magenta-600">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
