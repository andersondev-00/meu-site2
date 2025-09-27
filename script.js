const splashesContainer = document.getElementById('splashes');

// lista de imagens e lista de cores
const splashImages = ['splash1.png', 'splash2.png', 'splash3.png', 'splash4.png', 'splash5.png']; 
const colors = ['#ff3b3b', '#ffcc00', '#33cc33', '#3399ff', '#9933ff', '#ff66cc'];

function createSplash() {
  const splash = document.createElement('div');
  splash.classList.add('splash');

  // imagem aleatória
  const img = splashImages[Math.floor(Math.random() * splashImages.length)];
  splash.style.backgroundImage = `url(${img})`;
  splash.style.backgroundRepeat = 'no-repeat';
  splash.style.backgroundSize = 'contain';

  // cor aleatória usando filtro CSS
  const color = colors[Math.floor(Math.random() * colors.length)];
  splash.style.filter = `drop-shadow(0 0 0 ${color}) saturate(200%) brightness(150%)`;

  // posição e tamanho aleatórios — menor agora
  const size = Math.random() * 100 + 50; // antes era 200 + 100
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  splash.style.width = `${size}px`;
  splash.style.height = `${size}px`;
  splash.style.left = `${x}px`;
  splash.style.top = `${y}px`;

  splashesContainer.appendChild(splash);

  setTimeout(() => splash.remove(), 3000);
}

// cria respingos a cada 700ms
setInterval(createSplash, 700);
