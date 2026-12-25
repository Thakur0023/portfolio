const byId = id => document.getElementById(id);
const routes = [
  [7.2, 'M250 202L233 241L305 354L415 301L520 380'],
  [2.6, 'M250 202L162 158L85 66'],
  [3.1, 'M250 202L348 159L415 301']
];
const steps = [
  ['Where to?', 'Trip preview', 'Request ride'],
  ['Finding a driver…', 'Matching', 'Skip matching'],
  ['Driver on the way', 'Approaching India Gate', 'Skip to pickup'],
  ['Your driver is here', 'At India Gate', 'Start trip'],
  ['On your way', 'In transit', 'Skip to arrival'],
  ['You’ve arrived', 'Destination reached', 'Finish ride'],
  ['Trip receipt', 'Trip complete', 'Try another ride']
];
const destination = byId('destination');
const car = byId('car');
const action = byId('action');
const route = byId('route');
const approach = byId('approach');
const move = (element, path, fraction) => {
  const point = path.getPointAtLength(path.getTotalLength() * fraction);
  element.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
};

let stage = 0;
let frame;
function show(next) {
  cancelAnimationFrame(frame);
  stage = next;
  const [km, geometry] = routes[destination.selectedIndex];
  const multiplier = byId('surge').checked ? 1.5 : 1;
  const charge = km * 12 * multiplier;
  route.setAttribute('d', geometry);
  move(byId('end'), route, 1);
  byId('pin').textContent = destination.value;
  byId('distance').textContent = km + ' km × ₹12 × ' + multiplier;
  byId('charge').textContent = '₹' + charge.toFixed(2);
  byId('total').textContent = '₹' + (40 + charge).toFixed(2);
  byId('fareLabel').textContent = stage === 6 ? 'Demo total' : 'Estimated fare';
  byId('booking').hidden = stage !== 0;
  byId('reset').hidden = stage === 0 || stage > 3;
  byId('title').textContent = steps[stage][0];
  byId('mapState').textContent = steps[stage][1];
  action.textContent = steps[stage][2];
  const messages = [
    '',
    'Looking for the nearest available driver to India Gate.',
    'Aarav accepted your request. Follow the yellow car to your pickup.',
    'Start the ride to ' + destination.value + ' when you’re ready.',
    'Follow your route from India Gate to ' + destination.value + '.',
    'You’re at ' + destination.value + '. Finish the ride to see the receipt.',
    'India Gate → ' + destination.value + '. This was a simulated trip. No payment was taken.'
  ];
  byId('status').textContent = messages[stage];
  byId('status').hidden = !stage;
  approach.setAttribute('opacity', stage === 2 ? 1 : 0);
  car.setAttribute('opacity', stage >= 2 && stage <= 5 ? 1 : 0);
  move(car, route, stage === 5 ? 1 : 0);
  const duration = {1:1800, 2:4300, 4:6200}[stage];
  if (!duration) return;
  const started = performance.now();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    const progress = Math.min(1, Math.max(0, (now - started) / duration));
    move(car, stage === 2 ? approach : route, reduce ? 0 : progress);
    if (progress === 1) show(stage + 1);
    else frame = requestAnimationFrame(tick);
  }
  tick(started);
}
destination.onchange = byId('surge').onchange = () => show(0);
action.onclick = () => show((stage + 1) % steps.length);
byId('reset').onclick = () => {
  show(0);
  destination.focus();
};
show(0);
