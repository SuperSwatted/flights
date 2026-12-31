# Overhead

A gallery-style live display of the aircraft flying over your home, for TVs, monitors, tablets and phones. It fills the whole screen, wide or upright.
One static `index.html`: no build step, no server.

**Slow device?** Fire Sticks and older computers can use the light version, https://externalflightslight.pages.dev. It has the same styles and options, built for weaker hardware. Its page is in [`light/`](light/index.html).

## Try it

Open the page with `?demo=1` for sample flights.

## Views

Seventeen styles, each in light and dark. Move the cursor, tap the screen or press Enter (OK on a TV remote) for the controls:

- **Styles** opens a page with a picture of each style. "Change by itself" rotates through them all.
- **Location** can be changed on screen: search for a town or UK postcode, type a latitude and longitude, or use the location of the device. The last few are kept to switch between.
- **Follow a plane** keeps the display on one aircraft in place of the slide show. "Follow this plane" keeps the one on screen; "Choose one" lists those nearby and takes a flight number or registration for one further away. A flight looked up by its number can be anywhere in the world: every style moves there with it, so the radar and maps show the sky around that plane, and distances are from your own location. It lets go when the plane lands, when no feed has heard it for five minutes (up to four hours for one cruising far away, over an ocean for example, whose position is then marked as estimated), or when you press "Stop following".
- **Scan range** goes from 1 to 100 nautical miles.
- **Light, Dark or Original**. Original shows each style in its own colours.

Choices are remembered on that device.

| Key | What it does |
|---|---|
| Left, right (or swipe) | Previous or next style |
| Enter, up, down | Open the chooser; arrows move, Enter picks, Escape or Back closes |
| + and - | Larger or smaller scan range |
| Space (Play/Pause on a TV remote) | Follow the plane on screen, or stop following |
| P | Choose a plane to follow |
| L | Change location |
| T | Swap light and dark |
| 1 to 9 | The first nine styles |
| A | Rotate through the styles |
| F or double-click | Full screen |

| `?view=` | What it shows |
|---|---|
| `gallery` | Route, aircraft in its airline’s colours, telemetry and a small radar, on black or white (default) |
| `splitflap` | One flight on split-flap tiles |
| `led` | One flight on a dot-matrix board |
| `poster` | An illustrated poster whose sky follows the real time of day |
| `radar` | Every aircraft in range on one sweep |
| `duo` | Two aircraft sharing one poster |
| `routemap` | The route on a map, flown and still to fly |
| `track` | One flight you follow, with an estimated landing time |
| `departures` | The nearest flights as an airport table, as many as fit |
| `board` | The nearest flights on split-flap tiles, as many as fit |
| `flightmap` | Every known route crossing above you |
| `runway` | Arrivals and departures at the busiest nearby airport |
| `tower` | Flight strips, coloured by climb and descent |
| `cockpit` | Speed, altitude and heading dials |
| `blueprint` | Line drawing with the length and wingspan of the type |
| `spotter` | A numbered card for each aircraft |
| `kids` | Where it is going, in big words |

Every view shows the date and time (UK time) in a corner.

When nothing is in range, a large clock takes over. Beside it is the empty circle being scanned, with the real planes outside it drawn to scale and an estimate of when the next one arrives.

## Aircraft

The aircraft are real photographs from Wikimedia Commons and Flickr, cut out from their background and levelled, showing the airline's own livery on that type. They are in [`photos/`](photos/), with every photographer and licence in [`photos/credits.html`](photos/credits.html).

Each file is named by airline, exact ICAO aircraft type and side: `BAW-b77w-w.webp` is a British Airways 777-300ER with its nose to the left. The exact type facing the way the plane is flying is used first. Without one, the same-length twin (an A320 for an A320neo) or the exact type facing the other way is shown, then the nearest type in the same family and the same livery. If there is none of the airline at all, a plain white aircraft of that type or size is used. Special one-off paint jobs are not covered. A photo is never mirrored, because the airline's name would read backwards.

