import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TripForm from "../components/TripForm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import type { PlannerInput } from "../types/plannerInput";
import { createItinerary } from "../server/api/itinerary";

export default function Planner() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(input: PlannerInput) {
    try {
      setLoading(true);
      const result = await createItinerary(input);
      // Navigate to result page with itinerary data
      navigate('/result', { state: { itinerary: result } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F8FC]">
      <Navbar />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-3xl">
          <div className="mb-4 inline-flex rounded-full border border-[#CFE0F5] bg-white px-4 py-2 text-sm font-medium text-[#1D63D8]">
            TravelBozz Planner
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#0F172A] md:text-5xl">
            Build your Sri Lanka trip in minutes
          </h1>

          <p className="mt-4 text-lg leading-8 text-[#49617E]">
            Pick your trip length, budget, pace, and interests. TravelBozz will
            generate a practical route with price guidance and safety-aware tips.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-[#CFE0F5] bg-white p-6 shadow-[0_10px_40px_rgba(29,99,216,0.06)] md:p-8">
            <TripForm onSubmit={handleSubmit} loading={loading} />
          </div>

          <div className="rounded-[28px] border border-[#CFE0F5] bg-[#EAF2FF] p-6 md:p-8">
            <h2 className="text-2xl font-bold text-[#0F172A]">
              What your plan includes
            </h2>

            <div className="mt-6 space-y-4">
              <PlannerInfoCard
                title="Day-by-day route"
                description="A simple itinerary structure that is easy to read and realistic to follow."
              />
              <PlannerInfoCard
                title="Budget guidance"
                description="Reference price notes for common traveler spending categories."
              />
              <PlannerInfoCard
                title="Safety insights"
                description="Practical warnings for common tourist situations and arrival decisions."
              />
              <PlannerInfoCard
                title="Sri Lanka-first logic"
                description="Designed around your local destination dataset, not random generic travel outputs."
              />
            </div>
          </div>
        </div>
      </div>
      </section>

      <Footer />
    </div>
  );
}

function PlannerInfoCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white p-5">
      <h3 className="text-lg font-semibold text-[#0F172A]">{title}</h3>
      <p className="mt-2 leading-7 text-[#49617E]">{description}</p>
    </div>
  );
}