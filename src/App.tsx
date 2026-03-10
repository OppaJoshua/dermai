import { Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdminLayout from "@/components/layout/AdminLayout";
import HomePage from "@/components/pages/HomePage";
import ScanSkinPage from "@/components/pages/ScanSkinPage";
import FindClinicsPage from "@/components/pages/FindClinicsPage";
import SkinLibraryPage from "@/components/pages/SkinLibraryPage";
import ConditionDetailPage from "@/components/pages/ConditionDetailPage";
import ForClinicsPage from "@/components/pages/ForClinicsPage";
import ClinicRegisterPage from "@/components/pages/ClinicRegisterPage";
import LoginPage from "@/components/pages/LoginPage";
import RegisterPage from "@/components/pages/RegisterPage";
import UserDashboard from "@/components/pages/UserDashboard";
import AdminDashboardPage from "@/components/pages/admin/AdminDashboardPage";
import AdminClinicManagement from "@/components/pages/admin/AdminClinicManagement";
import AdminReportsPage from "@/components/pages/admin/AdminReportsPage";

function App() {
  const location = useLocation();
  const isAuthPage = ["/login", "/register"].includes(location.pathname);
  const isAdminPage = location.pathname.startsWith("/admin");
  const isDashboardPage = location.pathname === "/dashboard";

  return (
    <Suspense fallback={<p>Loading...</p>}>
      {isAdminPage ? (
        <AdminLayout>
          <Routes>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/clinics" element={<AdminClinicManagement />} />
            <Route path="/admin/reports" element={<AdminReportsPage />} />
          </Routes>
        </AdminLayout>
      ) : (
        <>
          {!isAuthPage && !isDashboardPage && <Navbar />}
          <Routes>
            <Route
              path="/"
              element={<HomePage className="flex h-[1875px] content-start" />}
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
            <Route path="/dashboard" element={<UserDashboard />} />
          </Routes>
          {!isAuthPage && !isDashboardPage && <Footer />}
        </>
      )}
    </Suspense>
  );
}

export default App;
