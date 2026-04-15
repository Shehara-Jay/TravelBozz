import type { PlannerInput } from "../../types/plannerInput";
import { generateItinerary } from "../../ai/generateItinerary";

export async function createItinerary(input: PlannerInput) {
  return generateItinerary(input);
}