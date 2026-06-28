# PantryWise

Smart Pantry & Food Waste Tracker — a modern, production-ready frontend built with React, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React 19 (JavaScript)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (CSS-first config)
- **Routing:** React Router DOM v7
- **HTTP Client:** Axios
- **Animation:** Framer Motion
- **Charts:** Recharts
- **State:** Context API + React Hooks
- **Notifications:** React Hot Toast
- **Icons:** React Icons
- **Date handling:** Day.js

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── assets/          # Images, icons, illustrations
├── components/      # Reusable components
│   ├── ui/          # Design system (Button, Input, Card, Modal, ...)
│   ├── layout/      # Sidebar, Navbar, MobileNav
│   ├── common/      # ErrorBoundary
│   ├── dashboard/   # Dashboard-specific components
│   ├── pantry/      # Pantry-specific components
│   └── analytics/   # Analytics-specific components
├── context/         # AuthContext, ThemeContext
├── hooks/           # useAuth, useTheme, useDebounce, usePagination
├── layouts/         # DashboardLayout, AuthLayout
├── pages/           # Route pages (auth, dashboard, pantry, analytics, profile, error)
├── routes/          # AppRoutes, ProtectedRoute, GuestRoute
├── services/        # API layer (api.js + resource services)
├── utils/           # constants, helpers, formatDate, expiry, storage
├── data/            # Dummy/mock data
├── styles/          # globals.css
├── App.jsx
└── main.jsx
```

## Features

- 🔐 Authentication (login/register) with JWT storage & protected routes
- 📊 Dashboard with summary cards, charts, and recent items
- 🥫 Pantry management with grid/table views, search, filters, sorting, pagination
- ➕ Add/edit items with form validation
- 📈 Analytics with waste tracking and inventory growth charts
- 👤 Profile page with editable info and preferences
- 🌗 Full dark mode support with persisted preference
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth Framer Motion animations throughout

## Backend Integration

The app currently runs on mock data (`USE_DUMMY = true` in each service). To connect a real backend:

1. Set `VITE_API_BASE_URL` in `.env`
2. Flip `USE_DUMMY` to `false` in the service files under `src/services/`
3. Ensure your API matches the expected response shapes
