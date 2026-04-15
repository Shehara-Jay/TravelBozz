import { useNavigate, useLocation } from "react-router-dom";
import ItineraryView from "../components/ItineraryView";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import type { Itinerary } from "../types/itinerary";

export default function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const itinerary = location.state?.itinerary as Itinerary | undefined;

  if (!itinerary) {
    return (
      <div className="min-h-screen bg-[#F4F8FC]">
        <Navbar />
        <div className="py-12">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h1 className="text-4xl font-bold text-[#0F172A]">No itinerary found</h1>
            <p className="mt-4 text-lg text-[#49617E]">Please create an itinerary first.</p>
            <button
              onClick={() => navigate('/planner')}
              className="mt-6 rounded-xl bg-[#1D63D8] px-6 py-3 font-semibold text-white hover:bg-[#1552B8]"
            >
              Create Itinerary
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F8FC]">
      <Navbar />

      <div className="py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <div className="inline-flex rounded-full border border-[#CFE0F5] bg-white px-4 py-2 text-sm font-medium text-[#1D63D8]">
              TravelBozz Result
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#0F172A]">
              Your itinerary is ready
            </h1>
            <p className="mt-3 text-lg leading-8 text-[#49617E]">
              Review the route, daily structure, price guidance, and safety notes.
            </p>
          </div>

          <ItineraryView itinerary={itinerary} />
        </div>
      </div>

      <Footer />
    </div>
  );
}