const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let errorState = false;

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;

    if(errorState && !['C','/','*','-','+','='].includes(value)){
      currentInput = '';
      errorState = false;
    }

    if(value === 'C'){
      currentInput = '';
      errorState = false;
    } else if(value === '='){
      try{
        currentInput = eval(currentInput).toString();
      } catch{
        currentInput = 'Erro';
        errorState = true;
      }
    } else {
      currentInput += value;
    }

    display.value = currentInput;
  });
});

const canvas = document.getElementById('background');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = { x: canvas.width/2, y: canvas.height/2 };
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

let particles = [];
const particleCount = 120;

for(let i=0; i<particleCount; i++){
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedX: Math.random() * 1 - 0.5,
    speedY: Math.random() * 1 - 0.5,
    color: `rgba(0,255,242,${Math.random()})`
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    let dx = mouse.x - p.x;
    let dy = mouse.y - p.y;
    let dist = Math.sqrt(dx*dx + dy*dy);
    if(dist < 100){
      p.x += dx * 0.02;
      p.y += dy * 0.02;
    }

    if(p.x < 0) p.x = canvas.width;
    if(p.x > canvas.width) p.x = 0;
    if(p.y < 0) p.y = canvas.height;
    if(p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
