# Incident Prediction Dashboard

A web-based dashboard built with React and Vite that visualizes incident data (tickets/issues) and highlights trends to help teams monitor and predict incident load.

## Features

- Interactive charts showing incident volume, severity distribution, and time-based trends
- Filters by date range, category, and severity to focus on specific subsets of incidents
- KPI cards for quick summary metrics (total incidents, critical incidents, etc.)
- Responsive layout for desktop and laptop screens

## Tech Stack

- React + Vite
- JavaScript (or TypeScript if you used it)
- CSS / Tailwind CSS / Bootstrap (whichever you used)
- Charting library: Recharts / Chart.js / other
- ESLint for code quality

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173/` in your browser.

## Motivation

This project simulates a real-world internal tool used by support/DevOps teams to monitor incidents and anticipate spikes in incident volume. It focuses on data visualization, clean UI, and frontend architecture.













# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
