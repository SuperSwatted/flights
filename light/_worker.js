// The one piece that runs on a server:
//   GET /live/{lat}/{lon}/{nautical miles}   the planes there
//   GET /live/hex/{address}                  one plane, wherever it is
//   GET /live/find/{text}                    one plane by flight number, callsign or registration
// It asks FlyItalyADSB, with a key that is kept as the Cloudflare secret FLIGHT_KEY and never sent
// to the browser. Both sites use it. Without the secret it says so, and the page carries on with
// its other feeds.
const SITES = /^https:\/\/([a-z0-9-]+\.)?externalflights(light)?\.pages\.dev$/;
const KEEP = 3;               // seconds an answer is shared between screens asking for the same thing

function reply(status, body, extra) {
  return new Response(body, { status, headers: Object.assign({ 'content-type': 'application/json', 'cache-control': 'no-store' }, extra) });
}

// The part of the address after /live/, as FlyItalyADSB wants it, or '' if it makes no sense.
function wanted(path) {
  const spot = path.match(/^(-?\d{1,2}(?:\.\d{1,6})?)\/(-?\d{1,3}(?:\.\d{1,6})?)\/(\d{1,3})$/);
  // Rounded to about a kilometre and up to the next 10 miles, so screens in one area share an answer.
  if (spot) return Math.abs(spot[1]) > 90 || Math.abs(spot[2]) > 180 || +spot[3] < 1 || +spot[3] > 130 ? '' :
    'lat/' + (+spot[1]).toFixed(2) + '/lon/' + (+spot[2]).toFixed(2) + '/dist/' + Math.ceil(spot[3] / 10) * 10 + '/';
  const one = path.match(/^hex\/([0-9a-f]{6})$/i) || path.match(/^find\/([a-z0-9][a-z0-9-]{1,9})$/i);
  if (!one) return '';
  return path[0] === 'h' ? 'hex/' + one[1].toLowerCase() + ',' : 'find/' + one[1].toUpperCase();      // the comma asks for a list
}

async function live(request, env, ctx, url) {
  const origin = request.headers.get('origin'), site = request.headers.get('sec-fetch-site');
  const ours = origin && SITES.test(origin);
  if (origin ? !ours : site && site !== 'same-origin') return reply(403, '{"error":"not for this site"}');
  const cors = ours ? { 'access-control-allow-origin': origin, 'access-control-expose-headers': 'x-left, retry-after', vary: 'origin' } : {};
  if (request.method !== 'GET') return reply(405, '{"error":"GET only"}', cors);

  const what = wanted(url.pathname.slice(6)), lookup = /^(hex|find)/.test(what);
  if (!what) return reply(400, '{"error":"bad place"}', cors);
  if (!env.FLIGHT_KEY) return reply(503, '{"error":"no key yet"}', Object.assign({ 'retry-after': '300' }, cors));

  const shelf = new Request(url.origin + '/live-kept/' + what), kept = await caches.default.match(shelf);
  if (kept) return reply(200, kept.body, Object.assign({ 'x-left': kept.headers.get('x-left') || '' }, cors));

  let r;
  try {
    // Searches only exist under the newer address. The older one counts the distance in nautical miles.
    r = await fetch('https://api.flyitalyadsb.com/' + (what[0] === 'f' ? 'v2/' : 'api/aircraft/v2/') + what, {
      headers: { 'x-api-key': env.FLIGHT_KEY.trim(), 'user-agent': 'overhead-display/1.0', accept: 'application/json' },
      signal: AbortSignal.timeout(7000)
    });
  } catch (e) {
    return reply(504, '{"error":"the feed did not answer"}', cors);
  }
  const said = lookup && r.status === 404 ? await r.text() : '', gone = /"not found"/.test(said);      // nothing by that name in the air is an answer too
  if (!r.ok && !gone) {
    const wait = r.headers.get('retry-after') || (r.status === 401 || r.status === 403 ? '300' : '');
    return reply(r.status, JSON.stringify({ error: 'the feed said ' + r.status }), Object.assign(wait ? { 'retry-after': wait } : {}, cors));
  }
  const most = parseInt(r.headers.get('x-fia-quota-month'), 10), spent = parseInt(r.headers.get('x-fia-used-month'), 10);
  const left = isFinite(most) && isFinite(spent) ? String(Math.max(0, most - spent)) : '';
  const body = gone ? '{"ac":[]}' : await r.text();
  ctx.waitUntil(caches.default.put(shelf, new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'max-age=' + KEEP, 'x-left': left } })));
  return reply(200, body, Object.assign({ 'x-left': left }, cors));
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    return url.pathname.indexOf('/live/') === 0 ? live(request, env, ctx, url) : env.ASSETS.fetch(request);
  }
};
