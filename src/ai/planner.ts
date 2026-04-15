import destinations from "../data/sri_lanka/destinations.json";
import transport from "../data/sri_lanka/transport.json";
import pricing from "../data/sri_lanka/pricing_reference.json";
import safety from "../data/sri_lanka/safety_alerts.json";
import arrival from "../data/sri_lanka/arrival.json";
import cultural from "../data/sri_lanka/cultural_tips.json";

import type {
  PlannerInput,
  TravelInterest,
  TravelPace,
} from "../types/plannerInput";
import type { Itinerary, ItineraryDay } from "../types/itinerary";

type Destination = {
  name: string;
  region?: string;
  tags: string[];
  ideal_stay_days: number;
  nearby_next_stops?: string[];
  notes?: string;
  pace?: string;
  best_for?: string[];
  highlights?: string[];
  activities?: string[];
  secondary_activities?: string[];
};

type TransportLeg = {
  from: string;
  to: string;
  primary_mode: string;
  typical_duration_hours: number;
  planner_note?: string;
  booking_note?: string;
};

type PricingItem = {
  category: string;
  unit?: string;
  currency?: string;
  reference_range?: number[];
  note: string;
};

type SafetyItem = {
  context: string;
  warning: string;
  what_to_say: string;
  severity: string;
};

type ArrivalData = {
  arrival_tips?: string[];
  airport_transport?: {
    recommended_options?: string[];
    notes?: string[];
  };
  sim_cards?: {
    notes?: string[];
  };
  money?: {
    notes?: string[];
  };
};

type CulturalItem = {
  topic: string;
  tips: string[];
};

const destinationData = destinations as Destination[];
const transportData = transport as TransportLeg[];
const pricingData = pricing as PricingItem[];
const safetyData = safety as SafetyItem[];
const arrivalData = arrival as ArrivalData;
const culturalData = cultural as CulturalItem[];

function matchesInterest(tags: string[], interests: TravelInterest[]) {
  return interests.some((interest) => tags.includes(interest));
}

function getMatchingDestinations(input: PlannerInput): Destination[] {
  const matches = destinationData.filter((destination) =>
    matchesInterest(destination.tags, input.interests),
  );

  if (matches.length === 0) {
    return destinationData.slice(0, Math.min(input.days, 3));
  }

  return matches;
}

function getMaxStops(days: number, pace: TravelPace): number {
  if (days <= 3) {
    return pace === "fast" ? 2 : 1;
  }

  if (days <= 5) {
    if (pace === "relaxed") return 2;
    if (pace === "balanced") return 2;
    return 3;
  }

  if (days <= 7) {
    if (pace === "relaxed") return 2;
    if (pace === "balanced") return 3;
    return 4;
  }

  if (pace === "relaxed") return 3;
  if (pace === "balanced") return 4;
  return 4;
}

function scoreDestination(destination: Destination, input: PlannerInput): number {
  let score = 0;

  for (const interest of input.interests) {
    if (destination.tags.includes(interest)) score += 3;
    if (destination.best_for?.includes(interest)) score += 2;
  }

  if (destination.name.toLowerCase() === input.arrivalCity.toLowerCase()) {
    score += 2;
  }

  if (input.pace === "relaxed" && destination.pace === "slow") {
    score += 2;
  }

  if (input.pace === "balanced" && destination.pace === "medium") {
    score += 2;
  }

  if (input.pace === "fast" && destination.pace === "fast") {
    score += 2;
  }

  return score;
}

function sortDestinationsForInput(
  input: PlannerInput,
  matched: Destination[],
): Destination[] {
  return [...matched].sort((a, b) => {
    const aScore = scoreDestination(a, input);
    const bScore = scoreDestination(b, input);
    return bScore - aScore;
  });
}

function areConnected(from: Destination, to: Destination): boolean {
  return (
    from.nearby_next_stops?.includes(to.name) === true ||
    transportData.some((leg) => leg.from === from.name && leg.to === to.name)
  );
}

