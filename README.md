# SkyNow — Weather App

**My first solo front-end project.**

SkyNow is a responsive weather web app where you search any city and see current conditions, a 7-day outlook, and hourly forecasts. It uses the free [Open-Meteo API](https://open-meteo.com/) — no API key required.

![SkyNow](public/favicon.png)

## Live demo

> Add your deployed URL here after publishing (e.g. Vercel, Netlify, GitHub Pages).

## Features

- **City search** with recent search history (saved in session storage)
- **Current weather** — temperature, feels like, humidity, wind, precipitation
- **7-day daily forecast** with temperature-based weather icons
- **Hourly forecast** with day selector
- **Metric / Imperial units** — temperature, wind speed, precipitation
- **Loading & error states** with retry
- **Responsive layout** — phone, tablet, and desktop
- **Dark indigo UI** with Geist typography

## Tech stack

| Layer | Tools |
|-------|--------|
| UI | React 19 |
| Build | Vite 8 |
| Styling | Tailwind CSS v4, custom CSS |
| Components | Radix UI / shadcn-style primitives |
| Fonts | Geist Variable, Geist Mono Variable |
| Data | Open-Meteo Geocoding + Forecast APIs |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- npm

### Install & run

```bash
git clone https://github.com/HassanAhmed017/Weather-App-SkyNow-.git
cd Weather-App-SkyNow-
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

```bash
npm run build   # production build → dist/
npm run preview # preview production build locally
npm run lint    # ESLint
```

## Project structure

```
├── components/       # UI components (Header, Hero, Report, etc.)
├── components/ui/    # Reusable primitives (Button, Input, Dropdown)
├── public/           # Static assets (favicon)
├── src/
│   ├── App.jsx       # App state, fetch logic, layout
│   ├── assets/       # Icons, logo, background images
│   └── utils/        # Weather fetch, units, search history
└── styles/           # Global CSS, typography, responsive rules
```

## Default city

The app loads **Cairo** on first visit. Search any city to update.

## What I learned

This was my first project built entirely on my own. Along the way I practiced:

- Fetching and combining data from two REST APIs
- Managing loading, error, and empty states in React
- Building a responsive layout without a UI kit template
- Organizing CSS with tokens, typography scale, and breakpoints
- Using `AbortController` to avoid race conditions on fast searches
- Safe `sessionStorage` usage with try/catch fallbacks

## Author

**Hassan Ahmed** — [@HassanAhmed017](https://github.com/HassanAhmed017)

## License

This project is open source and available for learning purposes. Feel free to fork and experiment.

---

*Built with React + Vite. Weather data by [Open-Meteo](https://open-meteo.com/).*
