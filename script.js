const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const message = document.getElementById('message');
const scoreDisplay = document.getElementById('score');

const messages = [
  "📄 Aprendi a criar sites com HTML e CSS!",
  "🧠 Desenvolvi lógica no Scratch!",
  "💡 Programei interações com JavaScript!",
  "🔁 Compreendi algoritmo e fluxograma!",
  "🖥️ Montei um PC digitalmente!",
  "📝 Trabalhei com Metodologias Ágeis!",
  "⚙️ Explorei os Sistemas Operacionais!"
];

let score = 0;
let msgIndex = 0;
let jumping = false;
let velocity = 0;
let gravity = -0.7;
let isSpacePressed = false;
let jumpTime = 0;
const maxJumpTime = 20;
let positionY = 0;
let obstacleX = window.innerWidth;

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    isSpacePressed = true;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.code === "Space") {
    isSpacePressed = false;
    jumpTime = maxJumpTime;
  }
});

function updatePlayer() {
  if (isSpacePressed && jumpTime < maxJumpTime) {
    velocity = 10;
    jumpTime++;
  } else {
    velocity += gravity;
  }

  positionY += velocity;

  if (positionY < 0) {
    positionY = 0;
    velocity = 0;
    jumpTime = 0;
  }

  if (positionY > 300) {
    positionY = 300;
    velocity = 0;
  }

  player.style.bottom = positionY + "px";
}

function updateScore() {
  score++;
  scoreDisplay.textContent = `Pontuação: ${score}`;
}

function showMessage(text) {
  message.textContent = text;
  message.style.display = 'block';
  setTimeout(() => {
    message.style.display = 'none';
  }, 2000);
}

function gameLoop() {
  updatePlayer();

  obstacleX -= 5;
  obstacle.style.left = obstacleX + "px";

  if (obstacleX < -60) {
    obstacleX = window.innerWidth;
  }

  const playerRect = player.getBoundingClientRect();
  const obstacleRect = obstacle.getBoundingClientRect();
  const margin = 15;

  const adjustedPlayer = {
    left: playerRect.left + margin,
    right: playerRect.right - margin,
    top: playerRect.top + margin,
    bottom: playerRect.bottom - margin,
  };

  const adjustedObstacle = {
    left: obstacleRect.left + margin,
    right: obstacleRect.right - margin,
    top: obstacleRect.top + margin,
    bottom: obstacleRect.bottom - margin,
  };

  if (
    adjustedPlayer.right > adjustedObstacle.left &&
    adjustedPlayer.left < adjustedObstacle.right &&
    adjustedPlayer.bottom > adjustedObstacle.top &&
    adjustedPlayer.top < adjustedObstacle.bottom
  ) {
    alert("💥 Você bateu! Pontuação: " + score);
    location.reload();
  }

  if (
    adjustedObstacle.right < adjustedPlayer.left &&
    adjustedObstacle.right > adjustedPlayer.left - 10
  ) {
    showMessage(messages[msgIndex]);
    msgIndex = (msgIndex + 1) % messages.length;
    updateScore();
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
