const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");

const bird = {
  x: 60,
  y: 200,
  size: 30,
  velocity: 0,
  gravity: 0.6,
  jump: -10,
  color: "red",
  shape: "square"
};

const pipe = {
  x: canvas.width,
  width: 70,
  height: 200,
  gap: 150,
  speed: 2
};

let gameOver = false;
let pipePassed = false;

function randomColor() {
  return `rgb(
    ${Math.floor(Math.random() * 255)},
    ${Math.floor(Math.random() * 255)},
    ${Math.floor(Math.random() * 255)}
  )`;
}

document.addEventListener("keydown", () => {
  if (!gameOver) {
    bird.velocity = bird.jump;
    bird.color = randomColor();
  }
});

function update() {
  
  bird.velocity += bird.gravity;
  bird.y += bird.velocity;

  pipe.x -= pipe.speed;

  if (!pipePassed && pipe.x + pipe.width < bird.x) {
    pipePassed = true;
    bird.shape = "circle";

    setTimeout(() => {
      bird.shape = "square";
    }, 200);
  }

  if (pipe.x < -pipe.width) {
    pipe.x = canvas.width;
    pipePassed = false;
  }

  checkCollision();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = bird.color;

  if (bird.shape === "circle") {
    ctx.beginPath();
    ctx.arc(
      bird.x + bird.size / 2,
      bird.y + bird.size / 2,
      bird.size / 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  } else {
    ctx.fillRect(bird.x, bird.y, bird.size, bird.size);
  }

  // Draw pipes
  ctx.fillStyle = "black";
  ctx.fillRect(pipe.x, 0, pipe.width, pipe.height);
  ctx.fillRect(
    pipe.x,
    pipe.height + pipe.gap,
    pipe.width,
    canvas.height
  );
}

function checkCollision() {
 
  if (bird.y < 0 || bird.y + bird.size > canvas.height) {
    endGame();
  }


  if (
    bird.x + bird.size > pipe.x &&
    bird.x < pipe.x + pipe.width &&
    (bird.y < pipe.height ||
      bird.y + bird.size > pipe.height + pipe.gap)
  ) {
    endGame();
  }
}

function endGame() {
  gameOver = true;
  alert("Game Over");
}

function gameLoop() {
  if (!gameOver) {
    update();
    draw();
    requestAnimationFrame(gameLoop);
  }
}

gameLoop();
