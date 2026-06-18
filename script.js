// -----------------------------
// QR CODE GENERATION - Author - Premsingh Padya
// -----------------------------
const PLACE_ID = "ChIJiYMQqH4FzkwRseU1ugnLUzM";

const url = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`;

QRCode.toCanvas(document.getElementById("qr"), url, {
  width: 180,
  margin: 1
});

// -----------------------------
// PARTICLE BACKGROUND (lightweight premium effect)
// -----------------------------
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedY = Math.random() * 0.6 + 0.2;
  }

  update() {
    this.y -= this.speedY;
    if (this.y < 0) {
      this.y = canvas.height;
      this.x = Math.random() * canvas.width;
    }
  }

  draw() {
    ctx.fillStyle = "rgba(56,189,248,0.5)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init() {
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}

init();
animate();