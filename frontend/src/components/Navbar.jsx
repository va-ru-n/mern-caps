import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `text-sm transition ${isActive ? "text-white" : "text-slate-300 hover:text-white"}`;

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-[2rem] border border-white/10 bg-black/45 px-6 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg font-black text-white">
            H
          </div>
          <p className="text-[2rem] font-black leading-none tracking-tight text-white">HackHub</p>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="/hackathons" className={linkClass}>
            Hackathons
          </NavLink>
          <NavLink to="/hackathons" className={linkClass}>
            Discover
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Workspace
              </NavLink>
              <NavLink to="/profile" className={linkClass}>
                Profile
              </NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs capitalize text-slate-300 sm:inline-flex">
                {user.name} - {user.role}
              </span>
              <button type="button" className="button-secondary" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="button-secondary">
                Log in
              </Link>
              <Link to="/signup" className="button-primary">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
