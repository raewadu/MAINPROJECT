const music = document.getElementById("bg-music");
music.volume = 0.05;
document.body.addEventListener("click", () => {
  music.muted = false;
  music.volume = 0.05;
  music.play();
}, { once: true });

const rightBtn = document.querySelector('.right')
const leftBtn = document.querySelector('.left')
const body = document.querySelector('body')
let bgId=0
let textId=0
let textsSets = [];
let backgrounds = [];
let mainBackgrounds = [];

function saveState() {
  localStorage.setItem('bgId', bgId);
  localStorage.setItem('textId', textId);
}

function updateBackground() {
  const current = mainBackgrounds[bgId];

  body.style.backgroundImage = `url('${current.src}')`;

  music.src = current.sound;
  music.volume = 0.05;
  music.play();
  const texts = textsSets[textId % textsSets.length];
  saveState();
}
const savedBgId = localStorage.getItem('bgId');
const savedTextId = localStorage.getItem('textId');

if (savedBgId !== null) {
  const parsed = parseInt(savedBgId, 10);
  bgId = isNaN(parsed) ? 0 : parsed;
}
if (savedTextId !== null) {
  const parsed = parseInt(savedTextId, 10);
  textId = isNaN(parsed) ? 0 : parsed;
}
fetch('../data/backgrounds.json')
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    mainBackgrounds = data.mainBackground;
    textsSets = [data.text, data.text2, data.text3];
    backgrounds = data.backgrounds;
    updateBackground();
  });
  
rightBtn.addEventListener('click', ()=>{
  bgId = (bgId + 1) % mainBackgrounds.length;
  textId = (textId + 1) % textsSets.length;
  updateBackground();
})
leftBtn.addEventListener('click', ()=>{
  bgId = (bgId - 1 + mainBackgrounds.length) % mainBackgrounds.length;
  textId = (textId - 1 + textsSets.length) % textsSets.length;
  updateBackground();
})