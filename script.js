const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const result = document.getElementById('result');
const buttons = document.querySelector('.buttons');
const card = document.querySelector('.card');

// ❌ Botón NO huye infinitamente
let lastX = 0;
let lastY = 0;

// ❌ Bloquear click SIEMPRE
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
});

// 🧠 Función para huir lejos
function escape() {
  const btnRect = noBtn.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  let x, y;

  do {
    x = Math.random() * maxX;
    y = Math.random() * maxY;
  } while (Math.hypot(x - lastX, y - lastY) < 320);

  lastX = x;
  lastY = y;

  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
}

// 😈 Huye cuando estás MUY cerca
document.addEventListener('mousemove', (e) => {
  const btnRect = noBtn.getBoundingClientRect();

  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

  if (distance < 35) {
    escape();
  }
});

// 💥 ÚLTIMA DEFENSA: si lo tocan, huye igual
noBtn.addEventListener('mouseenter', escape);

// 💖 Cuando dice SÍ
yesBtn.addEventListener('click', () => {
  buttons.style.display = 'none';
  result.style.display = 'block';
  startHearts();
});

// 💘 Lluvia de corazones
function startHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }, 300);
}
