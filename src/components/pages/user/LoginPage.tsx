import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const DEMO_CREDENTIALS = [
  {
    role: "User",
    email: "user@dermai.ph",
    password: "user1234",
    route: "/dashboard",
    icon: User,
    color: "bg-rose-50 border-rose-200 text-rose-700",
    btnColor: "bg-rose-100 hover:bg-rose-200 text-rose-700",
  },
  {
    role: "Clinic",
    email: "clinic@dermai.ph",
    password: "clinic1234",
    route: "/clinic",
    clinicName: "SkinMD Dermatology Center",
    icon: ShieldCheck,
    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
    btnColor: "bg-emerald-100 hover:bg-emerald-200 text-emerald-700",
  },
  {
    role: "Admin",
    email: "admin@dermai.ph",
    password: "admin1234",
    route: "/admin",
    icon: ShieldCheck,
    color: "bg-magenta-50 border-magenta-200 text-magenta-700",
    btnColor: "bg-magenta-100 hover:bg-magenta-200 text-magenta-700",
  },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    type PatientAccount = {
      fullName: string;
      email: string;
      password: string;
      role: "user";
      createdAt: string;
    };

    let patientAccounts: PatientAccount[] = [];
    try {
      const raw = localStorage.getItem("dermai_patient_accounts");
      patientAccounts = raw ? (JSON.parse(raw) as PatientAccount[]) : [];
    } catch {
      patientAccounts = [];
    }

    const patientMatch = patientAccounts.find(
      (acc) => acc.email === normalizedEmail && acc.password === password
    );

    if (patientMatch) {
      localStorage.setItem("dermai_auth", "true");
      localStorage.setItem("dermai_role", "user");
      localStorage.removeItem("dermai_clinic_name");
      const redirectTo = (location.state as { from?: string } | null)?.from;
      navigate(redirectTo || "/dashboard", { replace: true });
      return;
    }

    const match = DEMO_CREDENTIALS.find(
      (c) => c.email === normalizedEmail && c.password === password
    );
    if (match) {
      localStorage.setItem("dermai_auth", "true");
      localStorage.setItem("dermai_role", match.role.toLowerCase());
      if (match.role === "Clinic" && match.clinicName) {
        localStorage.setItem("dermai_clinic_name", match.clinicName);
      } else {
        localStorage.removeItem("dermai_clinic_name");
      }

      const redirectTo = (location.state as { from?: string } | null)?.from;
      navigate(redirectTo || match.route, { replace: true });
    } else {
      setError("Invalid email or password. Use your registered account or the demo credentials below.");
    }
  };

  const fillCredentials = (cred: (typeof DEMO_CREDENTIALS)[0]) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-magenta-500 via-magenta-500 to-magenta-600 flex items-center justify-center px-4 py-12">
      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-2xl p-8 relative"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-6">
          <img
            src="/images/logo.png"
            alt="DERMAI logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl font-display font-bold text-magenta-900 text-center mb-1">
          Welcome Back
        </h1>
        <p className="text-sm text-magenta-400 text-center mb-6">
          Sign in to your account
        </p>

        {/* Demo Credentials */}
        <div className="mb-6 space-y-2">
          <p className="text-xs font-semibold text-magenta-400 uppercase tracking-wide mb-2">
            Demo Accounts — click to fill
          </p>
          {DEMO_CREDENTIALS.map((cred) => {
            const Icon = cred.icon;
            return (
              <button
                key={cred.role}
                type="button"
                onClick={() => fillCredentials(cred)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all ${cred.color} hover:shadow-sm active:scale-[0.98]`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span className="font-semibold">{cred.role}</span>
                </div>
                <div className="text-right font-mono text-xs opacity-80">
                  <div>{cred.email}</div>
                  <div>{cred.password}</div>
                </div>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-magenta-900 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-magenta-200 text-sm text-magenta-900 placeholder:text-magenta-300 outline-none focus:border-magenta-500 focus:ring-2 focus:ring-magenta-500/10 transition-all pr-12"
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

          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-magenta-500 text-white font-semibold text-sm hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.96]"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          <a href="#" className="text-xs text-magenta-500 font-medium hover:text-magenta-600">
            Forgot Password?
          </a>
        </p>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-magenta-100" />
          <span className="text-xs text-magenta-300">or</span>
          <div className="flex-1 h-px bg-magenta-100" />
        </div>

        <p className="text-center text-sm text-magenta-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-magenta-500 font-bold hover:text-magenta-600">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
