# Overhead

A gallery-style live display of the aircraft flying over your home, made for a 16:9 TV.
One static `index.html`: no build step, no server.

## Try it

Open the page with `?demo=1` for sample flights.

## Views

Seventeen views. Change view with the left and right arrow keys, a swipe, or the buttons that appear when the cursor moves.
Keys 1 to 9 jump to the first nine. Press A, or use `?view=auto`, to rotate through them all.

| `?view=` | What it shows |
|---|---|
| `gallery` | Route, aircraft in its airline’s colours, telemetry and a small radar, on black (default) |
| `splitflap` | One flight on split-flap tiles |
| `led` | One flight on a dot-matrix board |
| `poster` | An illustrated poster whose sky follows the real time of day |
| `radar` | Every aircraft in range on one sweep |
| `duo` | Two aircraft sharing one poster |
| `routemap` | The route on a map, flown and still to fly |
| `track` | One flight you follow, with an estimated landing time |
| `departures` | The nearest eight as an amber airport table |
| `board` | The nearest seven on split-flap tiles |
| `flightmap` | Every known route crossing above you |
| `runway` | Arrivals and departures at the busiest nearby airport |
| `tower` | Flight strips, coloured by climb and descent |
| `cockpit` | Speed, altitude and heading dials |
| `blueprint` | Line drawing with the length and wingspan of the type |
| `spotter` | A numbered card for each aircraft |
| `kids` | Where it is going, in big words |

When nothing is in range, all views fade to a clock.

## Options

Combine with `&`.

| Option | Meaning |
|---|---|
| `lat`, `lon` | Centre point (default: Halifax, UK) |
| `radius` | Range in nautical miles, 1 to 100 (default 15) |
| `name` | Label for your location |
| `mode=closest` | Stay on the nearest aircraft instead of cycling every 12 seconds |
| `track=EZY12AB` | Flight for the `track` view, by callsign, wherever it is. Many airlines fly under a callsign that differs from the ticket number |
| `who=Papa` | Name to show for it: “Papa lands in 2 h 5 min” |
| `every=3` | Minutes on each view when rotating (default 3) |
| `sky=day`, `dusk` or `night` | Fix the sky in the illustrated views |
| `demo=1`, `demo=standby` | Sample flights, or the clock |
| `key` | Your airplanes.live API key. Keep it in the TV's bookmark, never in this repository |
| `feed` | Your own readsb-format JSON feed |

Double-click or press F for full screen.

## Data and limits

- Positions: [adsb.lol](https://adsb.lol) (ODbL), then [AvioADSB](https://avioadsb.org) (CC BY-NC 4.0, non-commercial use only).
- Aircraft and routes: [hexdb.io](https://hexdb.io), then [adsbdb.com](https://www.adsbdb.com).
- Coastlines: [Natural Earth](https://www.naturalearthdata.com) (public domain), loaded from cdn.jsdelivr.net by the map views.
- adsb.lol and hexdb.io do not allow direct browser access, so they are read through the public relay `proxy.cors.dev`. The relay sees the coordinates you use.
- The free feeds have daily limits. When they run out, the page says "NO SIGNAL" until they answer again.

Aircraft drawings are simplified originals. This project is not affiliated with any airline or display maker.
Not for navigation or safety use.
