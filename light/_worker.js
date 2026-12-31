// The one piece that runs on a server: GET /live/{lat}/{lon}/{nautical miles}
// It asks FlyItalyADSB for the planes there, with a key that is kept as the Cloudflare secret
// FLIGHT_KEY and never sent to the browser. Both sites use it. Without the secret it says so, and
// the page carries on with its other feeds.
const SITES = /^https:\/\/([a-z0-9-]+\.)?externalflights(light)?\.pages\.dev$/;
const KEEP = 3;               // seconds an answer is shared between screens watching the same place

function reply(status, body, extra) {
  return new Response(body, { status, headers: Object.assign({ 'content-type': 'application/json', 'cache-control': 'no-store' }, extra) });
}

async function live(request, env, ctx, url) {
  const origin = request.headers.get('origin'), site = request.headers.get('sec-fetch-site');
  const ours = origin && SITES.test(origin);
  if (origin ? !ours : site && site !== 'same-origin') return reply(403, '{"error":"not for this site"}');
  const cors = ours ? { 'access-control-allow-origin': origin, 'access-control-expose-headers': 'x-left, retry-after', vary: 'origin' } : {};
  if (request.method !== 'GET') return reply(405, '{"error":"GET only"}', cors);

  const m = url.pathname.match(/^\/live\/(-?\d{1,2}(?:\.\d{1,6})?)\/(-?\d{1,3}(?:\.\d{1,6})?)\/(\d{1,3})$/);
  if (!m || Math.abs(m[1]) > 90 || Math.abs(m[2]) > 180 || +m[3] < 1 || +m[3] > 130) return reply(400, '{"error":"bad place"}', cors);
  if (!env.FLIGHT_KEY) return reply(503, '{"error":"no key yet"}', Object.assign({ 'retry-after': '300' }, cors));

  // Rounded to about a kilometre and up to the next 10 miles, so screens in one area share an answer.
  const place = 'lat/' + (+m[1]).toFixed(2) + '/lon/' + (+m[2]).toFixed(2) + '/dist/' + Math.ceil(m[3] / 10) * 10 + '/';
  const shelf = new Request(url.origin + '/live-kept/' + place), kept = await caches.default.match(shelf);
  if (kept) return reply(200, kept.body, Object.assign({ 'x-left': kept.headers.get('x-left') || '' }, cors));

  let r;
  try {
    r = await fetch('https://api.flyitalyadsb.com/api/aircraft/v2/' + place, {
      headers: { 'x-api-key': env.FLIGHT_KEY.trim(), 'user-agent': 'overhead-display/1.0', accept: 'application/json' },
      signal: AbortSignal.timeout(7000)
    });
  } catch (e) {
    return reply(504, '{"error":"the feed did not answer"}', cors);
  }
  if (!r.ok) {
    const wait = r.headers.get('retry-after') || (r.status === 401 || r.status === 403 ? '300' : '');
    return reply(r.status, JSON.stringify({ error: 'the feed said ' + r.status }), Object.assign(wait ? { 'retry-after': wait } : {}, cors));
  }
  const most = parseInt(r.headers.get('x-fia-quota-month'), 10), spent = parseInt(r.headers.get('x-fia-used-month'), 10);
  const left = isFinite(most) && isFinite(spent) ? String(Math.max(0, most - spent)) : '';
  const body = await r.text();
  ctx.waitUntil(caches.default.put(shelf, new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'max-age=' + KEEP, 'x-left': left } })));
  return reply(200, body, Object.assign({ 'x-left': left }, cors));
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    return url.pathname.indexOf('/live/') === 0 ? live(request, env, ctx, url) : env.ASSETS.fetch(request);
  }
};
