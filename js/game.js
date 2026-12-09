const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const keys = {};
window.addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

const pilotoImg = new Image();
pilotoImg.src = "assets/pilotos/piloto1.png";
let pilotoCargada = false;
pilotoImg.onload = () => { pilotoCargada = true; };

const carro = {
  x: 400,
  y: 250,
  w: 50,
  h: 28,
  angulo: 0,
  velocidad: 0,
  maxVel: 5,
  aceleracion: 0.18,
  friccion: 0.05,
  giro: 0.055
};

function actualizar() {
  if (keys["arrowup"] || keys["w"]) {
    carro.velocidad = Math.min(carro.maxVel, carro.velocidad + carro.aceleracion);
  } else if (keys["arrowdown"] || keys["s"]) {
    carro.velocidad = Math.max(-carro.maxVel * 0.5, carro.velocidad - carro.aceleracion);
  } else {
    if (Math.abs(carro.velocidad) < carro.friccion) carro.velocidad = 0;
    else carro.velocidad -= Math.sign(carro.velocidad) * carro.friccion;
  }

  if (carro.velocidad !== 0) {
    const dir = carro.velocidad >= 0 ? 1 : -1;
    if (keys["arrowleft"] || keys["a"]) carro.angulo -= carro.giro * dir;
    if (keys["arrowright"] || keys["d"]) carro.angulo += carro.giro * dir;
  }

  carro.x += Math.cos(carro.angulo) * carro.velocidad;
  carro.y += Math.sin(carro.angulo) * carro.velocidad;

  carro.x = Math.max(carro.w / 2, Math.min(canvas.width - carro.w / 2, carro.x));
  carro.y = Math.max(carro.h / 2, Math.min(canvas.height - carro.h / 2, carro.y));
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Carro de prueba en pista
  ctx.save();
  ctx.translate(carro.x, carro.y);
  ctx.rotate(carro.angulo);
  ctx.fillStyle = "#ff5c8a";
  ctx.fillRect(-carro.w / 2, -carro.h / 2, carro.w, carro.h);
  ctx.fillStyle = "#fff";
  ctx.fillRect(carro.w / 4, -carro.h / 2, 6, carro.h); // frente
  ctx.restore();

  // Retrato de la piloto en la esquina inferior izquierda
  if (pilotoCargada) {
    ctx.drawImage(pilotoImg, 16, canvas.height - 146, 130, 130);
  }
}

function bucle() {
  actualizar();
  dibujar();
  requestAnimationFrame(bucle);
}

bucle();
