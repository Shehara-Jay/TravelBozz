import { useState } from "react";
import type {
  BudgetLevel,
  PlannerInput,
  TravelInterest,
  TravelPace,
} from "../types/plannerInput";

type TripFormProps = {
  onSubmit: (input: PlannerInput) => void;
  loading?: boolean;
};

const interestOptions: TravelInterest[] = [
  "beach",
  "culture",
  "wildlife",
  "nature",
  "food",
  "city",
  "scenic",
];

export default function TripForm({ onSubmit, loading = false }: TripFormProps) {
  const [days, setDays] = useState(7);
  const [budget, setBudget] = useState<BudgetLevel>("mid");
  const [pace, setPace] = useState<TravelPace>("balanced");
  const [arrivalCity, setArrivalCity] = useState("Colombo");
  const [interests, setInterests] = useState<TravelInterest[]>(["culture"]);

  function toggleInterest(value: TravelInterest) {
    setInterests((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload: PlannerInput = {
      days,
      budget,
      pace,
      arrivalCity,
      interests,
    };

    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Trip length">
          <input
            type="number"
            min={1}
            max={21}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full rounded-2xl border border-[#CFE0F5] bg-[#F8FBFF] px-4 py-3 text-[#0F172A] outline-none transition focus:border-[#1D63D8]"
          />
        </Field>

        <Field label="Arrival city">
          <input
            type="text"
            value={arrivalCity}
            onChange={(e) => setArrivalCity(e.target.value)}
            className="w-full rounded-2xl border border-[#CFE0F5] bg-[#F8FBFF] px-4 py-3 text-[#0F172A] outline-none transition focus:border-[#1D63D8]"
          />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Budget">
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value as BudgetLevel)}
            className="w-full rounded-2xl border border-[#CFE0F5] bg-[#F8FBFF] px-4 py-3 text-[#0F172A] outline-none transition focus:border-[#1D63D8]"
          >
            <option value="low">Low</option>
            <option value="mid">Mid</option>
            <option value="high">High</option>
          </select>
        </Field>

        <Field label="Travel pace">
          <select
            value={pace}
            onChange={(e) => setPace(e.target.value as TravelPace)}
            className="w-full rounded-2xl border border-[#CFE0F5] bg-[#F8FBFF] px-4 py-3 text-[#0F172A] outline-none transition focus:border-[#1D63D8]"
          >
            <option value="relaxed">Relaxed</option>
            <option value="balanced">Balanced</option>
            <option value="fast">Fast</option>
          </select>
        </Field>
      </div>

      <Field label="Interests">
        <div className="flex flex-wrap gap-3">
          {interestOptions.map((interest) => {
            const active = interests.includes(interest);

            return (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition ${
                  active
                    ? "border-[#1D63D8] bg-[#1D63D8] text-white"
                    : "border-[#CFE0F5] bg-[#F8FBFF] text-[#0F172A] hover:bg-[#EAF2FF]"
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </Field>

      <div className="rounded-3xl border border-[#D9E6F5] bg-[#F8FBFF] p-5">
        <h3 className="text-lg font-semibold text-[#0F172A]">What happens next</h3>
        <p className="mt-2 leading-7 text-[#49617E]">
          TravelBozz will generate a simple Sri Lanka route, assign daily stops,
          and include price guidance, arrival help, and safety notes where useful.
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-2xl bg-[#1D63D8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1552B8] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Generating itinerary..." : "Generate itinerary"}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-[#0F172A]">
        {label}
      </label>
      {children}
    </div>
  );
}