function sharesTooMuchOverlap(a: Destination, b: Destination): boolean {
  const aSet = new Set(a.tags);
  const overlapCount = b.tags.filter((tag) => aSet.has(tag)).length;

  if (a.name === b.name) return true;

  return overlapCount >= 2 && a.region === b.region;
}

function pickNextBestConnectedStop(
  current: Destination,
  candidates: Destination[],
  selected: Destination[],
): Destination | undefined {
  const unused = candidates.filter(
    (candidate) => !selected.some((item) => item.name === candidate.name),
  );

  const connected = unused.filter((candidate) => areConnected(current, candidate));

  if (connected.length === 0) {
    return unused[0];
  }

  const notTooSimilar = connected.find(
    (candidate) => !sharesTooMuchOverlap(current, candidate),
  );

  return notTooSimilar ?? connected[0];
}

function buildRoute(input: PlannerInput, matched: Destination[]): Destination[] {
  const ranked = sortDestinationsForInput(input, matched);
  const selected: Destination[] = [];
  const maxStops = getMaxStops(input.days, input.pace);

  const arrivalStop = destinationData.find(
    (d) => d.name.toLowerCase() === input.arrivalCity.toLowerCase(),
  );

  if (arrivalStop) {
    selected.push(arrivalStop);
  } else if (ranked.length > 0) {
    selected.push(ranked[0]);
  }

  while (selected.length < maxStops) {
    const current = selected[selected.length - 1];
    if (!current) break;

    const next = pickNextBestConnectedStop(current, ranked, selected);
    if (!next) break;

    selected.push(next);
  }

  if (selected.length === 0 && destinationData.length > 0) {
    selected.push(destinationData[0]);
  }

  return selected;
}

function findTransportLeg(from: string, to: string): TransportLeg | undefined {
  return transportData.find((item) => item.from === from && item.to === to);
}

function findTransport(from: string, to: string): string | undefined {
  const leg = findTransportLeg(from, to);
  if (!leg) return undefined;
  return `${leg.primary_mode} • ~${leg.typical_duration_hours}h`;
}

function isLongTravelDay(leg?: TransportLeg): boolean {
  if (!leg) return false;
  return leg.typical_duration_hours >= 5;
}

function getPriceTips(location: string): string[] {
  const tips: string[] = [];

  const tukTuk = pricingData.find((item) => item.category === "tuk_tuk");
  const meal = pricingData.find((item) => item.category === "local_meal");

  if (tukTuk?.reference_range) {
    tips.push(
      `Tuk-tuk reference: ${tukTuk.reference_range[0]}-${tukTuk.reference_range[1]} ${tukTuk.currency ?? "LKR"} per km.`,
    );
  }

  if (meal?.reference_range) {
    tips.push(
      `Local meal reference: ${meal.reference_range[0]}-${meal.reference_range[1]} ${meal.currency ?? "LKR"} per person.`,
    );
  }

  if (
    location === "Mirissa" ||
    location === "Galle" ||
    location === "Ella" ||
    location === "Colombo"
  ) {
    tips.push("Tourist-heavy areas may start with higher opening prices.");
  }

  return tips;
}

function getSafetyTips(location: string, day: number): string[] {
  const tips: string[] = [];

  if (day === 1) {
    const airportSafety = safetyData.find(
      (item) => item.context === "airport_arrival",
    );

    if (airportSafety) {
      tips.push(airportSafety.warning);
      tips.push(`Try saying: "${airportSafety.what_to_say}"`);
    }
  }

  if (location === "Colombo" || location === "Galle") {
    const touristArea = safetyData.find(
      (item) => item.context === "tourist_area",
    );
    if (touristArea) {
      tips.push(touristArea.warning);
    }
  }

  return tips;
}

function getArrivalInfo(day: number): string[] {
  if (day !== 1) return [];

  const info: string[] = [];

  if (arrivalData.arrival_tips?.length) {
    info.push(...arrivalData.arrival_tips);
  }

  if (arrivalData.airport_transport?.recommended_options?.length) {
    info.push(
      `Transport options: ${arrivalData.airport_transport.recommended_options.join(", ")}.`,
    );
  }

  if (arrivalData.sim_cards?.notes?.length) {
    info.push(...arrivalData.sim_cards.notes.slice(0, 1));
  }

  if (arrivalData.money?.notes?.length) {
    info.push(...arrivalData.money.notes.slice(0, 1));
  }

  return info;
}

