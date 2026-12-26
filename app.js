const demo = document.querySelector('.toggle');
const screenImage = document.querySelector('#screen');
const descriptions = {
  estimate: 'RideShare fare estimate for a 7.2 km trip from India Gate to Lotus Temple',
  trip: screenImage.alt
};
demo.hidden = false;
demo.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice) return;
  const key = choice.dataset.screen;
  screenImage.src = 'assets/' + key + '.png';
  screenImage.alt = descriptions[key];
  for (const button of demo.children) button.setAttribute('aria-pressed', String(button === choice));
});

const root = document.documentElement;
const toggle = document.querySelector('.theme');
const portrait = document.querySelector('.portrait');
const color = document.querySelector('meta[name="theme-color"]');
let selected = 'crimson';
try {
  if (localStorage.getItem('portfolio-theme') === 'gojo') selected = 'gojo';
} catch { /* The switch also works when browser storage is disabled. */ }

const other = () => selected === 'gojo' ? 'crimson' : 'gojo';
function display(theme) {
  root.dataset.theme = theme;
  color.content = theme === 'gojo' ? '#060914' : '#08080a';
}
function choose(theme) {
  selected = theme;
  display(selected);
  toggle.setAttribute('aria-checked', String(selected === 'gojo'));
  portrait.setAttribute('aria-label', selected === 'gojo' ? 'Switch to Crimson' : 'Switch to Gojo');
}
function switchTheme() {
  hideLens();
  choose(other());
  try { localStorage.setItem('portfolio-theme', selected); } catch {}
}
choose(selected);
toggle.hidden = portrait.hidden = false;
toggle.addEventListener('click', switchTheme);
portrait.addEventListener('click', switchTheme);
const scene = document.querySelector('.scene');
function hideLens() {
  scene.classList.remove('revealing');
}
function reveal(event) {
  const rect = scene.getBoundingClientRect();
  scene.style.setProperty('--x', event.clientX - rect.left + 'px');
  scene.style.setProperty('--y', event.clientY - rect.top + 'px');
  scene.classList.add('revealing');
}
portrait.addEventListener('pointermove', reveal);
portrait.addEventListener('pointerenter', reveal);
for (const event of ['pointerleave', 'pointercancel', 'pointerup']) {
  portrait.addEventListener(event, hideLens);
}
window.addEventListener('blur', hideLens);
window.addEventListener('scroll', hideLens, {passive:true});
const sparks = document.querySelector('.sparks');
for (let i = 0; i < 28; i++) {
  const dot = document.createElement('i');
  dot.style.left = (32 + Math.random() * 66) + '%';
  dot.style.setProperty('--duration', (6 + Math.random() * 6) + 's');
  dot.style.setProperty('--delay', (-Math.random() * 12) + 's');
  sparks.append(dot);
}
