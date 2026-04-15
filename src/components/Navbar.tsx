import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="border-b border-[#D9E6F5] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-0 hover:opacity-80"
        >
          <img src="/logo.png" alt="TravelBozz" className="h-12 w-auto" />
        </button>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => navigate("/")}
            className={`text-sm font-semibold transition ${
              isActive("/")
                ? "text-[#1D63D8]"
                : "text-[#49617E] hover:text-[#1D63D8]"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigate("/planner")}
            className={`text-sm font-semibold transition ${
              isActive("/planner")
                ? "text-[#1D63D8]"
                : "text-[#49617E] hover:text-[#1D63D8]"
            }`}
          >
            Planner
          </button>
        </nav>

        <button
          onClick={() => navigate("/planner")}
          className="inline-flex items-center justify-center rounded-xl bg-[#1D63D8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1552B8]"
        >
          Get Started
        </button>
      </div>
    </header>
  );
}
