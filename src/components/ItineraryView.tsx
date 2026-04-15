import type { Itinerary } from "../types/itinerary";

import DayCard from "./DayCard";

type ItineraryViewProps = {
  itinerary: Itinerary;
};

function extractMeta(summary: string) {
  const daysMatch = summary.match(/^(\d+)-day/);
  const paceMatch = summary.match(/for a (\w+) trip/i);
  const interestsMatch = summary.match(/focused on (.+?) with/i);
  const budgetMatch = summary.match(/with (\w+) budget/i);

  return {
    totalDays: daysMatch?.[1] ?? "",
    pace: paceMatch?.[1] ?? "",
    interests: interestsMatch?.[1] ?? "",
    budget: budgetMatch?.[1] ?? "",
  };
}

export default function ItineraryView({ itinerary }: ItineraryViewProps) {
  const meta = extractMeta(itinerary.summary);
  const arrivalCity = itinerary.route[0] ?? "Sri Lanka";

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-[#CFE0F5] bg-white p-6 shadow-[0_10px_40px_rgba(29,99,216,0.06)] md:p-8">
        <div className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-2 text-sm font-medium text-[#1D63D8]">
          Your TravelBozz plan
        </div>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
              Ready to explore Sri Lanka
            </h2>

            <p className="mt-4 text-lg leading-8 text-[#49617E]">
              {itinerary.summary}
            </p>
          </div>

          <div className="grid min-w-[260px] grid-cols-2 gap-3">
            <MetaCard label="Days" value={meta.totalDays || String(itinerary.totalDays)} />
            <MetaCard label="Arrival" value={arrivalCity} />
            <MetaCard
              label="Pace"
              value={meta.pace ? capitalize(meta.pace) : "Balanced"}
            />
            <MetaCard
              label="Budget"
              value={meta.budget ? capitalize(meta.budget) : "Mid"}
            />
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-2xl border border-[#D9E6F5] bg-[#F8FBFF] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#45607F]">
              Route overview
            </p>
            <p className="mt-3 text-base leading-7 text-[#35506E]">
              {itinerary.route.join(" → ")}
            </p>
          </div>

          <div className="rounded-2xl border border-[#CFE0F5] bg-[#EAF2FF] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#45607F]">
              Focus
            </p>
            <p className="mt-3 text-base leading-7 text-[#35506E]">
              {meta.interests
                ? capitalizePhrase(meta.interests)
                : "Balanced Sri Lanka trip"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {itinerary.days.map((day) => (
          <DayCard key={day.day} day={day} />
        ))}
      </div>
    </div>
  );
}

function MetaCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#D9E6F5] bg-[#F8FBFF] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#45607F]">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function capitalizePhrase(value: string) {
  return value
    .split(",")
    .map((part) => capitalize(part.trim()))
    .join(", ");
}