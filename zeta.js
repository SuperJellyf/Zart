const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("music");
const volumeControl = document.getElementById("volume-control");
let isPlaying = false;

// Botón play/pause
musicBtn.addEventListener("click", () => {
  if (!isPlaying) {
    music.play();
    musicBtn.textContent = "⏸️";
    isPlaying = true;
  } else {
    music.pause();
    musicBtn.textContent = "🎵";
    isPlaying = false;
  }
});

// Control de volumen
volumeControl.addEventListener("input", () => {
  music.volume = volumeControl.value;
});
// Detectar cuando el usuario escribe "oscar"
let buffer = "";

document.addEventListener("keydown", (e) => {
  buffer += e.key.toLowerCase();
  if (buffer.includes("oscar")) {
    buffer = ""; // reinicia para que pueda volver a activarse
    spawnOscars();
  }
});

// Función para generar las imágenes locas
function spawnOscars() {
  for (let i = 0; i < 10; i++) { // cantidad de imágenes
    const img = document.createElement("img");
    img.src = "easterggzeta.jpg"; // 👈 cambia esto por la imagen que quieras
    img.style.position = "fixed";
    img.style.width = "60px";
    img.style.height = "60px";
    img.style.left = Math.random() * window.innerWidth + "px";
    img.style.top = Math.random() * window.innerHeight + "px";
    img.style.pointerEvents = "none";
    img.style.transition = "transform 0.3s";
    img.style.zIndex = 9999;

    document.body.appendChild(img);

    // Animación loca
    let angle = Math.random() * 360;
    let speed = 2 + Math.random() * 3;
    let x = parseFloat(img.style.left);
    let y = parseFloat(img.style.top);

    const move = setInterval(() => {
      angle += 5;
      x += Math.cos(angle * Math.PI / 180) * speed;
      y += Math.sin(angle * Math.PI / 180) * speed;

      // rebotar en los bordes
      if (x < 0 || x > window.innerWidth - 60) speed = -speed;
      if (y < 0 || y > window.innerHeight - 60) speed = -speed;

      img.style.left = x + "px";
      img.style.top = y + "px";
      img.style.transform = `rotate(${angle}deg)`;
    }, 30);

    // desaparecer después de unos segundos
    setTimeout(() => {
      clearInterval(move);
      img.remove();
    }, 8000);
  }
}
// === CONFIG ZEN ===
const config = {
  particleCount: 50,
  colorSpeed: 0.05,
  trailLength: 10,
};

// === CANVAS EXISTENTE EN EL HTML ===
// Asegúrate de tener en tu HTML algo como:
// <canvas id="bg"></canvas>
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

let width, height;
function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// === Partículas flotantes ===
const particles = Array.from({ length: config.particleCount }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2 + 0.5,
  speedX: (Math.random() - 0.5) * 0.3,
  speedY: (Math.random() - 0.5) * 0.3,
  alpha: Math.random() * 0.5 + 0.3,
}));

// === Color de fondo dinámico ===
let hue = 180;

// === Mouse chill ===
const trail = [];
window.addEventListener("mousemove", (e) => {
  trail.push({ x: e.clientX, y: e.clientY, life: config.trailLength });
});

// === Animación principal ===
function draw() {
  hue += config.colorSpeed;
  if (hue >= 360) hue = 0;

  // Fondo con transición de color
  ctx.fillStyle = `hsl(${hue}, 40%, 10%)`;
  ctx.fillRect(0, 0, width, height);

  // Partículas
  for (const p of particles) {
    p.x += p.speedX;
    p.y += p.speedY;
    if (p.x < 0 || p.x > width) p.speedX *= -1;
    if (p.y < 0 || p.y > height) p.speedY *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
    ctx.fill();
  }

  // Trail del cursor
  for (let i = trail.length - 1; i >= 0; i--) {
    const t = trail[i];
    t.life -= 0.2;
    if (t.life <= 0) trail.splice(i, 1);
    else {
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.life / 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${t.life / config.trailLength / 2})`;
      ctx.fill();
    }
  }

  requestAnimationFrame(draw);
}

draw();
(function () {
  // Estilo cyberpunk
  const estiloCyberpunk = `
    body {
      background-color: #0f0f0f !important;
      color: #00ffff !important;
      font-family: 'Orbitron', sans-serif !important;
      text-shadow: 0 0 5px #00ffff, 0 0 10px #ff00ff;
    }
    a, button, input, textarea {
      background-color: #1a1a1a !important;
      color: #ff00ff !important;
      border: 1px solid #00ffff !important;
      box-shadow: 0 0 5px #00ffff;
    }
    ::selection {
      background: #ff00ff;
      color: #000;
    }
  `;

  // Inyecta el estilo
  function aplicarEstilo() {
    if (!document.getElementById('cyberpunk-style')) {
      const estilo = document.createElement('style');
      estilo.id = 'cyberpunk-style';
      estilo.innerHTML = estiloCyberpunk;
      document.head.appendChild(estilo);
    }
  }

  // Escucha toda la escritura en el documento
  document.addEventListener('keyup', () => {
    const texto = document.body.innerText.toLowerCase();
    if (texto.includes('future')) {
      aplicarEstilo();
    }
  });
})();
