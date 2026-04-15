import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import HotelIcon from "@mui/icons-material/Hotel";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SecurityIcon from "@mui/icons-material/Security";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F172A]">
      <Navbar />

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center rounded-full border border-[#CFE0F5] bg-white px-4 py-2 text-sm font-medium text-[#1D63D8]">
              Sri Lanka travel planning, reimagined
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Plan Sri Lanka Smarter.
              <br />
              Travel With Confidence.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#49617E]">
              TravelBozz helps travelers build realistic Sri Lanka itineraries with
              arrival help, reference price guidance, and practical safety insights.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/planner')}
                className="inline-flex items-center justify-center rounded-xl bg-[#1D63D8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1552B8]"
              >
                Start Planning
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-10">
              <div>
                <p className="text-4xl font-bold text-[#1D63D8]">4</p>
                <p className="mt-1 text-sm text-[#49617E]">Core features</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-[#1D63D8]">1</p>
                <p className="mt-1 text-sm text-[#49617E]">Country to start</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-[#1D63D8]">100%</p>
                <p className="mt-1 text-sm text-[#49617E]">Coverage</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-[#CFE0F5] bg-[#EAF2FF] p-6 shadow-[0_10px_40px_rgba(29,99,216,0.08)]">
            <div className="space-y-4">
              <FeaturePreviewCard
                icon={<HotelIcon sx={{ fontSize: 32, color: "#1D63D8" }} />}
                title="Arrival Essentials"
                description="SIM, currency, airport transfers"
              />
              <FeaturePreviewCard
                icon={<AutoAwesomeIcon sx={{ fontSize: 32, color: "#1D63D8" }} />}
                title="AI Itinerary Planner"
                description="Personalized day-by-day planning"
              />
              <FeaturePreviewCard
                icon={<AttachMoneyIcon sx={{ fontSize: 32, color: "#1D63D8" }} />}
                title="Fair Price Guidance"
                description="Reference prices for tourists"
              />
              <FeaturePreviewCard
                icon={<SecurityIcon sx={{ fontSize: 32, color: "#1D63D8" }} />}
                title="Safety Alerts"
                description="Local warning signals and traveler tips"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-[#D9E6F5] bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-4xl font-bold tracking-tight">
                Everything you need for a smart first release
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#49617E]">
                TravelBozz v1 stays focused on practical planning, not feature overload.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <FeatureCard
                title="Arrival Essentials"
                description="Quick first-day guidance for airport transfer, SIM setup, and early money tips."
              />
              <FeatureCard
                title="AI Itinerary Planning"
                description="Generate a structured Sri Lanka route based on days, interests, pace, and budget."
              />
              <FeatureCard
                title="Price Awareness"
                description="Show travelers reference price ranges for common expenses and tourist-heavy areas."
              />
              <FeatureCard
                title="Safety Intelligence"
                description="Surface practical warnings and simple scripts for common travel friction points."
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function FeaturePreviewCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="mt-0.5">{icon}</div>
        <div>
          <h3 className="text-lg font-semibold text-[#0F172A]">{title}</h3>
          <p className="mt-1 text-[#49617E]">{description}</p>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-[#D9E6F5] bg-[#F8FBFF] p-6">
      <h3 className="text-xl font-semibold text-[#0F172A]">{title}</h3>
      <p className="mt-3 leading-7 text-[#49617E]">{description}</p>
    </div>
  );
}