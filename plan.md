# PantryWise Frontend Development Plan

> **Project:** PantryWise – Smart Pantry & Food Waste Tracker
>
> **Scope:** Frontend Only
>
> **Framework:** React.js (JavaScript)
>
> **Build Tool:** Vite
>
> **Styling:** Tailwind CSS
>
> **Animation:** Framer Motion
>
> **Routing:** React Router DOM
>
> **HTTP Client:** Axios
>
> **Charts:** Recharts
>
> **State Management:** Context API + React Hooks
>
> **Notifications:** React Hot Toast
>
> **Icons:** React Icons
>
> **No TypeScript**

---

# Objective

Develop a modern, production-ready frontend for PantryWise.

The UI should resemble products like Apple, Notion, Linear, Arc Browser and Vercel.

The overall experience should emphasize:

* Minimalism
* Large white spaces
* Excellent typography
* Smooth animations
* Clean layouts
* Responsive design
* Accessibility
* Component reusability

The frontend should be fully prepared for backend integration but should initially support dummy/mock data.

---

# UI Design Guidelines

## Design Language

* Editorial layout
* Minimal interface
* Spacious components
* Soft rounded corners
* Subtle shadows
* Elegant animations
* High readability

Avoid:

* Busy dashboards
* Heavy gradients
* Bright saturated colors
* Large borders
* Material Design look

---

## Color Palette

Background:

* White
* Slate-50

Primary Text:

* Slate-900

Secondary Text:

* Slate-600

Borders:

* Slate-200

Accent:

* Emerald-500

Warning:

* Amber-500

Danger:

* Red-500

Success:

* Green-500

Dark Mode:

* Slate-950
* Slate-900
* Slate-800

---

## Typography

Primary Font:

Inter

Fallback:

System UI

Typography hierarchy:

* Display
* H1
* H2
* H3
* Body
* Caption

Maintain generous spacing between sections.

---

# Tech Stack

* React
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* Framer Motion
* Recharts
* React Hot Toast
* React Icons
* Day.js
* clsx

---

# Project Structure

```
src/

assets/
    images/
    icons/
    illustrations/

components/
    ui/
    layout/
    auth/
    dashboard/
    pantry/
    analytics/
    common/

context/
    AuthContext.jsx
    ThemeContext.jsx

hooks/
    useAuth.js
    useTheme.js
    useDebounce.js
    usePagination.js

layouts/
    DashboardLayout.jsx
    AuthLayout.jsx

pages/
    auth/
    dashboard/
    pantry/
    analytics/
    profile/
    error/

routes/
    AppRoutes.jsx
    ProtectedRoute.jsx
    GuestRoute.jsx

services/
    api.js
    authService.js
    itemService.js
    dashboardService.js
    analyticsService.js
    userService.js

utils/
    constants.js
    helpers.js
    formatDate.js
    expiry.js
    storage.js

data/
    dummyDashboard.js
    dummyItems.js
    dummyAnalytics.js

styles/
    globals.css

App.jsx
main.jsx
```

---

# Phase 1 — Project Setup

## Goal

Prepare the React application with all required dependencies and project structure.

### Tasks

* Configure Vite React project (already created)
* Install project dependencies
* Configure Tailwind CSS
* Configure React Router
* Configure Axios
* Configure absolute import aliases (optional)
* Create environment variables
* Setup folder structure
* Remove default starter code
* Configure global styles
* Setup theme colors
* Setup reusable spacing variables

### Deliverables

* Running React application
* Tailwind working
* Routing configured
* Axios configured
* Folder structure complete

---

# Phase 2 — Design System

## Goal

Build a reusable component library before creating pages.

### Components

Create reusable UI components:

* Button
* Input
* TextArea
* Select
* Checkbox
* Badge
* Card
* Modal
* Drawer
* Loader
* Skeleton
* Toast Provider
* Empty State
* Confirmation Dialog
* Avatar
* Dropdown
* Tooltip

Each component should support:

* Variants
* Sizes
* Disabled state
* Loading state
* Accessibility

### Deliverables

Reusable UI library.

---

# Phase 3 — Application Layout

## Goal

Create the global application shell.

### Layout

Desktop:

```
Sidebar

Top Navigation

Content Area
```

Mobile:

```
Top Navbar

Hamburger Menu

Drawer Navigation
```

### Sidebar

Navigation links:

* Dashboard
* Pantry
* Analytics
* Add Item
* Profile

Bottom:

* Theme Toggle
* Logout

### Navbar

Contains:

* Page Title
* Search
* Notifications
* Theme Toggle
* User Avatar

### Deliverables

Responsive application layout.

---

# Phase 4 — Routing

Create application routing.

Routes:

```
/

login

register

dashboard

items

items/new

items/:id/edit

analytics

profile

404
```

Implement:

* Protected Routes
* Guest Routes
* Redirects

---

# Phase 5 — Authentication

Pages:

* Login
* Register

Features:

* Form validation
* Loading states
* Error handling
* JWT storage
* Auto login
* Logout
* Protected routes

Create:

AuthContext

Store:

* user
* token
* loading

Axios interceptor should automatically attach JWT.

---

# Phase 6 — Dashboard