Only when no photo fits is the aircraft drawn from a 3D model, or, in the light version, shown as a picture made from one. The blueprint style always uses the models, as line drawings.

## Options

Combine with `&`.

| Option | Meaning |
|---|---|
| `lat`, `lon` | Centre point (default: the place last chosen on screen, or Halifax, UK) |
| `radius` | Range in nautical miles, 1 to 100 (default 15, or your last choice) |
| `theme=light`, `dark` or `auto` | Colours (`auto` is Original) |
| `name` | Label for your location |
| `mode=closest` | Stay on the nearest aircraft instead of cycling every 12 seconds |
| `track=EZY12AB` | Flight for the `track` view, by callsign, wherever it is. Many airlines fly under a callsign that differs from the ticket number |
| `who=Papa` | Name to show for it: “Papa lands in 2 h 5 min” |
| `every=3` | Minutes on each view when rotating (default 3) |
| `sky=day`, `dusk` or `night` | Fix the sky in the illustrated views |
| `demo=1`, `demo=standby` | Sample flights, or the no-planes clock |
| `key` | Your airplanes.live API key. Keep it in the TV's bookmark, never in this repository |
| `feed` | Your own readsb-format JSON feed |

## Data and limits

- Positions: [FlyItalyADSB](https://flyitalyadsb.com) (CC BY-SA 4.0) on externalflights.pages.dev and its light version, then [adsb.lol](https://adsb.lol) (ODbL), then [AvioADSB](https://avioadsb.org) (CC BY-NC 4.0, non-commercial use only).
- Aircraft and routes: [hexdb.io](https://hexdb.io), then [adsbdb.com](https://www.adsbdb.com).
- Place search: [Open-Meteo](https://open-meteo.com) with [GeoNames](https://www.geonames.org) data (CC BY 4.0), and [postcodes.io](https://postcodes.io) for UK postcodes. They receive only what is typed in the search box.
- Coastlines: [Natural Earth](https://www.naturalearthdata.com) (public domain), loaded from cdn.jsdelivr.net by the map views.
- Aircraft photographs: [Wikimedia Commons](https://commons.wikimedia.org) and [Flickr](https://www.flickr.com), under the licences named in [`photos/credits.html`](photos/credits.html) (CC BY, CC BY-SA, CC0 or public domain). The cut-outs are offered under the same licence as each original.
- Aircraft shapes for the drawings: [Flightradar24/fr24-3d-models](https://github.com/Flightradar24/fr24-3d-models), many originally from FlightGear (GPL-2.0), loaded from cdn.jsdelivr.net and not included here.
- The FlyItalyADSB key is never in this repository or in the page. [`light/_worker.js`](light/_worker.js), a small helper on Cloudflare Pages, adds it from a secret named `FLIGHT_KEY` in the `externalflightslight` project and serves both sites. A copy hosted anywhere else skips it and uses the other feeds.
- adsb.lol and hexdb.io do not allow direct browser access, so they are read through the public relay `proxy.cors.dev`. The relay sees the coordinates you use.
- With planes in range it asks for new positions about every 4 seconds. In between, position, height and heading are carried forward every second from the last report, so those are estimates until the next one. With an empty sky it asks every 8 to 30 seconds and looks up to 100 NM out, so a plane shows as soon as it crosses the edge.
- The free feeds have daily limits (adsb.lol: 500 requests a day per address). As they run low, updates slow down. When they run out, the page says so and tries again about once a minute. FlyItalyADSB allows 300,000 requests a month, so the page spreads them over the days that are left. Your own `key` or `feed` avoids this and refreshes every 2 seconds.
- On a computer, the [Chrome extension](extension/README.md) reads [adsb.fi](https://adsb.fi) directly, about every 2 seconds and with no published daily limit. [Download it](https://github.com/SuperSwatted/flights/raw/main/overhead-extension.zip).

Airline names and marks belong to their owners. This project is not affiliated with any airline or display maker.
Not for navigation or safety use.
