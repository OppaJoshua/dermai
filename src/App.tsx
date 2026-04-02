import { Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdminLayout from "@/components/layout/AdminLayout";
import ClinicLayout from "@/components/layout/ClinicLayout";
import HomePage from "@/components/pages/user/HomePage";
import ScanSkinPage from "@/components/pages/user/ScanSkinPage";
import FindClinicsPage from "@/components/pages/user/FindClinicsPage";
import SkinLibraryPage from "@/components/pages/user/SkinLibraryPage";
import ConditionDetailPage from "@/components/pages/user/ConditionDetailPage";
import ForClinicsPage from "@/components/pages/clinic/ForClinicsPage";
import ClinicRegisterPage from "@/components/pages/clinic/ClinicRegisterPage";
import LoginPage from "@/components/pages/user/LoginPage";
import RegisterPage from "@/components/pages/user/RegisterPage";
import SubscriptionChoicePage from "@/components/pages/user/SubscriptionChoicePage";
import UserDashboard from "@/components/pages/user/UserDashboard";
import AppointmentPage from "@/components/pages/user/AppointmentPage";
import ClinicDashboardPage from "@/components/pages/clinic/ClinicDashboardPage";
import ClinicAppointmentsPage from "@/components/pages/clinic/ClinicAppointmentsPage";
import ClinicPatientsPage from "@/components/pages/clinic/ClinicPatientsPage";
import ClinicSettingsPage from "@/components/pages/clinic/ClinicSettingsPage";
import AdminDashboardPage from "@/components/pages/admin/AdminDashboardPage";
import AdminClinicManagement from "@/components/pages/admin/AdminClinicManagement";
import AdminReportsPage from "@/components/pages/admin/AdminReportsPage";
import AdminNotificationsPage from "@/components/pages/admin/AdminNotificationsPage";
import AdminSubscriptionManagement from "@/components/pages/admin/AdminSubscriptionManagement";
import AdminAiAnalysisManagement from "@/components/pages/admin/AdminAiAnalysisManagement";
import AdminUserManagement from "@/components/pages/admin/AdminUserManagement";

function App() {
  const location = useLocation();
  const isAuthPage = ["/login", "/register"].includes(location.pathname);
  const isAdminPage = location.pathname.startsWith("/admin");
  const isDashboardPage = location.pathname.startsWith("/dashboard");
  const isClinicPage =
    location.pathname === "/clinic" || location.pathname.startsWith("/clinic/");

  return (
    <Suspense fallback={<p>Loading...</p>}>
      {isAdminPage ? (
        <AdminLayout>
          <Routes>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<AdminUserManagement />} />
            <Route path="/admin/clinics" element={<AdminClinicManagement />} />
            <Route path="/admin/subscriptions" element={<AdminSubscriptionManagement />} />
            <Route path="/admin/ai-analyses" element={<AdminAiAnalysisManagement />} />
            <Route path="/admin/reports" element={<AdminReportsPage />} />
            <Route path="/admin/notifications" element={<AdminNotificationsPage />} />
          </Routes>
        </AdminLayout>
      ) : isClinicPage ? (
        <ClinicLayout>
          <Routes>
            <Route path="/clinic" element={<ClinicDashboardPage />} />
            <Route path="/clinic/appointments" element={<ClinicAppointmentsPage />} />
            <Route path="/clinic/patients" element={<ClinicPatientsPage />} />
            <Route path="/clinic/settings" element={<ClinicSettingsPage />} />
          </Routes>
        </ClinicLayout>
      ) : (
        <>
          {!isAuthPage && !isDashboardPage && !isClinicPage && <Navbar />}
          <Routes>
            <Route
              path="/"
              element={<HomePage />}
            />
            <Route path="/scan" element={<ScanSkinPage />} />
            <Route path="/clinics" element={<FindClinicsPage />} />
            <Route path="/library" element={<SkinLibraryPage />} />
            <Route path="/library/:id" element={<ConditionDetailPage />} />
            <Route path="/for-clinics" element={<ForClinicsPage />} />
            <Route
              path="/for-clinics/register"
              element={<ClinicRegisterPage />}
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/register/subscription" element={<SubscriptionChoicePage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/dashboard/clinics" element={<FindClinicsPage />} />
          </Routes>
          {!isAuthPage && !isDashboardPage && !isClinicPage && <Footer />}
        </>
      )}
    </Suspense>
  );
}

export default App;
