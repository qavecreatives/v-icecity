# V-ICE CITY

**Flag icy pavements. See them before you slip.**

A concept web app for winter cities: people mark slippery stretches of pavement on a map, confirm or clear what others reported, and send a ready-made message to whoever maintains the pavement. Dark map, neon hazards, a game-HUD feel.

**[Open the live app →](https://qavecreatives.github.io/v-icecity/)** · Designed by **QaveCreatives**

![V-ICE CITY screens: map with hazard lines and pins, clustered pins when zoomed out, the "Hazard marked" confirmation, and the 12-hour freeze forecast](screenshot.png)

## What it does

- **A short first visit.** Four notes on the live map: what the lines mean, where to search, when ice forms, how to report it. The thing being explained stays usable, and the notes can be replayed from Settings.
- **Any city.** Search a city or use your location. The camera sweeps in from above with a title card.
- **Map of hazards.** Icy stretches glow as lines on the street. Zoomed out, they become pins that group into numbered clusters.
- **Find a place, walk around the ice.** Type a café, a shop or a street and get a walking route that avoids reported ice, next to the quickest one with the metres of ice it crosses. When nobody has reported near a route, the app says so instead of calling it safe.
- **Three severity levels**, each with its own icon and line weight, so they read without relying on colour: Slippery, Very slippery, Ice rink.
- **Report a path, not a point.** Tap the start, any bends and the end of the icy stretch, then add a photo and a note.
- **Keep reports honest.** Anyone can confirm "still icy", mark it treated, or flag it as iced over again. Each report has a status timeline.
- **Notify the responsible party.** The app suggests who maintains that pavement (city, property manager or transit operator) and writes the message for you to copy.
- **Freeze forecast.** A 12-hour black-ice risk based on temperature and recent rain, in the city's own time zone.
- **My reports.** Edit or delete what you reported.
- **English and Polish.**
- **Installable and offline-ready.** Add it to your home screen. It keeps working with the last saved map area, reports and forecast.

## A concept, on purpose

This is a portfolio piece. Reports, photos and settings stay on your device. The map, search and weather come from outside services, which see your IP address and the area or words you look up ([privacy](https://qavecreatives.github.io/v-icecity/privacy.html), [terms](https://qavecreatives.github.io/v-icecity/terms.html)). The reports you see on first visit are generated samples placed on real streets of the city you pick. The "who's responsible" suggestion is a best guess from the street type.

## Built with

- Plain HTML, CSS and JavaScript, no build step. Fonts, map labels and libraries are served with the app
- [MapLibre GL JS](https://maplibre.org/) with [OpenFreeMap](https://openfreemap.org/) tiles, restyled to the app's palette
- [Motion](https://motion.dev/) for springs and transitions
- [Open-Meteo](https://open-meteo.com/) for weather, [Photon](https://photon.komoot.io/) for city suggestions and [Nominatim](https://nominatim.org/) when you press Search
- Place search and walking routes are worked out on the device, in a worker, from the same open map tiles. [Photon](https://photon.komoot.io/) adds places further away as you type
- Service worker and web app manifest for install and offline use
- IndexedDB for photos, localStorage for everything else

## Design

- **Palette:** near-black `#0d0d0d` and `#181818`, pink `#eb96e1` for danger, blue `#70abfe` for lower risk, white at 100% and 60%
- **Type:** [Gemunu Libre](https://fonts.google.com/specimen/Gemunu+Libre), also on the map. The capital Ł ships without its stroke upstream, so it is drawn in here (`fonts/`, SIL OFL)
- **The sign is the loader:** I, C and E light up as the map, the streets and the weather arrive. The frost melts from where you tapped
- **The forecast hangs:** colder hours grow longer icicles
- **Icons:** [Hugeicons](https://hugeicons.com/) (free Stroke Rounded set) plus a few from [Iconoir](https://iconoir.com/). 1.5px lines on their own, 1px inside circles, and the warning triangle nudged up for optical centring.

## Files

- `index.html`, `app.css`, `app.js`: the app
- `map-style.js`: the map's look. `frost.js`: the ice that grows on the glass
- `tour.js`: the first-visit notes and the frost around them
- `walk.js`: reads the map tiles, finds places and plans routes around reported ice
- `privacy.html`, `terms.html`: the legal pages, in English and Polish
- `sw.js`: offline support. `vendor/`, `fonts/`, `glyphs/`: libraries and type, hosted here

## Run it locally

Any static server works, for example:

```
python3 -m http.server
```

Then open `http://localhost:8000`.

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Tiles by OpenFreeMap. Weather by Open-Meteo. Icons by Hugeicons and Iconoir, both MIT licensed (`vendor/icons-LICENSE.txt`). MapLibre GL JS is BSD-3-Clause and Motion is MIT; their notices are in `vendor/`.
