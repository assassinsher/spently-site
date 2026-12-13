const choices = [...document.querySelectorAll('[data-screen]')];
const screens = [...document.querySelectorAll('.preview img')];
const dialog = document.querySelector('dialog');
const full = document.querySelector('#full');
let selected = 0;
let current = 0;

const compact = matchMedia('(max-width:740px)');
const figure = document.querySelector('figure');
const tour = figure.parentElement;

function positionPreview() {
  const container = compact.matches ? choices[selected].parentElement : tour;
  if (figure.parentElement !== container) container.append(figure);
}
compact.addEventListener('change', positionPreview);
positionPreview();

function select(index) {
  selected = index;
  choices.forEach((choice, i) => {
    choice.setAttribute('aria-expanded', i === index);
    document.getElementById(choice.getAttribute('aria-controls')).hidden = i !== index;
    screens[i].hidden = i !== index;
  });
}

function show(index) {
  current = (index + screens.length) % screens.length;
  full.src = screens[current].src;
  full.alt = screens[current].alt;
  document.querySelector('#caption').textContent = choices[current].textContent.trim();
  document.querySelector('#count').textContent = (current + 1) + ' / ' + screens.length + ' · Sample data';
  if (!dialog.open) dialog.showModal();
}

choices.forEach((choice, i) => {
  choice.addEventListener('click', () => {
    select(i);
    positionPreview();
    if (compact.matches) choice.parentElement.scrollIntoView({block: 'start'});
  });
});
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => show(choices.findIndex(choice => choice.dataset.screen === button.dataset.open)));
});
document.querySelector('.preview').addEventListener('click', () => show(selected));
document.querySelector('#expand').addEventListener('click', () => show(selected));
document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelector('#prev').addEventListener('click', () => show(current - 1));
document.querySelector('#next').addEventListener('click', () => show(current + 1));
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
