// carrusel infinito fluido sin saltos 💅
const track = document.getElementById("track");
const clone = track.cloneNode(true);
track.parentNode.appendChild(clone);

let position = 0;
const speed = 0.5; // pixeles por frame (ajusta la velocidad)
const totalWidth = track.scrollWidth;

function loop() {
  position -= speed;
  if (Math.abs(position) >= totalWidth) {
    position = 0; // resetea cuando pasa el ancho total
  }

  track.style.transform = `translateX(${position}px)`;
  track.nextElementSibling.style.transform = `translateX(${position + totalWidth}px)`;

  requestAnimationFrame(loop);
}

loop();
const frases = [
  "👁 Estoy viendo tu cursor...",
  "Pssst... no abras la pestaña de Network...",
  "Error 404: tu dignidad no fue encontrada.",
  "¿Quién ejecutó esta función? No fui yo 😳",
  "El gato de Schrödinger aprueba tu arte."
];
setInterval(() => {
  console.log("%c" + frases[Math.floor(Math.random() * frases.length)], "color:#0ff;background:#111;padding:4px;border-radius:5px;");
}, 8000);
document.addEventListener("click", () => {
  const beep = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
  beep.volume = 0.3;
  beep.play();
});
const cursor = document.createElement("div");
cursor.style.cssText = `
  position:fixed;width:15px;height:15px;background:#0ff;
  border-radius:50%;pointer-events:none;z-index:9999;
  transition:transform 0.1s ease-out;
`;
document.body.appendChild(cursor);

window.addEventListener("mousemove", e => {
  cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(1.5)`;
  setTimeout(() => cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(1)`, 100);
});
let buffer = "";
window.addEventListener("keydown", e => {
  buffer += e.key.toLowerCase();
  if (buffer.includes("hack")) {
    document.body.style.background = "#00ff00";
    document.body.style.color = "#000";
    console.log("%cACCESO CONCEDIDO 💾", "background:#000;color:#0f0;padding:5px;");
    buffer = "";
  }
  if (buffer.length > 10) buffer = "";
});
let rave = false;
window.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "r") {
    rave = !rave;
    if (rave) {
      let hue = 0;
      const loop = setInterval(() => {
        if (!rave) return clearInterval(loop);
        document.body.style.filter = `hue-rotate(${hue++}deg)`;
      }, 50);
    } else {
      document.body.style.filter = "none";
    }
  }
});
const originalTitle = document.title;
window.addEventListener("blur", () => {
  document.title = "😾 Vuelve bro que se ve chido";
});
window.addEventListener("focus", () => {
  document.title = originalTitle;
});
// === Cursor personalizado sin alterar el HTML ni el fondo ===

// URL de tu imagen del cursor
const cursorImg = "https://i.imgur.com/2c3vo6h.png";

// Crear un <style> con la regla de cursor y agregarlo al <head>
const estilo = document.createElement("style");
estilo.innerHTML = `
  * {
    cursor: url('${cursorImg}') 16 16, auto !important;
  }
`;
document.head.appendChild(estilo);
