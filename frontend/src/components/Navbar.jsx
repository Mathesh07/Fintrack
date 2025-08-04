import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, LayoutDashboard, TrendingUp, TrendingDown, Repeat } from "lucide-react";

// --- UI Improvement: Map icons to navigation items for a richer UI ---
const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Income", path: "/income", icon: TrendingUp },
  { name: "Expenses", path: "/expenses", icon: TrendingDown },
  { name: "Transactions", path: "/transactions", icon: Repeat },
];

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    // No need to force reload, React Router will handle the view change
  };

  return (
    // --- UI Improvement: Added a subtle bottom border ---
    <nav className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-3 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
      {/* --- UI Improvement: Updated logo color to blue --- */}
      <Link to="/dashboard" className="text-2xl font-bold text-blue-600">
        FinTrack
      </Link>

      {/* --- UI Improvement: Centered navigation with modern active state --- */}
      <div className="hidden md:flex gap-2 items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600" // Active state with a soft blue background
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <item.icon size={16} />
            {item.name}
          </NavLink>
        ))}
      </div>

      {/* --- UI Improvement: Styled logout button for consistency --- */}
      <div className="flex items-center">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-rose-500 transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;