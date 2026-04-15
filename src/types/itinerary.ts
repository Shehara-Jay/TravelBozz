export type ItineraryDay = {
  day: number;
  location: string;
  activities: string[];
  transport?: string;
  estimatedBudget: string;
  tips: string[];
  priceTips?: string[];
  safetyTips?: string[];
  arrivalInfo?: string[];
  culturalTips?: string[];
};

export type Itinerary = {
  summary: string;
  totalDays: number;
  route: string[];
  days: ItineraryDay[];
};