# Finance Dashboard UI

## Overview

A clean and interactive finance dashboard built to visualize personal financial activity. The focus is on clarity, usability, and realistic UI patterns rather than overengineering.

## Features

* **Dashboard Overview**

  * Summary cards (Income, Expense, Balance)
  * Time-based trend visualization (custom SVG line chart)
  * Category breakdown (bar chart)

* **Transactions**

  * List with date, amount, category, and type
  * Filter by type (income/expense)
  * Search by category
  * Empty state handling

* **Role-Based UI (Simulated)**

  * Viewer: read-only
  * Admin: can add transactions (UI-level simulation)

* **Insights**

  * Highest spending category
  * Net savings
  * Total transactions

* **UI/UX**

  * Dark/Light theme toggle
  * Smooth animations (CSS + SVG draw effect)
  * Responsive layout
  * Color-coded financial data

## Technical Approach

* Built with React + TypeScript (Vite)
* Component-based architecture:

  * `Card` (summary)
  * `Transaction` (table)
  * `Chart` (custom SVG charts)
* State managed using React hooks
* No external charting libraries (custom implementation for flexibility and performance)

## Key Decisions

* Prioritized **readability and UX clarity** over heavy libraries
* Used **custom SVG charts** to avoid dependency overhead and demonstrate understanding
* Implemented **theme system using CSS variables** for scalability

## Setup

```bash
npm install
npm run dev
```

## Future Improvements

* Add/edit transaction functionality (modal + form)
* Persist data using localStorage or API
* Advanced filtering (date range, category grouping)
* Export data (CSV/JSON)

---

**Focus:** clean UI, thoughtful interactions, and practical frontend architecture.
