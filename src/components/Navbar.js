import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
//import logo from "../assets/images/logo.png";
import logov2 from "../assets/images/logov2.png";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const linkClass =
    "text-gray-200 hover:text-yellow-400 transition font-medium";

  return (
    <nav className="bg-[#1B1F24] border-b border-gray-700">
      <div className="mx-auto px-6 py-4 flex justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">
          {/*<span className="text-yellow-400">TASTEK</span> İNŞAAT */}
          <img onClick={() => navigate("/")}
              src= {logov2}
              alt=""
              className="h-20 w-full object-cover rounded-[2vh]"
            />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <NavLink to="/hakkimizda" className={linkClass}>
            Hakkımızda
          </NavLink>
          <NavLink to="/projeler" className={linkClass}>
            Projeler
          </NavLink>
          <NavLink to="/iletisim" className={linkClass}>
            İletişim
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1B1F24] border-t border-gray-700">
          <div className="flex flex-col px-6 py-4 gap-4">
            <NavLink onClick={() => setOpen(false)} to="/vision" className={linkClass}>
              Vizyon
            </NavLink>
            <NavLink onClick={() => setOpen(false)} to="/mission" className={linkClass}>
              Misyon
            </NavLink>
            <NavLink onClick={() => setOpen(false)} to="/projects" className={linkClass}>
              Projeler
            </NavLink>
            <NavLink onClick={() => setOpen(false)} to="/contact" className={linkClass}>
              İletişim
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
