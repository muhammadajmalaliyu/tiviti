import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext.jsx";
import logo from "../assets/tiviti-logo.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="border-b border-line bg-inkdeep sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="TIVITI" className="h-11 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-7 font-body text-sm text-mute">
          <Link to="/" className="hover:text-paper transition-colors">
            Home
          </Link>
          <Link to="/opportunities" className="hover:text-paper transition-colors">
            Opportunity Board
          </Link>
          <Link to="/talent" className="hover:text-paper transition-colors">
            Find Talent
          </Link>
          <Link to="/about" className="hover:text-paper transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-paper transition-colors">
            Contact
          </Link>
          {user?.role === "admin" && (
            <Link to="/admin" className="hover:text-paper transition-colors">
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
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
                className="text-sm font-semibold bg-magenta text-inkdeep px-4 py-2 rounded-full hover:bg-tangerine transition-colors"
              >
                Join TIVITI
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="h-[3px] bg-brand-gradient" />
    </nav>
  );
}
