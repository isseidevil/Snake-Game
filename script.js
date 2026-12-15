
// Get HTML elements
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

// Game settings
const box = 20;

let snake;
let food;
let direction;
let nextDirection;
let score;
let gameInterval;
let gameRunning = false;

// Start or restart game
function startGame() {

    clearInterval(gameInterval);

    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";

    score = 0;
    scoreElement.textContent = score;

    food = createFood();

    gameRunning = true;
    message.textContent = "Game Started!";
    startBtn.textContent = "Restart Game";

    drawGame();

    gameInterval = setInterval(gameLoop, 150);
}

// Create food randomly
function createFood() {

    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * (canvas.width / box)) * box,
            y: Math.floor(Math.random() * (canvas.height / box)) * box
        };
    } while (snake.some(part =>
        part.x === newFood.x && part.y === newFood.y
    ));

    return newFood;
}

// Handle keyboard controls
document.addEventListener("keydown", function(event) {

    const keys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (keys.includes(event.key)) {
        event.preventDefault();
    }

    if (!gameRunning) return;

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        nextDirection = "UP";
    }

    else if (event.key === "ArrowDown" && direction !== "UP") {
        nextDirection = "DOWN";
    }

    else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        nextDirection = "LEFT";
    }

    else if (event.key === "ArrowRight" && direction !== "LEFT") {
        nextDirection = "RIGHT";
    }
});

// Main game loop
function gameLoop() {

    direction = nextDirection;

    let head = {
        x: snake[0].x,
        y: snake[0].y
    };

    // Move snake
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Check wall collision
    if (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    // Check if food is eaten
    const ateFood =
        head.x === food.x && head.y === food.y;

    // Check self collision
    const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

    for (let part of bodyToCheck) {
        if (head.x === part.x && head.y === part.y) {
            endGame();
            return;
        }
    }

    // Add new head
    snake.unshift(head);

    if (ateFood) {
        score += 10;
        scoreElement.textContent = score;
        food = createFood();
    } else {
        // Remove last body part
        snake.pop();
    }

    drawGame();
}

// Draw snake and food

function drawGame() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "#ff3864";
    ctx.shadowColor = "#ff1744";
    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.arc(
        food.x + box / 2,
        food.y + box / 2,
        box / 2 - 3,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Draw snake
    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#b7ffca" : "#22e66b";

        ctx.shadowColor = "#22e66b";
        ctx.shadowBlur = index === 0 ? 15 : 8;

        ctx.fillRect(
            part.x + 1,
            part.y + 1,
            box - 3,
            box - 3
        );
    });

    // Reset shadow
    ctx.shadowBlur = 0;
}


// Game over
function endGame() {

    clearInterval(gameInterval);

    gameRunning = false;

    message.textContent = "Game Over! Final Score: " + score;
    startBtn.textContent = "Play Again";
}

// Start button click
startBtn.addEventListener("click", startGame);
