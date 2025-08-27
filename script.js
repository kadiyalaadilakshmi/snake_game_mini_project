const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreSpan = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

const upBtn = document.getElementById('up');
const downBtn = document.getElementById('down');
const leftBtn = document.getElementById('left');
const rightBtn = document.getElementById('right');

let gridSize = 20;
let tileCount;
let snake = [{ x: 9, y: 9 }];
let velocityX = 1;
let velocityY = 0;
let food = { x: 0, y: 0 };
let score = 0;
let gameRunning = true;

// Make canvas responsive
function resizeCanvas() {
  const size = Math.min(window.innerWidth * 0.9, 400);
  canvas.width = size;
  canvas.height = size;
  tileCount = Math.floor(canvas.width / gridSize);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function placeFood() {
  while (true) {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
    if (!snake.some(part => part.x === food.x && part.y === food.y)) break;
  }
}

function resetGame() {
  snake = [{ x: 9, y: 9 }];
  velocityX = 1;
  velocityY = 0;
  score = 0;
  gameRunning = true;
  placeFood();
  gameOverScreen.style.visibility = 'hidden';
}

function update() {
  if (!gameRunning) return;
  const head = { x: snake[0].x + velocityX, y: snake[0].y + velocityY };

  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount ||
      snake.slice(1).some(part => part.x === head.x && part.y === head.y)) {
    gameRunning = false;
    showGameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    placeFood();
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#4caf50';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#80e27e' : '#2e7d32';
    ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
  });

  ctx.fillStyle = '#eee';
  ctx.font = `${canvas.width/20}px Arial`;
  ctx.fillText('Score: ' + score, 10, 30);
}

function gameLoop() {
  update();
  draw();
}

function showGameOver() {
  finalScoreSpan.textContent = 'Your Score: ' + score;
  gameOverScreen.style.visibility = 'visible';
}

// Desktop controls
window.addEventListener('keydown', e => {
  if (!gameRunning) return;
  switch (e.key) {
    case 'ArrowUp':    if (velocityY!==1){ velocityX=0; velocityY=-1; } break;
    case 'ArrowDown':  if (velocityY!==-1){ velocityX=0; velocityY=1; } break;
    case 'ArrowLeft':  if (velocityX!==1){ velocityX=-1; velocityY=0; } break;
    case 'ArrowRight': if (velocityX!==-1){ velocityX=1; velocityY=0; } break;
  }
});

// Mobile touch controls
upBtn.onclick = () => { if (velocityY!==1){ velocityX=0; velocityY=-1; } };
downBtn.onclick = () => { if (velocityY!==-1){ velocityX=0; velocityY=1; } };
leftBtn.onclick = () => { if (velocityX!==1){ velocityX=-1; velocityY=0; } };
rightBtn.onclick = () => { if (velocityX!==-1){ velocityX=1; velocityY=0; } };

restartBtn.onclick = resetGame;

resetGame();
setInterval(gameLoop, 100);
