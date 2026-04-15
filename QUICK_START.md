# Quick Start Guide - TravelBozz

## Installation & Running

```bash
# Navigate to the project
cd "c:\Users\Maneesha\OneDrive\Desktop\New folder"

# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Organization Quick Reference

### 📄 Pages (User Views)
- `src/pages/Home.tsx` - Landing page with features
- `src/pages/Planner.tsx` - Trip planning interface
- `src/pages/Result.tsx` - Itinerary results display

### 🧩 Components (Reusable UI)
- `src/components/TripForm.tsx` - Collects user input (destination, duration, budget, etc.)
- `src/components/ItineraryView.tsx` - Displays full itinerary
- `src/components/DayCard.tsx` - Shows activities/costs for each day

### 🧠 AI & Logic
- `src/ai/planner.ts` - Main planning engine (has validateInput, estimateBudgetPerDay)
- `src/ai/generateItinerary.ts` - Generates day-by-day itineraries

### 🗂️ Data
- `src/data/sri_lanka/destinations.json` - Tourist spots (6 locations)
- `src/data/sri_lanka/pricing_reference.json` - Costs for activities/meals/hotels
- `src/data/sri_lanka/transport.json` - Transportation options
- `src/data/sri_lanka/safety_alerts.json` - Safety info by region
- `src/data/sri_lanka/cultural_tips.json` - Etiquette & cultural guides
- `src/data/sri_lanka/arrival.json` - Airport/port information

### 📦 Types (TypeScript Interfaces)
- `src/types/plannerInput.ts` - User input interface
- `src/types/itinerary.ts` - Itinerary structure, Activity, Meal, SafetyAlert, etc.

### 🔧 Utilities
- `src/lib/utils.ts` - Helper functions (formatCurrency, formatDate, calculateDays, etc.)

### 🌐 API (Backend Ready)
- `src/server/api/itinerary.ts` - Itinerary endpoints (POST, GET)

### 🎨 Styling
- `src/styles/index.css` - Global styles with CSS variables
- `src/App.tsx` - Main app component with routing

## Common Tasks

### Add a New Tourist Destination
Edit `src/data/sri_lanka/destinations.json`:
```json
{
  "id": "new_place",
  "name": "Place Name",
  "region": "Region Name",
  "description": "Description",
  "bestTimeToVisit": ["January", "February"],
  "categories": ["cultural", "beach"]
}
```

### Add a New Activity Price
Edit `src/data/sri_lanka/pricing_reference.json`:
```json
{
  "category": "activities",
  "type": "new_activity",
  "average_price_usd": 50,
  "description": "Description"
}
```

### Add a New Component
1. Create `src/components/YourComponent.tsx`
2. Define TypeScript interface for props
3. Export component with default export
4. Use in pages or other components

Example:
```typescript
import React from 'react';

interface YourComponentProps {
  title: string;
  onClick: () => void;
}

export const YourComponent: React.FC<YourComponentProps> = ({ title, onClick }) => {
  return <div onClick={onClick}>{title}</div>;
};

