import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext.jsx";
import logo from "../assets/tiviti-logo.png";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/opportunities", label: "Opportunity Board" },
  { to: "/talent", label: "Find Talent" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="border-b border-line bg-inkdeep sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <img src={logo} alt="TIVITI" className="h-11 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-7 font-body text-sm text-mute">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-paper transition-colors">
              {link.label}
            </Link>
          ))}
          {user?.role === "admin" && (
            <Link to="/admin" className="hover:text-paper transition-colors">
              Admin
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <Link
                to={
                  user.role === "creative"
                    ? "/dashboard/creative"
                    : user.role === "client"
                    ? "/dashboard/client"
                    : "/admin"
                }
                className="text-sm font-medium text-paper hover:text-tangerine transition-colors"
              >
                {user.fullName.split(" ")[0]}
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="text-sm text-mute hover:text-magenta transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-mute hover:text-paper transition-colors">
                Sign in
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold bg-magenta text-white px-4 py-2 rounded-full hover:bg-tangerine transition-colors"
              >
                Join TIVITI
              </Link>
            </>
          )}
        </div>

        {/* Hamburger - mobile only */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`block h-0.5 w-6 bg-paper transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-paper transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-paper transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-line bg-inkdeep px-6 py-4 space-y-4">
          <div className="flex flex-col gap-3 font-body text-sm text-mute">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMenu} className="hover:text-paper transition-colors">
                {link.label}
              </Link>
            ))}
            {user?.role === "admin" && (
              <Link to="/admin" onClick={closeMenu} className="hover:text-paper transition-colors">
                Admin
              </Link>
            )}
          </div>

          <div className="border-t border-line pt-4 flex flex-col gap-3">
            {user ? (
              <>
                <Link
                  to={
                    user.role === "creative"
                      ? "/dashboard/creative"
                      : user.role === "client"
                      ? "/dashboard/client"
                      : "/admin"
                  }
                  onClick={closeMenu}
                  className="text-sm font-medium text-paper"
                >
                  {user.fullName.split(" ")[0]} — Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                    navigate("/");
                  }}
                  className="text-sm text-mute text-left"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="text-sm text-mute">
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="text-sm font-semibold bg-magenta text-white px-4 py-2 rounded-full text-center"
                >
                  Join TIVITI
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      <div className="h-[3px] bg-brand-gradient" />
    </nav>
  );
}
