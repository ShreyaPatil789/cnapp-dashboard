# CNAPP Dashboard

A React dashboard application built for the Frontend Trainee assignment. All categories and widgets are rendered dynamically from a JSON configuration, and state changes (adding, removing, and toggling widgets) are managed with Redux Toolkit and persisted in `localStorage`.

**Live Demo:** https://cnapp-dashboard-two.vercel.app/

## Features

- **Dynamic JSON-driven layout**: Categories (`CSPM`, `CWPP`, `Image`, `Ticket`) and their widgets are defined in `src/data/dashboardData.json`.
- **Add custom widgets**: Click **Add Widget +** in the toolbar or inside any category section to open the slide-over drawer, add a widget name and text, and save it to that category.
- **Toggle & remove widgets**: Remove any widget directly with the `×` icon on the card, or uncheck it from the category list inside the **Add Widget** drawer. User-created custom widgets can also be permanently deleted from the drawer.
- **Live widget search**: Search across all widget names, text, and categories from the top search bar. Hidden matches are noted with a quick link to re-enable them.
- **State management & persistence**: Uses Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) with automatic `localStorage` persistence. Use the `⋮` menu in the toolbar to reset to the default dashboard at any time.
- **Charts & UI**: Responsive 3-column grid featuring SVG donut charts (`Cloud Accounts`, `Cloud Account Risk Assessment`), empty-state cards (`CWPP Dashboard`), and stacked horizontal bar charts (`Registry Scan`).

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data
    │   └── dashboardData.json
    ├── store
    │   ├── store.js
    │   └── dashboardSlice.js
    └── components
        ├── Header.jsx
        ├── DashboardToolbar.jsx
        ├── CategorySection.jsx
        ├── WidgetCard.jsx
        ├── AddWidgetPlaceholder.jsx
        ├── AddWidgetDrawer.jsx
        ├── DonutChart.jsx
        └── StackedBarChart.jsx
```

## Run Locally

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Steps

1. Clone the repository or extract the project zip:
   ```bash
   cd Project1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```
