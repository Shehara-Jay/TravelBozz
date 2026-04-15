# TravelBozz - AI-Powered Sri Lanka Travel Planner MVP

A full-stack web application that generates personalized travel itineraries for Sri Lanka with price awareness and safety tips.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Project Overview

**TravelBozz** is an MVP designed to help travelers plan trips to Sri Lanka with AI-powered itinerary generation, budget tracking, safety alerts, and cultural guidance.

## Tech Stack

- **Frontend**: React 18 + TypeScript (Vite)
- **Backend**: Node.js (Express-ready, JSON-based for MVP)
- **Data**: JSON files
- **Routing**: React Router v6
- **Styling**: CSS3

## Architecture

```
src/
├── pages/               # Page components (Home, Planner, Result)
├── components/          # Reusable UI (TripForm, ItineraryView, DayCard)
├── data/               # Static JSON data sources
├── types/              # TypeScript definitions
├── ai/                 # Planning logic (planner, generateItinerary)
├── server/             # API endpoints
├── lib/                # Utilities (formatting, calculations)
└── styles/             # Global styles
```

## Key Features

- **Clean Architecture**: Separation of data, logic, API, and UI
- **Type Safe**: Full TypeScript coverage
- **Modular**: Reusable components and utilities
- **Extensible**: Easy to add features and integrate real AI/DB

## Data Files

- `destinations.json` - Tourist destinations
- `arrival.json` - Airport/port info
- `transport.json` - Transportation costs
- `pricing_reference.json` - Activity/meal/lodge costs
- `safety_alerts.json` - Regional safety info
- `cultural_tips.json` - Cultural etiquette

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview build
- `npm run lint` - Run linter
- `npm run type-check` - TypeScript check

## Component Structure

```
App
├── Home (landing page)
├── Planner → TripForm
└── Result → ItineraryView → DayCard(s)
```

## API Ready Endpoints

```
POST /api/itinerary      # Generate new itinerary
GET /api/itinerary/:id   # Fetch specific itinerary
```

## Next Steps

1. Add real AI service integration
2. Connect to a database
3. Implement user authentication
4. Add maps visualization
5. Build mobile app (React Native)

## Standards

- TypeScript everywhere (`.ts`, `.tsx`)
- Functional components with React Hooks
- PascalCase for types/components, camelCase for functions
- One component per file
- Full JSDoc on complex logic

## Troubleshooting

```bash
# Port in use?
npm run dev -- --port 3000

# Fix deps
rm -rf node_modules package-lock.json && npm install
```

For detailed documentation, see the comments in source files and data examples.
```
