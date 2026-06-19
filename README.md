# TaskFlow - Organize Smarter. Achieve Faster.

TaskFlow is a premium, production-ready SaaS task management and productivity platform inspired by industry leading systems like Notion, ClickUp, Linear, and Asana. 

Built with React.js, Tailwind CSS v4, Framer Motion, and React Router DOM, it delivers a high-fidelity visual experience with pixel-perfect alignment, dynamic glassmorphism, responsive sidebar grids, customized interactive SVG charts, deadline alerts, and automatic Local Storage persistence.

---

## 🚀 Key Features

*   **SaaS-Style Core Interface**: Collapsible responsive sidebars, contextual navigation headers, notification panels, and profile tags.
*   **Dual Mode Theme System**: Custom CSS-First Light and Dark mode options matching specific HSL guidelines with smooth transitions.
*   **Unified Task Management**: CRUD operations including title entries, descriptions, category groupings, priority indicators, due date-time grids, quick check completion circles, duplication, and task archiving.
*   **Advanced Sorting & Multi-Filters**: Filter by category, status, priority, and date limits. Sort tasks dynamically by newest, oldest, priority levels, or due-soon deadlines.
*   **Dynamic Productivity Indicators**: Displays a circular SVG progress gauge calculating completing percentages (`Score = (Completed / Total) * 100`) in real time, with interval metrics for daily, weekly, and monthly completions.
*   **Deadline Alerts Notification Drawer**: Auto-generated notifications for due today and overdue active items with mark-as-read and clear actions.
*   **Portability (JSON Import/Export)**: Download workspace tasks to local JSON files and restore states on upload.
*   **Sleek Animations**: Splash page loaders, page routing slider transitions, task exit fading, and responsive side drawers built via Framer Motion.
*   **Data Recovery**: Automatically syncs tasks, themes, alerts, and settings in browser `localStorage`.

---

## 🛠️ Technology Stack

*   **Core Logic**: React.js 19 + React DOM
*   **Build Bundler**: Vite 8
*   **Styling Engine**: Tailwind CSS v4
*   **Animation System**: Framer Motion 11
*   **Routing**: React Router DOM 7
*   **Icons Grid**: React Icons (Fi icons)
*   **Data Persistence**: HTML5 Window Local Storage API

---

## 📁 Folder Structure

```
src/
├── assets/                  # Graphics and branding SVGs
├── components/
│   ├── AnalyticsCard.jsx    # Metric statistic indicators
│   ├── Charts.jsx           # Animated SVG Donut, Bar, and Timeline logs
│   ├── DashboardLayout.jsx  # Persistent sub-page sidebar layout wrapper
│   ├── Footer.jsx           # Premium developer credit attribution footer
│   ├── Navbar.jsx           # Landing top header and menu controls
│   ├── NotificationPanel.jsx # Notification slide-out drawer
│   ├── ProgressRing.jsx     # SVG linear gradient completion loader
│   ├── Sidebar.jsx          # Desktop persistent/mobile drawer side navbar
│   ├── TaskCard.jsx         # Contextual item card with micro-actions
│   ├── TaskForm.jsx         # Adding & editing modal fields
│   └── ThemeToggle.jsx      # Spring rotating toggle sun/moon icon
├── context/
│   ├── TaskContext.jsx      # Global Task CRUD and Notification state Provider
│   └── ThemeContext.jsx     # Dark & Light class system toggle Provider
├── hooks/
│   ├── useLocalStorage.js   # LocalStorage sync wrapper hook
│   └── useTheme.js          # Theme context selector
├── pages/
│   ├── Analytics.jsx        # Complete metrics dashboard
│   ├── Calendar.jsx         # Interactive dates agenda schedule grid
│   ├── Dashboard.jsx        # Project overview widget pages
│   ├── Home.jsx             # SaaS Marketing Landing page
│   ├── Settings.jsx         # Configuration settings & Import/Export
│   └── Tasks.jsx            # Board tasks grid list
├── routes/
│   └── AppRoutes.jsx        # Nested routes mapping
├── utils/
│   ├── analyticsHelpers.js  # Productivity score math
│   └── taskHelpers.js       # File download and date indicators
├── App.jsx                  # Splash loaders and router mounting
└── main.jsx                 # Global root rendering
```

---

## 💻 Installation & Setup

1.  **Clone the workspace directory**:
    ```bash
    git clone <repository-url>
    cd Task-4
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the Local Development Server**:
    ```bash
    npm run dev
    ```
    *Open `http://localhost:5173` in your browser to inspect.*

4.  **Create Production Bundles**:
    ```bash
    npm run build
    ```
    *Builds production assets inside the `./dist` folder.*

---

## 🛡️ Recruiter Highlights & Design Choices

1.  **Zero External Chart Bloat**: All charts on the Dashboard and Analytics sections (Donut chart, Bar chart, Progress ring) are computed using pure SVG coordinates, keeping JS bundles small, rendering correctly in server configurations, and allowing custom Framer Motion hover tooltips.
2.  **Dynamic Mock Data**: When launched, TaskFlow populates with demo tasks. To keep the calendars and overviews looking active and alive, task deadlines are calculated dynamically relative to the *active system date* (e.g. yesterday, today, next week) instead of using stale hardcoded dates.
3.  **Accessibility**: Fully supports tabbed navigation indexes, high-contrast borders, standard dark-theme variables, and semantic layouts.
