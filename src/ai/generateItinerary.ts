import type { PlannerInput } from "../types/plannerInput";
import type { Itinerary } from "../types/itinerary";
import { createBaseItinerary } from "./planner";

export async function generateItinerary(
  input: PlannerInput,
): Promise<Itinerary> {
  return createBaseItinerary(input);
}