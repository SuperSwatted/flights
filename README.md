# Overhead

A gallery-style live display of the aircraft flying over your home, made for a 16:9 TV.
One static `index.html`: no build step, no server.

## Try it

Open the page with `?demo=1` for sample flights.

## Views

Change view with the left and right arrow keys, keys 1 to 4, or the buttons that appear when the cursor moves.

| View | What it shows |
|---|---|
| `?view=gallery` | Route, aircraft in its airline's colours, telemetry and a small radar, on black (default) |
| `?view=poster` | An illustrated poster whose sky follows the real time of day |
| `?view=board` | A split-flap board of the nearest seven aircraft |
| `?view=radar` | Every aircraft in range on one sweep |

When nothing is in range, all views fade to a clock.

## Options

Combine with `&`.

| Option | Meaning |
|---|---|
| `lat`, `lon` | Centre point (default: Halifax, UK) |
| `radius` | Range in nautical miles, 1 to 100 (default 15) |
| `name` | Label for your location |
| `mode=closest` | Stay on the nearest aircraft instead of cycling every 12 seconds |
| `sky=day`, `dusk` or `night` | Fix the poster sky |
| `demo=1`, `demo=standby` | Sample flights, or the clock |
| `key` | Your airplanes.live API key. Keep it in the TV's bookmark, never in this repository |
| `feed` | Your own readsb-format JSON feed |

Double-click or press F for full screen.

## Data and limits

- Positions: [adsb.lol](https://adsb.lol) (ODbL), then [AvioADSB](https://avioadsb.org) (CC BY-NC 4.0, non-commercial use only).
- Aircraft and routes: [hexdb.io](https://hexdb.io), then [adsbdb.com](https://www.adsbdb.com).
- adsb.lol and hexdb.io do not allow direct browser access, so they are read through the public relay `proxy.cors.dev`. The relay sees the coordinates you use.
- The free feeds have daily limits. When they run out, the page says "NO SIGNAL" until they answer again.

Aircraft drawings are simplified originals. This project is not affiliated with any airline or display maker.
Not for navigation or safety use.