Create the main dashboard.

Sections:

## Hero

Welcome message

Current date

Quick action button

---

## Summary Cards

* Total Items
* Expiring Soon
* Expired Items
* Categories

---

## Charts

Using Recharts.

Include:

* Inventory Trend
* Category Distribution
* Expiry Timeline

---

## Recent Items

Show latest pantry items.

Each card should contain:

* Item
* Category
* Expiry
* Status

---

## Quick Actions

Buttons:

* Add Item
* View Pantry
* Analytics

---

Use skeleton loading while data loads.

---

# Phase 7 — Pantry Management

Create Pantry page.

Features:

View Modes:

* Grid
* Table

Search

Pagination

Sorting

Filters

Filter options:

* Category
* Expired
* Expiring Soon
* Fresh
* Recently Added

Actions:

* View
* Edit
* Delete

Delete should use confirmation modal.

Each item should display:

* Name
* Quantity
* Category
* Expiry
* Remaining Days
* Status

---

# Phase 8 — Add & Edit Item

Create reusable form.

Fields:

* Item Name
* Quantity
* Category
* Purchase Date
* Expiry Date
* Notes

Validation:

* Required fields
* Quantity > 0
* Expiry after purchase

Show success toast.

Redirect after save.

---

# Phase 9 — Analytics

Create analytics dashboard.

Charts:

* Monthly Waste
* Category Breakdown
* Expiry Distribution
* Inventory Growth

Statistics:

* Total Waste
* Items Saved
* Average Shelf Life
* Highest Waste Category

Filters:

* Date Range
* Category

---

# Phase 10 — Profile

Sections:

* User Information
* Avatar
* Statistics
* Theme
* Logout

Optional:

* Change Password
* Preferences

---

# Phase 11 — API Layer

Create services.

```
api.js

authService.js

itemService.js

dashboardService.js

analyticsService.js

userService.js
```

Axios should include:

* Request interceptor
* Response interceptor
* Global error handling

All API logic must remain outside components.

---

# Phase 12 — Context & Hooks

Contexts:

* AuthContext
* ThemeContext

Custom Hooks:

* useAuth
* useTheme
* useDebounce
* usePagination

---

# Phase 13 — Animations

Use Framer Motion.

Animate:

* Page transitions
* Cards
* Sidebar
* Drawer
* Modals
* Toasts
* Dropdowns
* Empty states
* Loading transitions

Animations should remain subtle and fast.

---

# Phase 14 — Dark Mode

Implement complete dark mode.

Requirements:

* Toggle button
* Persist preference
* Smooth transition
* All components supported

---

# Phase 15 — Responsive Design

Support:

* Mobile
* Tablet
* Laptop
* Desktop

Requirements:

* Responsive sidebar
* Responsive tables
* Responsive charts
* Responsive forms

---

# Phase 16 — Loading & Error States

Implement:

Loading:

* Spinner
* Skeleton

Errors:

* API errors
* Empty data
* Network issues
* 404
* 500

Each page should gracefully handle failure.

---

# Phase 17 — Dummy Data

Before backend integration, use mock data.

Create:

```
dummyDashboard.js

dummyItems.js

dummyAnalytics.js
```

All pages should function without a backend.

---

# Phase 18 — Polish

Improve:

* Consistent spacing
* Better animations
* Better typography
* Better empty states
* Hover effects
* Accessibility

Remove duplicated code.

---

# Phase 19 — Performance

Optimize:

* React.memo
* useMemo
* useCallback
* Lazy Loading
* Code Splitting
* Suspense

Reduce unnecessary renders.

---

# Phase 20 — Production Ready

Before completion ensure:

* No console errors
* No unused components
* Consistent naming
* Responsive on all devices
* Dark mode complete
* API ready
* Error boundaries
* Toast notifications
* Accessibility support
* Lighthouse optimization
* Clean folder structure
* Clean commit-ready code

---

# Coding Standards

* Functional components only.
* Use JavaScript only (no TypeScript).
* Keep components under ~250 lines where practical.
* Extract repeated UI into reusable components.
* Avoid inline styles unless absolutely necessary.
* Keep business logic outside JSX.
* Prefer composition over duplication.
* Use descriptive file and variable names.
* Separate UI, state management, and API logic.
* Follow consistent formatting across the project.

---

# Implementation Order

```
1. Project Setup
2. Design System
3. Global Layout
4. Routing
5. Authentication
6. Dashboard
7. Pantry CRUD
8. Add/Edit Forms
9. Analytics
10. Profile
11. API Layer
12. Context & Hooks
13. Animations
14. Dark Mode
15. Responsive Design
16. Loading & Error States
17. Dummy Data
18. UI Polish
19. Performance Optimization
20. Production Readiness
```

---

# Definition of Done

The frontend is considered complete when:

* All pages are fully functional.
* All routes are implemented.
* All UI components are reusable.
* Dummy data can drive the entire application.
* Backend integration requires only replacing service implementations.
* The application is responsive, animated, accessible, and production-ready.
* The overall experience reflects a premium editorial SaaS product with clean layouts, generous whitespace, and subtle interactions inspired by Apple, Notion, and Linear.
