# Assignment 4 — Weather Dashboard

A weather dashboard powered by the **OpenWeatherMap API** using `fetch`, `async/await`, and `useEffect`, defaulting to **Kolkata**.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-04-weather-dashboard/
- **Repository:** https://github.com/debanjan-ti/assignment-04-weather-dashboard

## Features
- Displays Temperature, Feels Like, Min/Max, Humidity, Wind Speed, Pressure, Visibility, and Weather Icon
- City-local **Sunrise & Sunset** times with daylight progress indicator
- **Search by City** with quick-select city shortcuts (Kolkata, Delhi, Mumbai, Bengaluru, London, Tokyo)
- **°C / °F** unit toggle and **Light / Dark** theme toggle (persisted in `localStorage`)
- Loading spinner, `AbortController` cleanup, and clear error handling (missing/invalid key, `404`, `429`, network errors)

## API Key Setup
1. Get a free API key from [openweathermap.org/api](https://openweathermap.org/api).
2. Create or edit `.env` in the project root:
   ```env
   VITE_OWM_API_KEY=your_actual_api_key
   ```
3. Restart `npm run dev`.

> On the live demo site, you can also paste your API key directly into the in-app setup banner for the current browser session (`sessionStorage`).

## Tech Stack
- React 18 (`useEffect`, `useState`)
- OpenWeatherMap Current Weather API
- Vite 6

## Run Locally
```bash
npm install
npm run dev
```
