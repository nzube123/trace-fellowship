TRACE Compliance Dashboard

A responsive compliance dashboard built with Next.js, TypeScript, and Tailwind CSS for monitoring farmer EUDR compliance status across West Africa.

This project simulates part of the TRACE exporter compliance platform used by cocoa exporters to monitor farmer verification status under unreliable network conditions.

Features
Responsive mobile-first dashboard
Farmer compliance list
Status filtering
Loading skeletons
Offline detection banner
Error handling with retry
Simulated slow network conditions
Type-safe React + TypeScript architecture
Lightweight Tailwind CSS UI
Tech Stack
Next.js
React
TypeScript
Tailwind CSS
Project Structure
trace-fellowship/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│
├── components/
│   ├── dashboard.tsx
│   ├── farmer-card.tsx
│   ├── filter-bar.tsx
│   ├── loading-skeleton.tsx
│   ├── error-state.tsx
│   └── offline-banner.tsx
│
├── hooks/
│   └── use-online-status.ts
│
├── lib/
│   ├── mock-data.ts
│   └── fetch-farmers.ts
│
├── types/
│   └── farmer.ts
│
└── README.md
Getting Started
1. Clone the Repository
git clone <your-repo-url>
2. Install Dependencies
pnpm install
3. Start Development Server
pnpm dev

Open:

http://localhost:3000
Core Features
Farmer Compliance Dashboard

Displays:

Farmer name
GPS coordinates
Compliance status
Last updated timestamp
Status Filtering

Users can filter farmers by:

VERIFIED
PENDING
FLAGGED
Loading Skeletons

The dashboard uses skeleton loaders instead of spinners to improve perceived performance on slow connections.

This was important because the task specifically targeted unreliable connectivity environments across Lagos, Accra, and Abidjan.

Error Handling + Retry

When data fetching fails:

A clear error state is shown
Users can retry fetching data
The retry button re-triggers the request
Offline Detection

The app detects browser offline state using:

navigator.onLine

A persistent offline banner informs users that compliance data may be outdated.

UX Decisions

This dashboard was designed specifically for users operating under unstable internet conditions.

Key UX decisions:

Minimal lightweight UI
Reduced visual clutter
Skeleton loaders for perceived responsiveness
Persistent offline awareness
Mobile-first layout for low-end Android devices
Clear status visibility using color-coded badges
Retry-based recovery flow
Scalability Considerations

If this dashboard needed to support 500+ farmers, the following improvements would be implemented:

List virtualization using react-window
Pagination or infinite scrolling
API-backed filtering
Server-side caching
Optimized data fetching strategies
Simulated Network Conditions

The project intentionally simulates:

Slow API responses
Failed requests
Offline browser states

to reflect real-world connectivity challenges in field operations.

Design Goals

The UI was intentionally designed to be:

Lightweight
Fast
Readable
Mobile responsive
Reliable under poor connectivity

Inspired by modern SaaS dashboards like:

Vercel
Linear
Stripe
Tailwind UI
Future Improvements

Potential enhancements:

Dark mode
Real API integration
Farmer search
Map integration
Data caching
Authentication
Real-time compliance updates