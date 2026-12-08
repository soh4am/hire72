// Generates dotted map grids used by the hero and Global Reach visuals.
// Run once: node scripts/gen-maps.cjs  (output committed to lib/maps.json)
const fs = require('fs');
const path = require('path');
const DottedMap = require('dotted-map').default;

const PLACES = {
  sf: { lat: 37.77, lng: -122.42 },
  ny: { lat: 40.71, lng: -74.0 },
  london: { lat: 51.5, lng: -0.12 },
  dubai: { lat: 25.2, lng: 55.27 },
  india: { lat: 21.0, lng: 78.5 },
  delhi: { lat: 28.61, lng: 77.21 },
  mumbai: { lat: 19.07, lng: 72.87 },
  bengaluru: { lat: 12.97, lng: 77.59 },
  hyderabad: { lat: 17.38, lng: 78.48 },
  chennai: { lat: 13.08, lng: 80.27 },
};

function build(opts, keys) {
  const map = new DottedMap(opts);
  const pts = map.getPoints().map((p) => [+p.x.toFixed(2), +p.y.toFixed(2)]);
  const pins = {};
  for (const k of keys) {
    const p = map.getPin(PLACES[k]);
    pins[k] = [+p.x.toFixed(2), +p.y.toFixed(2)];
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { width: Math.ceil(Math.max(...xs)) + 1, height: Math.ceil(Math.max(...ys)) + 1, points: pts, pins };
}

const world = build(
  { height: 64, grid: 'diagonal', region: { lat: { min: -38, max: 70 }, lng: { min: -128, max: 128 } } },
  ['sf', 'ny', 'london', 'dubai', 'india', 'delhi', 'mumbai', 'bengaluru', 'hyderabad', 'chennai']
);
const india = build(
  { height: 56, grid: 'diagonal', countries: ['IND'] },
  ['delhi', 'mumbai', 'bengaluru', 'hyderabad', 'chennai']
);
const toSvg = (m, color, r) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.width} ${m.height}"><g fill="${color}">` +
  m.points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') +
  `</g></svg>`;
const pub = path.join(__dirname, '..', 'public', 'maps');
fs.mkdirSync(pub, { recursive: true });
fs.writeFileSync(path.join(pub, 'world-dots.svg'), toSvg(world, '#B9C9E8', 0.26));
fs.writeFileSync(path.join(pub, 'india-dots.svg'), toSvg(india, '#9DB6EA', 0.3));
const strip = ({ width, height, pins }) => ({ width, height, pins });
fs.writeFileSync(path.join(__dirname, '..', 'lib', 'map-pins.json'), JSON.stringify({ world: strip(world), india: strip(india) }, null, 1));
console.log('world', world.width, world.height, world.points.length, 'india', india.width, india.height, india.points.length);
console.log(world.pins, india.pins);
