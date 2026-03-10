import { useState } from "react";
import { Link } from "react-router-dom";
import { Brain, Eye, EyeOff, Mail, ArrowLeft } from "lucide-react";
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [registered, setRegistered] = useState(false);

  if (registered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-magenta-500 via-magenta-500 to-magenta-600 flex items-center justify-center px-4 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-[24px] shadow-2xl p-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-magenta-100 flex items-center justify-center mx-auto mb-5">
            <Mail className="w-8 h-8 text-magenta-500" />
          </div>
          <h2 className="text-2xl font-display font-bold text-magenta-900 mb-2">
            Verify Your Email
          </h2>
          <p className="text-sm text-magenta-400 mb-6 leading-relaxed">
            We've sent a verification link to your email address. Please check your inbox and click the link to activate your account.
          </p>
          <button className="px-6 py-2.5 rounded-full border-2 border-magenta-500 text-magenta-500 text-sm font-semibold hover:bg-magenta-50 transition-colors mb-4">
            Resend Verification Email
          </button>
          <p className="text-sm text-magenta-600">
            Already verified?{" "}
            <Link to="/login" className="text-magenta-500 font-bold hover:text-magenta-600">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-magenta-500 via-magenta-500 to-magenta-600 flex items-center justify-center px-4 py-24">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-2xl p-8 relative"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-magenta-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-display font-bold text-magenta-900">
            Derm<span className="text-magenta-500">AI</span>
          </span>
        </div>

        <h1 className="text-2xl font-display font-bold text-magenta-900 text-center mb-1">
          Create Your Account
        </h1>
        <p className="text-sm text-magenta-400 text-center mb-6">
          Join DERMAI and take care of your skin
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setRegistered(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Juan Dela Cruz"
              className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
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
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <input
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
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Age
              </label>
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
              <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
                Gender
              </label>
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
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Location in Cebu
            </label>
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

          {/* T&C */}
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              required
              className="mt-1 w-4 h-4 rounded border-magenta-300 text-magenta-500 focus:ring-magenta-500"
            />
            <span className="text-xs text-magenta-600 leading-relaxed">
              I agree to the{" "}
              <a href="#" className="text-magenta-500 font-semibold hover:underline">
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-magenta-500 font-semibold hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.96]"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-magenta-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-magenta-500 font-bold hover:text-magenta-600">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
