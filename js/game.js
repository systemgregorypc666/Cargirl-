const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const keys = {};
window.addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

const pilotoImg = new Image();
pilotoImg.src = "1.jpg";
let pilotoCargada = false;
pilotoImg.onload = () => { pilotoCargada = true; };

const estado = {
  velocidad: 0,
  maxVel: 8,
  aceleracion: 0.22,
  friccion: 0.08,
  desplazamientoX: 0,
  desplazamientoCarretera: 0,
  inclinacion: 0
};

function actualizar() {
  if (keys["arrowup"] || keys["w"]) {
    estado.velocidad = Math.min(estado.maxVel, estado.velocidad + estado.aceleracion);
  } else if (keys["arrowdown"] || keys["s"]) {
    estado.velocidad = Math.max(-3, estado.velocidad - estado.aceleracion);
  } else {
    if (Math.abs(estado.velocidad) < estado.friccion) estado.velocidad = 0;
    else estado.velocidad -= Math.sign(estado.velocidad) * estado.friccion;
  }

  let giro = 0;
  if (keys["arrowleft"] || keys["a"]) giro = -1;
  if (keys["arrowright"] || keys["d"]) giro = 1;

  estado.inclinacion += (giro * 0.06 - estado.inclinacion) * 0.2;
  estado.desplazamientoX = Math.max(
    -140,
    Math.min(140, estado.desplazamientoX + giro * (estado.velocidad !== 0 ? 4 : 1.5))
  );

  estado.desplazamientoCarretera = (estado.desplazamientoCarretera + estado.velocidad * 6) % 80;
}

function dibujarCarretera() {
  // Cielo / horizonte
  ctx.fillStyle = "#1d2738";
  ctx.fillRect(0, 0, canvas.width, canvas.height * 0.42);

  // Asfalto
  ctx.fillStyle = "#343a46";
  ctx.fillRect(0, canvas.height * 0.42, canvas.width, canvas.height * 0.58);

  // Líneas de carretera moviéndose
  ctx.strokeStyle = "#f4d03f";
  ctx.lineWidth = 4;
  for (let y = canvas.height * 0.45 + estado.desplazamientoCarretera; y < canvas.height; y += 80) {
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 4, y);
    ctx.lineTo(canvas.width / 2 - 4, y + 36);
    ctx.stroke();
  }
}

function dibujarPiloto() {
  if (!pilotoCargada) return;

  const ancho = 230;
  const alto = 230;
  const x = canvas.width / 2 - ancho / 2 + estado.desplazamientoX;
  const y = canvas.height - alto + 10;

  ctx.save();
  ctx.translate(x + ancho / 2, y + alto / 2);
  ctx.rotate(estado.inclinacion);
  ctx.drawImage(pilotoImg, -ancho / 2, -alto / 2, ancho, alto);
  ctx.restore();
}

function dibujarHUD() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
  ctx.fillRect(14, 14, 210, 56);
  ctx.fillStyle = "#ffffff";
  ctx.font = "15px sans-serif";
  ctx.fillText(`Velocidad: ${Math.abs(estado.velocidad * 15).toFixed(0)} km/h`, 24, 37);
  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#cbd5e1";
  ctx.fillText("Flechas / WASD para conducir", 24, 57);
}

function bucle() {
  actualizar();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarCarretera();
  dibujarPiloto();
  dibujarHUD();
  requestAnimationFrame(bucle);
}

bucle();
