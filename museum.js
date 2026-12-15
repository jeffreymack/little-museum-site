// Set this to the App Store product URL once the app is live.
const APP_STORE_URL = "";

if (APP_STORE_URL) {
  document.querySelector('.release').textContent = 'For iPhone with iOS 17 or later';
  document.querySelector('.closing p').textContent = 'Available on the App Store for iPhone.';
  document.querySelector('#availability summary').textContent = 'Which iPhones are supported?';
  document.querySelector('#availability p').textContent = 'You can download Little Museum on any iPhone running iOS 17 or later.';
}

const modal = document.getElementById('coming-soon');
document.querySelectorAll('[data-download]').forEach(link => {
  if (APP_STORE_URL) {
    link.href = APP_STORE_URL;
    return;
  }
  link.addEventListener('click', event => {
    event.preventDefault();
    modal.showModal();
  });
});
modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
modal.querySelector('a').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const {left, top, right, bottom} = modal.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) modal.close();
});

const descriptions = {
  camera: 'The camera detects the edges of a drawing on a wooden table.',
  record: 'A child records a story while pointing at the boat on the whale’s back.',
  collection: 'The collection groups nine drawings by month or season.',
  tour: 'Playback highlights the boat as the artist explains how the whale gives it a ride.'
};
const steps = document.querySelectorAll('.step button');
const screenImage = document.getElementById('walkthrough');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function fadeIn(element) {
  if (!reducedMotion.matches) element.animate([{opacity: .45}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
}
steps.forEach(step => {
  step.addEventListener('click', () => {
    if (step.getAttribute('aria-expanded') === 'true') return;
    steps.forEach(button => {
      button.setAttribute('aria-expanded', String(button === step));
      button.setAttribute('aria-disabled', String(button === step));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== step;
    });
    screenImage.src = '' + step.dataset.image + '.jpg';
    screenImage.alt = descriptions[step.dataset.image];
    fadeIn(screenImage);
  });
});

const works = [
  ['The Whale Bus', 'A happy blue whale carrying a little red sailboat.'],
  ['Flowers for Mom', 'A bouquet of red and pink flowers in a green vase.'],
  ['Our Red House', 'A red construction paper house under a blue sky.'],
  ['Tangerine', 'An orange tiger with a big smile and a striped tail.'],
  ['To the Moon', 'A red rocket flying past stars and a purple planet.'],
  ['Sunny the Dino', 'A green dinosaur with red spikes on a sunny day.'],
  ['All of Us', 'A family standing together under a rainbow.'],
  ['Sunset Lake', 'A watercolor of purple mountains at sunset.'],
  ['My Fast Car', 'A red car with a yellow lightning bolt on the side.']
];
const rooms = ['Gallery', 'Modern', 'Classical', 'Home'];
const finishes = ['Oak', 'Black', 'White', 'Gilt'];
const choice = { works: 3, rooms: 0, frames: 0 };
const frame = document.getElementById('frame');
const art = document.getElementById('art');
const backdrop = document.getElementById('backdrop');

function renderGallery(section) {
  const [name, alt] = works[choice.works];
  if (section === 'works') {
    art.src = 'art' + choice.works + '.jpg';
    art.alt = alt;
    document.getElementById('caption').textContent = name;
    fadeIn(art);
  } else if (section === 'rooms') {
    backdrop.src = 'room' + choice.rooms + '.jpg';
    fadeIn(backdrop);
  } else {
    frame.className = 'frame ' + finishes[choice.frames].toLowerCase();
  }
  document.getElementById('description').textContent = rooms[choice.rooms] + ' · ' + finishes[choice.frames] + ' frame';
}
function createPicker(id, labels) {
  const target = document.getElementById(id);
  labels.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(index === choice[id]));
    if (id === 'works') {
      const thumbnail = new Image(412, 412);
      thumbnail.alt = label;
      thumbnail.loading = 'lazy';
      thumbnail.src = 'art' + index + '.jpg';
      button.title = label;
      button.append(thumbnail);
    } else {
      if (id === 'frames') {
        const swatch = document.createElement('i');
        swatch.className = label.toLowerCase();
        button.append(swatch);
      }
      button.append(label);
    }
    button.addEventListener('click', () => {
      if (index === choice[id]) return;
      target.children[choice[id]].setAttribute('aria-pressed', 'false');
      choice[id] = index;
      button.setAttribute('aria-pressed', 'true');
      renderGallery(id);
    });
    target.append(button);
  });
}
createPicker('works', works.map(work => work[0]));
createPicker('rooms', rooms);
createPicker('frames', finishes);
