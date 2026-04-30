# BuildSight - Construction Management System

A modern web-based construction project management and sales platform built with React and Vite.

## Overview

BuildSight is a comprehensive construction management system designed to streamline project tracking, resource planning, budget management, and sales operations. The platform provides intuitive interfaces for different user roles including developers, project managers, and sales teams.

## Features

### Core Functionality
- **Project Management** - Track project status, stages, and timelines
- **Budget Management** - Monitor project budgets and expenses
- **Resource Planning** - Allocate and track resources across projects
- **Sales Management** - Manage property sales and customer interactions
- **Mobile Support** - Responsive design with dedicated mobile views
- **Developer Dashboard** - Key performance indicators and project overview

### Key Views
- **Landing View** - Main entry point with system overview
- **Developer View** - KPI dashboard and project insights
- **Project Detail View** - Comprehensive project information with multiple tabs:
  - Overview
  - Budget Tracking
  - Resource Planning
  - Schedule Management
  - Project Stages
- **Mobile Views** - Optimized interfaces for:
  - Home Dashboard
  - Project Updates
  - Expense Tracking
  - Transaction History
- **Sales View** - Property management and floor grid visualization

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **CSS Processing:** PostCSS
- **Language:** JavaScript/JSX

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── developer/       # Developer dashboard components
│   ├── mobile/          # Mobile-specific components
│   ├── project/         # Project detail components
│   ├── sales/           # Sales management components
│   ├── ui/              # Generic UI components
│   ├── Header.jsx       # Application header
│   └── Footer.jsx       # Application footer
├── views/               # Page views
│   ├── DeveloperView.jsx
│   ├── LandingView.jsx
│   ├── MobileView.jsx
│   ├── ProjectDetailView.jsx
│   └── SalesView.jsx
├── data/                # Mock data and seed files
│   ├── resourceNorms.js
│   ├── salesSeed.js
│   └── seed.js
├── store/               # State management
│   └── AppContext.jsx
├── utils/               # Utility functions
│   ├── calculations.js
│   ├── formatters.js
│   └── resourceCalculations.js
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/apgosar/buildsight-construction-management.git
cd buildsight-construction-management
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Configuration Files

- **vite.config.js** - Vite bundler configuration
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - PostCSS plugins configuration
- **.gitignore** - Git ignore rules (excludes node_modules, dist, etc.)

## Development

### Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally

### Component Development

Components follow a modular structure for reusability:
- Presentational components in `/components`
- Page views in `/views`
- Shared utilities in `/utils`
- Application state management via `/store`

## Dependencies

Key npm packages used:
- React - UI library
- Vite - Next generation build tool
- Tailwind CSS - Utility-first CSS framework
- PostCSS - CSS transformation tool

See `package.json` for complete dependency list.

## File Size & Performance

- .gitignore excludes:
  - `node_modules/` - Dependencies
  - `dist/` - Build output
  - `.map` files - Source maps
  - IDE configurations
  - Environment files

This keeps the repository lean and focused on source code.

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to GitHub
5. Create a Pull Request

## License

This project is private and proprietary.

## Contact & Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

Built with ❤️ using React + Vite + Tailwind CSS
