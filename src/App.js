import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import Hakkimizda from "./pages/Hakkimizda";
import Iletisim from "./pages/Iletisim";
import Projeler from "./pages/Projeler";
import Proje from "./pages/Proje";
import AdminLayout from "./layouts/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProjeler from "./pages/admin/AdminProjeler";
import AdminHakkimizda from "./pages/admin/AdminHakkimizda";
import AdminIletisim from "./pages/admin/AdminIletisim";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PrivacyPolicy from "./pages/PrivacyPolicy";
function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/hakkimizda" element={<Hakkimizda />} />
        <Route path="/iletisim" element={<Iletisim />} />
        <Route path="/projeler" element={<Projeler />} />
        <Route path="/proje/:id" element={<Proje />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route
            index
            path="/admin/dashboard/projeler"
            element={
              <ProtectedRoute>
                <AdminProjeler />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard/hakkimizda"
            element={
              <ProtectedRoute>
                <AdminHakkimizda />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard/iletisim"
            element={
              <ProtectedRoute>
                <AdminIletisim />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
