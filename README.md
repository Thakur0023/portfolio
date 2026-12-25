# Ankit Thakur — Portfolio

A static portfolio for Android and backend work, featuring an interactive RideShare simulation.

## Run locally

From this directory, run `python -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080. No build step, API key or external service is required.

## Structure

- `index.html`, `style.css`, `app.js` contain the portfolio and screenshot switcher.
- `demo/` contains the interactive RideShare demo. Distances and drivers are simulated. It does not contact a backend, request location access, or process payments.
- `assets/` contains the hero illustration, screenshots and locally served Barlow Condensed fonts. See [font license](assets/LICENSE).

## Deploy

Use the Vercel Other preset with this directory as the site root and no build command. Keep the demo directory and its relative paths intact.

The RideShare screenshot includes map data from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