function getCulturalTips(location: string): string[] {
  const tips: string[] = [];

  const templeTips = culturalData.find((item) => item.topic === "temple_visit");
  const etiquetteTips = culturalData.find(
    (item) => item.topic === "general_etiquette",
  );

  if (
    location === "Kandy" ||
    location === "Dambulla" ||
    location === "Sigiriya"
  ) {
    if (templeTips) tips.push(...templeTips.tips);
  }

  if (etiquetteTips?.tips?.length) {
    tips.push(...etiquetteTips.tips.slice(0, 1));
  }

  return tips;
}

function getTravelDayTips(leg?: TransportLeg): string[] {
  if (!leg) return [];

  const tips: string[] = [];

  if (leg.planner_note) {
    tips.push(leg.planner_note);
  }

  if (leg.booking_note) {
    tips.push(leg.booking_note);
  }

  if (isLongTravelDay(leg)) {
    tips.push("This is a long transfer day, so keep the rest of the day light.");
  }

  return tips;
}

function getActivitySetForStay(stop: Destination, stayIndex: number): string[] {
  if (stayIndex === 0) {
    return stop.activities?.length ? stop.activities : [];
  }

  if (stayIndex === 1 && stop.secondary_activities?.length) {
    return stop.secondary_activities;
  }

  if (stayIndex >= 2) {
    return [
      `Enjoy a slower day in ${stop.name}`,
      `Use free time for flexible local exploration`,
    ];
  }

  return stop.activities?.length ? stop.activities : [];
}

function getArrivalDayActivities(stop: Destination): string[] {
  if (stop.name === "Colombo") {
    return [
      "Arrive and check in",
      "Set up SIM card and cash needs",
      "Take a light evening walk at Galle Face Green",
    ];
  }

  if (stop.name === "Negombo") {
    return [
      "Arrive and check in",
      "Set up SIM card and cash needs",
      "Relax by Negombo Beach",
    ];
  }

  const firstActivities = stop.activities?.slice(0, 2) ?? [];
  if (firstActivities.length > 0) {
    return ["Arrive and check in", ...firstActivities];
  }

  return [`Arrive in ${stop.name}`, `Settle in and rest`];
}

function getDepartureDayActivities(stop: Destination): string[] {
  if (stop.name === "Colombo") {
    return [
      "Pack up and check out",
      "Do a light final city stop if time allows",
      "Transfer for departure",
    ];
  }

  if (stop.name === "Negombo") {
    return [
      "Pack up and check out",
      "Enjoy a short beachside morning if time allows",
      "Transfer for departure",
    ];
  }

  const lightActivity = stop.secondary_activities?.[0] || stop.activities?.[0];
  if (lightActivity) {
    return ["Pack up and check out", lightActivity, "Prepare for onward transfer"];
  }

  return [`Wrap up your stay in ${stop.name}`, "Prepare for departure"];
}

function buildActivities(
  stop: Destination,
  isFirstDay: boolean,
  isLastDay: boolean,
  isTravelDay: boolean,
  stayIndex: number,
  longTravelDay: boolean,
): string[] {
  if (isFirstDay) {
    return getArrivalDayActivities(stop);
  }

  if (isLastDay) {
    return getDepartureDayActivities(stop);
  }

  const plannedActivities = getActivitySetForStay(stop, stayIndex);

  if (longTravelDay) {
    if (plannedActivities.length > 0) {
      return [`Travel to ${stop.name}`, plannedActivities[0]];
    }
    return [`Travel to ${stop.name}`, `Check in and rest`];
  }

  if (isTravelDay) {
    if (plannedActivities.length > 0) {
      return [`Transfer to ${stop.name}`, ...plannedActivities.slice(0, 1)];
    }
    return [`Transfer to ${stop.name}`, `Light exploration in ${stop.name}`];
  }

  if (plannedActivities.length > 0) {
    return plannedActivities;
  }

  return [`Continue exploring ${stop.name}`];
}

