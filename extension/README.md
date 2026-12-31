# Overhead: direct flight feed

A small Chrome extension for the computer that shows the display. With it, https://externalflights.pages.dev and the light version, https://externalflightslight.pages.dev, read live planes straight from [adsb.fi](https://adsb.fi) over your own internet connection, about every 2 seconds. adsb.fi publishes no daily limit, only 1 request per second. If adsb.fi stops answering, the page uses its usual feeds.

For personal, non-commercial use only: that is adsb.fi's rule.

## Add it to Chrome (Windows, Mac or ChromeOS Flex)

1. Put this folder somewhere it can stay. On ChromeOS Flex, open the zip in Files and copy the `extension` folder to My files.
2. In Chrome, open `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Press **Load unpacked** and choose the `extension` folder.
5. Open https://externalflights.pages.dev as usual, or https://externalflightslight.pages.dev on a slower computer.

To check it, open **Styles** on the page. The line at the bottom starts with "Live planes: adsb.fi".

Keep the folder: Chrome loads the extension from it. Run it on one screen at a time, so that together you stay under 1 request per second.

## What it can do

It works on three sites only, `externalflights.pages.dev`, `externalflightslight.pages.dev` and `opendata.adsb.fi`. It adds the feed to the page's address, allows that page to read adsb.fi's answer, and adds the credit line. It collects nothing.
