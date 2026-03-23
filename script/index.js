const music = document.getElementById("bg-music");
music.volume = 0.05;
document.body.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  music.muted = false;
  music.volume = 0.05;
  music.play();
}, { once: true });

const rightBtn = document.querySelector('.right')
const leftBtn = document.querySelector('.left')
const body = document.querySelector('body')
const info = document.querySelector('.main-info')


let bgId=0
let textId=0
let textsSets = [];
let backgrounds = [];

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
    textsSets = [data.text, data.text2, data.text3];
    backgrounds = data.backgrounds;
    updateMenu();
    updateBackground();
  });

function saveState() {
  localStorage.setItem('bgId', bgId);
  localStorage.setItem('textId', textId);
}

function updateBackground() {
  const current = backgrounds[bgId];
  
  

  body.style.backgroundImage = `url('${current.src}')`;

  music.src = current.sound;
  music.volume = 0.05;
  music.play();
    saveState();
}
function updateMenu() {
  const texts = textsSets[textId % textsSets.length];
  info.innerHTML=`<div class="container">
            <h1>${texts[5].p}</h1>
            <div class="block">
                <p>${texts[0].p}</p>
                    <p>${texts[1].p}</p>
            </div> 
            <div class="block">
                <iframe width="1024" height="576 "  src="${texts[4].p}" title="Dark Souls - Opening Cinematic HD" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>

            <div class="block">
                    
                    <p>${texts[2].p}</p>
                    <p>${texts[3].p}"
                    </p>
                    
            </div>
        </div>`
        saveState();
}


rightBtn.addEventListener('click', ()=>{
  bgId = (bgId + 1) % backgrounds.length;
  textId = (textId + 1) % textsSets.length;
  updateMenu();
  updateBackground();
})
leftBtn.addEventListener('click', ()=>{
  bgId = (bgId - 1 + backgrounds.length) % backgrounds.length;
  textId = (textId - 1 + textsSets.length) % textsSets.length;
  updateMenu();
  updateBackground();
})