function allocateDaysAcrossStops(
  routeStops: Destination[],
  totalDays: number,
): number[] {
  if (routeStops.length === 0) return [];

  const allocations = routeStops.map((stop) =>
    Math.max(1, stop.ideal_stay_days || 1),
  );
  let allocatedTotal = allocations.reduce((sum, value) => sum + value, 0);

  while (allocatedTotal > totalDays) {
    const index = allocations.findIndex((value) => value > 1);
    if (index === -1) break;
    allocations[index] -= 1;
    allocatedTotal -= 1;
  }

  while (allocatedTotal < totalDays) {
    const lastIndex = allocations.length - 1;
    allocations[lastIndex] += 1;
    allocatedTotal += 1;
  }

  return allocations;
}

export function createBaseItinerary(input: PlannerInput): Itinerary {
  const matched = getMatchingDestinations(input);
  const routeStops = buildRoute(input, matched);
  const allocatedDays = allocateDaysAcrossStops(routeStops, input.days);

  const days: ItineraryDay[] = [];
  let currentDay = 1;

  for (let i = 0; i < routeStops.length && currentDay <= input.days; i++) {
    const stop = routeStops[i];
    const stayDays = allocatedDays[i] ?? 1;

    for (let d = 0; d < stayDays && currentDay <= input.days; d++) {
      const previousStop = i > 0 && d === 0 ? routeStops[i - 1] : undefined;
      const transportLeg =
        previousStop ? findTransportLeg(previousStop.name, stop.name) : undefined;
      const longTravelDay = isLongTravelDay(transportLeg);
      const isFirstDay = currentDay === 1;
      const isLastDay = currentDay === input.days;

      const plannerTips: string[] = [];
      if (stop.notes) {
        plannerTips.push(stop.notes);
      }

      if (isFirstDay) {
        plannerTips.push("Keep the first day flexible after arrival.");
      }

      if (isLastDay) {
        plannerTips.push(
          "Keep the final day lighter to allow time for packing and transfers.",
        );
      }

      plannerTips.push(...getTravelDayTips(transportLeg));

      days.push({
        day: currentDay,
        location: stop.name,
        activities: buildActivities(
          stop,
          isFirstDay,
          isLastDay,
          Boolean(previousStop),
          d,
          longTravelDay,
        ),
        transport:
          previousStop ? findTransport(previousStop.name, stop.name) : undefined,
        estimatedBudget: input.budget,
        tips: plannerTips,
        priceTips: getPriceTips(stop.name),
        safetyTips: getSafetyTips(stop.name, currentDay),
        arrivalInfo: getArrivalInfo(currentDay),
        culturalTips: getCulturalTips(stop.name),
      });

      currentDay += 1;
    }
  }

  while (days.length < input.days) {
    const lastStop = routeStops[routeStops.length - 1];
    const nextDay = days.length + 1;
    const isLastDay = nextDay === input.days;

    days.push({
      day: nextDay,
      location: lastStop.name,
      activities: isLastDay
        ? getDepartureDayActivities(lastStop)
        : [
            `Enjoy a slower day in ${lastStop.name}`,
            `Use free time for flexible local exploration`,
          ],
      estimatedBudget: input.budget,
      tips: isLastDay
        ? ["Keep the final day lighter to allow time for packing and transfers."]
        : ["Use this day for rest or flexible exploration."],
      priceTips: getPriceTips(lastStop.name),
      safetyTips: getSafetyTips(lastStop.name, nextDay),
      arrivalInfo: getArrivalInfo(nextDay),
      culturalTips: getCulturalTips(lastStop.name),
    });
  }

  return {
    summary: `${input.days}-day Sri Lanka itinerary for a ${input.pace} trip focused on ${input.interests.join(", ")} with ${input.budget} budget guidance.`,
    totalDays: input.days,
    route: routeStops.map((stop) => stop.name),
    days,
  };
}