# CNG साथी (CNG Saathi)

**ड्राइवर से ड्राइवर तक — लाइव CNG उपलब्धता, पूरे भारत में।**
Crowdsourced, driver-to-driver CNG availability tracker for all of India.

India has ~7,000+ CNG stations, but no open dataset says which ones have gas *right now*. Google has the signal but can't be legally stored; OpenStreetMap has only ~340 CNG-tagged stations. CNG Saathi seeds the map with every fuel station OSM knows (18,800+) and lets drivers build the live layer: one tap to report **है / नहीं / लाइन**, confirm whether a pump sells CNG, share prices and night hours.

## Features

- 🗺️ Map-first PWA — 18,800+ pumps pan-India, clustered, color-coded (🟡 unconfirmed · 🟢 CNG available · 🔴 no CNG · 🟠 queue)
- 👆 One-tap reports with queue duration, crowd-sourced ₹/kg price and 24×7 night hours
- 🛣️ Route mode — pumps within 4 km of your route + longest-gap warning (OSRM)
- 🛰️ Live follow mode with wake lock; 📍 reverse-geocoded addresses on tap (Nominatim)
- 📲 WhatsApp share; 4 languages (हिन्दी · English · मराठी · ગુજરાતી)
- 🔌 Offline-first: service worker + local outbox that syncs when back online
- 🛡️ Anonymous device IDs, server-side rate limiting, distinct-driver trust counts

## Run

```
node server.js        # serves app + shared-reports API on :8642
```

Static-only hosting works too (any web server / GitHub Pages); set the backend URL in `config.js`.

## Data

Station seed data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Routing by OSRM demo server; geocoding by Nominatim. Live availability by drivers like you.
