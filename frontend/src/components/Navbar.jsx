import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Activity, LogOut, Menu, X } from "lucide-react";

function Navbar() {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-lg shadow-sm px-4 sm:px-10 flex items-center justify-between z-50 border-b border-gray-100">

        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 sm:gap-3 cursor-pointer group z-50" onClick={() => setMobileMenuOpen(false)}>
          <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md transform group-hover:rotate-6 transition-all">
            <Activity className="text-white h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Habito
          </h1>
        </Link>

        {/* Desktop Nav Links */}
        {user && (
          <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium text-[15px] absolute left-1/2 transform -translate-x-1/2">
            <li>
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-lg transition-colors ${isActive('/dashboard') ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'hover:text-indigo-600 hover:bg-indigo-50/50'}`}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/today"
                className={`px-3 py-2 rounded-lg transition-colors ${isActive('/today') ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'hover:text-indigo-600 hover:bg-indigo-50/50'}`}
              >
                Today
              </Link>
            </li>
            <li>
              <Link
                to="/habits"
                className={`px-3 py-2 rounded-lg transition-colors ${isActive('/habits') ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'hover:text-indigo-600 hover:bg-indigo-50/50'}`}
              >
                Habits
              </Link>
            </li>
          </ul>
        )}

        {/* User Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-100 to-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-semibold text-gray-700">{user.name.split(' ')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors bg-gray-50 hover:bg-red-50 px-3 py-2 rounded-lg border border-transparent shadow-sm hover:border-red-100"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="px-5 py-2.5 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors">Login</Link>
              <Link to="/signup" className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5">Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
        style={{ paddingTop: '5rem' }}
      >
        <div className="px-6 py-4 flex flex-col h-full overflow-y-auto">
          {user ? (
            <>
              {/* User Profiling config inside mobile menu */}
              <div className="flex items-center gap-3 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-purple-100 to-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200 text-lg">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{user.name}</h3>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-4 rounded-xl font-semibold text-lg transition-colors ${isActive('/dashboard') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/today"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-4 rounded-xl font-semibold text-lg transition-colors ${isActive('/today') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  Today's Focus
                </Link>
                <Link
                  to="/habits"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-4 rounded-xl font-semibold text-lg transition-colors ${isActive('/habits') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  All Habits
                </Link>
              </div>

              <div className="mt-auto pt-6 border-t border-slate-100 pb-8">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 text-red-600 font-bold bg-red-50 hover:bg-red-100 p-4 rounded-xl transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-4 mt-8">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full p-4 text-center font-bold text-indigo-600 bg-indigo-50 rounded-xl"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full p-4 text-center font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;