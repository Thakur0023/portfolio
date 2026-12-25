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
