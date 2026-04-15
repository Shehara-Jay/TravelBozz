import type { ItineraryDay } from "../types/itinerary";

type DayCardProps = {
  day: ItineraryDay;
};

export default function DayCard({ day }: DayCardProps) {
  const hasActivities = day.activities.length > 0;
  const hasPlannerNotes = day.tips.length > 0;
  const hasPriceTips = Boolean(day.priceTips?.length);
  const hasSafetyTips = Boolean(day.safetyTips?.length);
  const hasArrivalInfo = Boolean(day.arrivalInfo?.length);
  const hasCulturalTips = Boolean(day.culturalTips?.length);

  return (
    <div className="rounded-[28px] border border-[#CFE0F5] bg-white p-6 shadow-[0_6px_24px_rgba(29,99,216,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#6B85A3]">
            Day {day.day}
          </p>
          <h3 className="mt-1 text-2xl font-bold text-[#0F172A]">{day.location}</h3>
        </div>

        <span className="rounded-full bg-[#EAF2FF] px-3 py-1 text-sm font-medium text-[#1D63D8]">
          {day.estimatedBudget} budget
        </span>
      </div>

      <div className="mt-6 grid gap-4">
        {hasActivities && (
          <SectionCard
            title="Activities"
            items={day.activities}
            variant="default"
          />
        )}

        {day.transport && (
          <SingleSectionCard
            title="Transport"
            text={day.transport}
            variant="softBlue"
          />
        )}

        {hasArrivalInfo && (
          <SectionCard
            title="Arrival essentials"
            items={day.arrivalInfo ?? []}
            variant="softBlue"
          />
        )}

        {hasSafetyTips && (
          <SectionCard
            title="Safety tips"
            items={day.safetyTips ?? []}
            variant="warning"
          />
        )}

        {hasPriceTips && (
          <SectionCard
            title="Price guidance"
            items={day.priceTips ?? []}
            variant="softBlue"
          />
        )}

        {hasCulturalTips && (
          <SectionCard
            title="Cultural tips"
            items={day.culturalTips ?? []}
            variant="default"
          />
        )}

        {hasPlannerNotes && (
          <SectionCard
            title="Planner notes"
            items={day.tips}
            variant="muted"
          />
        )}
      </div>
    </div>
  );
}

function SectionCard({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: "default" | "softBlue" | "warning" | "muted";
}) {
  const classes = {
    default: "border-[#D9E6F5] bg-[#F8FBFF]",
    softBlue: "border-[#CFE0F5] bg-[#EAF2FF]",
    warning: "border-[#F4D7AE] bg-[#FFF8EC]",
    muted: "border-[#E3EAF4] bg-[#FAFCFE]",
  };

  return (
    <div className={`rounded-2xl border p-4 ${classes[variant]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#45607F]">
        {title}
      </p>

      <ul className="mt-3 space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 text-[#35506E]">
            <span className="mt-[10px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#6A89B1]" />
            <span className="leading-7">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SingleSectionCard({
  title,
  text,
  variant,
}: {
  title: string;
  text: string;
  variant: "softBlue";
}) {
  const classes = {
    softBlue: "border-[#CFE0F5] bg-[#EAF2FF]",
  };

  return (
    <div className={`rounded-2xl border p-4 ${classes[variant]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#45607F]">
        {title}
      </p>
      <p className="mt-3 leading-7 text-[#35506E]">{text}</p>
    </div>
  );
}