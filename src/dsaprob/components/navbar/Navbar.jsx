import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  Code2,
  Search,
  Bell,
  UserRound,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Command,
  LogOut,
  UserCircle,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";

export default function Navbar({ mobileMenu, setMobileMenu }) {
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  const { user, profile, signOut, loading } = useAuth();

  // SEARCH
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/code-studio/problems?search=${encodeURIComponent(search.trim())}`
    );

    setSearch("");
  };

  // STUDENT INFORMATION
  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Developer";

  const avatar =
    profile?.avatar_url ||
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture;

  // LOGOUT
  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        console.error("Logout failed:", error.message);
        return;
      }

      setProfileOpen(false);
      navigate("/code-studio", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-[#101010]/95 px-4 text-[#F2F0E6] backdrop-blur-xl sm:px-6">

      {/* BRAND */}
      <div className="flex shrink-0 items-center gap-3">
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-[#F2F0E6] transition hover:bg-white/10 lg:hidden"
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>

        <NavLink to="/code-studio" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0440B] text-white">
            <Code2 size={19} />
          </div>

          <div>
            <h1 className="text-[15px] font-extrabold tracking-tight text-[#F2F0E6]">
              INVIANTS
            </h1>

            <p className="text-[9px] font-bold tracking-[0.2em] text-[#85847E]">
              CODE STUDIO
            </p>
          </div>
        </NavLink>
      </div>

      {/* SEARCH */}
      <form
        onSubmit={handleSearch}
        className="mx-6 hidden w-full max-w-md items-center gap-3 rounded-lg border border-white/10 bg-[#191919] px-3.5 py-2.5 transition-all focus-within:border-[#F0440B] focus-within:bg-[#1D1D1D] md:flex"
      >
        <Search size={16} className="shrink-0 text-[#85847E]" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search problems, topics..."
          className="w-full bg-transparent text-xs text-[#F2F0E6] outline-none placeholder:text-[#77766F]"
        />

        <kbd className="flex items-center gap-1 rounded-md border border-white/10 bg-[#242424] px-2 py-1 text-[10px] text-[#85847E]">
          <Command size={10} />
          K
        </kbd>
      </form>

      {/* HEADER ACTIONS */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* LEARNING BADGE */}
        <div className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
          <Sparkles size={14} className="text-[#F0440B]" />

          <span className="text-[11px] font-semibold text-[#D8D6CD]">
            Keep Learning
          </span>
        </div>

        {/* NOTIFICATIONS */}
        <button
          title="Notifications"
          className="relative rounded-lg p-2.5 text-[#B7B5AD] transition hover:bg-white/10 hover:text-[#F2F0E6]"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#F0440B]" />
        </button>

        <div className="mx-1 hidden h-7 w-px bg-white/10 sm:block" />

        {/* AUTH LOADING */}
        {loading ? (
          <div className="h-9 w-20 animate-pulse rounded-lg bg-white/10" />
        ) : user ? (

          /* LOGGED IN USER */
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              title="User profile"
              aria-expanded={profileOpen}
              className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-white/[0.06]"
            >
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#242424] text-[#F0440B]">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={16} />
                )}
              </div>

              <div className="hidden text-left sm:block">
                <p className="max-w-[110px] truncate text-xs font-bold text-[#F2F0E6]">
                  {fullName}
                </p>

                <p className="text-[10px] text-[#85847E]">
                  Student Account
                </p>
              </div>

              <ChevronDown
                size={14}
                className={`hidden text-[#85847E] transition sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* DROPDOWN */}
            {profileOpen && (
              <>
                <button
                  aria-label="Close profile menu"
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setProfileOpen(false)}
                />

                <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#191919] shadow-2xl">

                  <div className="border-b border-white/10 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#242424] text-[#F0440B]">
                        {avatar ? (
                          <img
                            src={avatar}
                            alt={fullName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound size={18} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">
                          {fullName}
                        </p>

                        <p className="truncate text-xs text-[#85847E]">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/code-studio/profile");
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#D8D6CD] transition hover:bg-white/5"
                    >
                      <UserCircle size={17} />
                      My Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      <LogOut size={17} />
                      {loggingOut ? "Signing out..." : "Logout"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

        ) : (

          /* GUEST USER */
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/code-studio/login")}
              className="rounded-lg px-3 py-2 text-xs font-semibold text-[#D8D6CD] transition hover:bg-white/10 hover:text-white"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/code-studio/signup")}
              className="rounded-lg bg-[#F0440B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#D83B09]"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}