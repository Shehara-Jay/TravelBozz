<!-- Copilot Instructions for TravelBozz Project -->

# TravelBozz Development Guidelines

## Project Context

**TravelBozz** is an AI-powered Sri Lanka travel planner MVP with a clean, modular architecture.

- **Frontend**: React 18 + TypeScript (Vite)
- **Backend**: Node.js (Express-ready, JSON-based for MVP)
- **Data**: JSON files in `src/data/sri_lanka/`

## Directory Structure

```
src/
├── pages/          # Pages (Home, Planner, Result)
├── components/     # Reusable UI components
├── types/          # TypeScript definitions
├── ai/             # Planning logic
├── server/         # API endpoints
├── lib/            # Utility functions
├── data/           # Static JSON data
└── styles/         # Global styles
```

## Development Practices

### TypeScript Standards
- Use `.ts` or `.tsx` extensions exclusively
- Enable strict mode in `tsconfig.json`
- Avoid `any` types
- Export clear interfaces for all data structures

### Component Guidelines
- Use functional components with React Hooks
- One component per file
- Include prop interfaces
- Add TSDoc comments on complex logic
- Keep components focused and reusable

### File Naming
- **Components**: PascalCase (e.g., `TripForm.tsx`)
- **Types**: PascalCase (e.g., `plannerInput.ts`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Data files**: snake_case (e.g., `pricing_reference.json`)

### Code Organization
- Data fetching logic in `src/data/`
- Business logic in `src/ai/`
- API handlers in `src/server/api/`
- UI helpers and formatting in `src/lib/`

## Key Types

```typescript
PlannerInput {
  destination: string;
  duration: number;
  budget: number;
  startDate: string;
  travelers: number;
  interests: string[];
}

Itinerary {
  id: string;
  title: string;
  duration: number;
  days: DayItinerary[];
  safetyAlerts: SafetyAlert[];
}
```

## Common Tasks

### Add a New Page
1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation link in navbar

### Add a New Component
1. Create in `src/components/`
2. Define props interface
3. Add TSDoc comments

### Add New Pricing Data
1. Update `src/data/sri_lanka/pricing_reference.json`
2. Update `PricingReference` type if structure changes

### Implement AI Logic
1. Add logic in `src/ai/`
2. Use existing types from `src/types/`
3. Handle errors gracefully

## API Development

### Endpoint Pattern
```typescript
export async function handleXxx(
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

## Data Files

### Structure Guidelines
- Keep JSON files organized and well-commented
- Use consistent naming for IDs (snake_case)
- Include descriptions for reference
- Version your data schema

### Available Data Files
- `destinations.json` - Tourist locations
- `transport.json` - Transportation options & costs
- `pricing_reference.json` - Activity/meal/hotel costs
- `safety_alerts.json` - Regional safety info
- `cultural_tips.json` - Etiquette & customs
- `arrival.json` - Airport/port information

## Styling

- CSS variables defined in `:root` in `src/styles/index.css`
- Mobile-first responsive design
- BEM naming convention for complex selectors
- No CSS-in-JS for MVP

### CSS Variables
```css
--primary-color: #0066cc
--secondary-color: #00aa44
--danger-color: #dd3333
--light-bg: #f5f5f5
```

## Testing & Validation

Before submitting changes:
```bash
npm run type-check   # TypeScript verification
npm run lint         # Code linting
npm run build        # Production build check
npm run dev          # Manual testing
```

## Common Patterns

### Fetching Data
```typescript
async function loadDestinations() {
  const response = await fetch('/data/destinations.json');
  return response.json();
}
```

### Error Handling
```typescript
try {
  // Operation
} catch (error) {
  const msg = error instanceof Error ? error.message : 'Unknown error';
  console.error(msg);
}
```

### Component Props
```typescript
interface ComponentProps {
  title: string;
  onSubmit: (data: FormData) => Promise<void>;
  isLoading?: boolean;
}

export const Component: React.FC<ComponentProps> = ({ ... }) => {
  // Component JSX
};
```

## Future Enhancements

When extending the project, maintain:
- Type safety across all layers
- Clean separation of concerns
- Modular, reusable components
- Comprehensive error handling
- Clear documentation

## Quick Reference

- **Dev Server**: `npm run dev` (http://localhost:5173)
- **Build**: `npm run build`
- **Check Types**: `npm run type-check`
- **Lint**: `npm run lint`
- **Reset Dependencies**: `rm -rf node_modules package-lock.json && npm install`

## Project Goals

✅ Clean, scalable architecture
✅ Full TypeScript coverage
✅ Separation of concerns
✅ Production-ready MVP
✅ Easy to extend

When making changes, prioritize these goals.
