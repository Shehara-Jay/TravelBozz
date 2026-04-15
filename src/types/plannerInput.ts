export type BudgetLevel = "low" | "mid" | "high";

export type TravelPace = "relaxed" | "balanced" | "fast";

export type TravelInterest =
  | "beach"
  | "culture"
  | "wildlife"
  | "nature"
  | "food"
  | "city"
  | "scenic";

export type PlannerInput = {
  days: number;
  budget: BudgetLevel;
  interests: TravelInterest[];
  pace: TravelPace;
  arrivalCity: string;
};