const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
const numStars = 80;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2,
    s: Math.random() * 0.5
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
    ctx.fillStyle = "white";
    ctx.fill();
    star.y += star.s;
    if (star.y > canvas.height) star.y = 0;
  }
  requestAnimationFrame(animate);
}

animate();
