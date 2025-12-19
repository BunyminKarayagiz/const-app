import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FiHome, FiFileText, FiMail } from "react-icons/fi";

const AdminDashboard = () => {
  const location = useLocation();

  const linkClasses = (path) =>
    `flex items-center px-4 py-2 rounded hover:bg-gray-700 transition-colors ${
      location.pathname === path ? "bg-gray-700" : ""
    }`;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white flex flex-col shadow-lg">
        <h2 className="text-2xl font-bold p-6 border-b border-gray-700">
          Admin Panel
        </h2>
        <nav className="flex-1 p-4 space-y-2">
          <NavLink to="/admin/dashboard/projeler" className={linkClasses("/admin/dashboard/projeler")}>
            <FiFileText className="mr-2" /> Projeler
          </NavLink>
          <NavLink to="/admin/dashboard/hakkimizda" className={linkClasses("/admin/dashboard/hakkimizda")}>
            <FiHome className="mr-2" /> Hakkımızda
          </NavLink>
          <NavLink to="/admin/dashboard/iletisim" className={linkClasses("/admin/dashboard/iletisim")}>
            <FiMail className="mr-2" /> İletişim
          </NavLink>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button className="w-full bg-red-600 hover:bg-red-700 py-2 rounded transition-colors">
            Çıkış Yap
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;