export default YourComponent;
```

### Add a New Function to AI Logic
Edit `src/ai/planner.ts`:
```typescript
export function myNewFunction(param: string): number {
  // Implementation
  return 0;
}
```

### Add a New API Endpoint
Edit `src/server/api/itinerary.ts`:
```typescript
export async function handleNewRequest(
  req: Request<Params, Body, Response>,
  res: Response
): Promise<void> {
  try {
    // Implementation
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, error: message });
  }
}
```

## File Naming Convention

- **Components**: `PascalCase.tsx` (e.g., `TripForm.tsx`, `DayCard.tsx`)
- **Types**: `PascalCase.ts` (e.g., `plannerInput.ts`, `itinerary.ts`)
- **Utilities**: `camelCase.ts` (e.g., `utils.ts`, `helpers.ts`)
- **Data files**: `snake_case.json` (e.g., `pricing_reference.json`, `safety_alerts.json`)
- **Pages**: `PascalCase.tsx` (e.g., `Home.tsx`, `Planner.tsx`)

## Key Type Definitions

### PlannerInput
```typescript
{
  destination: string;      // Where to go
  duration: number;         // Days
  budget: number;          // USD total
  startDate: string;       // ISO date
  travelers: number;       // How many people
  interests: string[];     // Budget, culture, adventure, etc.
  mobilityNeeds?: string;  // Optional
}
```

### Itinerary
```typescript
{
  id: string;
  title: string;
  duration: number;
  totalBudget: number;
  startDate: string;
  days: DayItinerary[];    // Array of daily plans
  safetyAlerts: SafetyAlert[];
}
```

### DayItinerary
```typescript
{
  day: number;
  title: string;
  activities: Activity[];
  meals: Meal[];
  accommodation?: Accommodation;
  estimatedCost: number;
  safetyTips: string[];
}
```

## Routing Structure

```
/ 
├── Home page (landing)
├── /planner
│   └── Trip planning page
└── /result/:itineraryId
    └── Itinerary results page
```

Routes are defined in `src/App.tsx` using React Router.

## CSS Variables (Available in All Styles)

```css
--primary-color: #0066cc        /* Blue */
--secondary-color: #00aa44      /* Green */
--danger-color: #dd3333         /* Red */
--warning-color: #ffaa00        /* Orange */
--light-bg: #f5f5f5            /* Light gray background */
--dark-text: #333333           /* Dark text */
--border-color: #dddddd        /* Border gray */
--spacing-unit: 8px            /* Base spacing */
```

Use in your CSS:
```css
.myClass {
  color: var(--primary-color);
  background: var(--light-bg);
  padding: calc(var(--spacing-unit) * 2);
}
```

## Available npm Scripts

```bash
npm run dev            # Start development server (auto-reload)
npm run build          # Create production-optimized build
npm run preview        # Preview the built version locally
npm run type-check     # Check TypeScript for errors
npm run lint           # Run ESLint (if configured)
```

## Debugging Tips

1. **Check browser console** for React errors
2. **Use React DevTools browser extension** to inspect components
3. **Check build errors**: `npm run build`
4. **Check type errors**: `npm run type-check`
5. **Look at error messages** - they're usually descriptive!

## Performance Notes

- Vite gives instant HMR (Hot Module Reload) on save
- Build is optimized (~240 KB gzipped, quite reasonable for SPA)
- CSS variables reduce redundancy
- Component splitting keeps code organized

## What's Ready to Use

✅ React Router for multi-page navigation
✅ TypeScript types for all data
✅ CSS styling framework
✅ Utility functions (formatting, calculations)
✅ Sample data in JSON
✅ API endpoint structure (backend needs implementation)
✅ Component architecture
✅ Form with validation

## What Needs Implementation

❌ Real AI for itinerary generation (currently stub)
❌ Express backend server setup
❌ Database integration
❌ User authentication
❌ API integration (form submission to backend)
❌ Real data fetching from API

## Folder Structure at a Glance

```
src/
├── pages/              # Main pages (Home, Planner, Result)
├── components/         # Reusable UI (TripForm, Itinerary, DayCard)
├── types/             # TypeScript interfaces (plannerInput, itinerary)
├── ai/                # Business logic (planner, generateItinerary)
├── server/api/        # API endpoints (itinerary handlers)
├── lib/               # Utils (formatCurrency, formatDate, etc.)
├── data/sri_lanka/    # JSON data (destinations, pricing, safety, etc.)
├── styles/            # Global CSS (index.css)
├── App.tsx            # Router setup
└── main.tsx           # Entry point
```

## Let's Get Coding! 🚀

1. Start the dev server: `npm run dev`
2. Open http://localhost:5173
3. Edit a file and watch it reload instantly
4. Check browser console for errors
5. Build when ready: `npm run build`

Enjoy building TravelBozz!
