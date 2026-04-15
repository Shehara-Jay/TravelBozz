import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D9E6F5] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="mb-4">
              <img src="/logo.png" alt="TravelBozz" className="h-10 w-auto" />
            </div>
            <p className="text-sm text-[#49617E]">
              AI-powered travel planning for Sri Lanka. Plan smarter, travel with confidence.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Product</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/planner')}
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Features
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Resources</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Sri Lanka Guide
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Safety Tips
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Budget Guide
                </a>
              </li>
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Company</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#49617E] hover:text-[#1D63D8] transition"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-[#D9E6F5] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-[#49617E]">
              © {currentYear} TravelBozz. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-[#49617E] hover:text-[#1D63D8] transition">
                Twitter
              </a>
              <a href="#" className="text-sm text-[#49617E] hover:text-[#1D63D8] transition">
                LinkedIn
              </a>
              <a href="#" className="text-sm text-[#49617E] hover:text-[#1D63D8] transition">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
