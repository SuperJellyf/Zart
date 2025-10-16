const img = document.getElementById("saltadora");

function saltar() {
  const maxX = window.innerWidth - img.offsetWidth;
  const maxY = window.innerHeight - img.offsetHeight;

  const nuevaX = Math.floor(Math.random() * maxX);
  const nuevaY = Math.floor(Math.random() * maxY);

  img.style.left = nuevaX + "px";
  img.style.top = nuevaY + "px";
}

// Salta cada 800 milisegundos
setInterval(saltar, 800);
