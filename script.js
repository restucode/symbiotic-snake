const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');
const logoSelectionDiv = document.getElementById('logo-selection');
const logoButtons = document.querySelectorAll('.logo-btn');

const gridSize = 20;
const canvasSize = canvas.width;

const images = {
    heads: {},
    foods: {}
};

let imagesLoaded = 0;
const totalImages = 28;

function onImageLoad() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        console.log("Semua gambar berhasil dimuat!");
        resetGame(); 
    }
}

// SNAKE LOGO
images.heads.logo1 = new Image();
images.heads.logo1.src = 'img/1.png'; 
images.heads.logo1.onload = onImageLoad;

images.heads.logo2 = new Image();
images.heads.logo2.src = 'img/2.png'; 
images.heads.logo2.onload = onImageLoad;

images.heads.logo3 = new Image();
images.heads.logo3.src = 'img/3.png'; 
images.heads.logo3.onload = onImageLoad;

images.heads.logo4 = new Image();
images.heads.logo4.src = 'img/4.png'; 
images.heads.logo4.onload = onImageLoad;

images.heads.logo5 = new Image();
images.heads.logo5.src = 'img/5.png'; 
images.heads.logo5.onload = onImageLoad;

images.heads.logo6 = new Image();
images.heads.logo6.src = 'img/6.png'; 
images.heads.logo6.onload = onImageLoad;

images.heads.logo7 = new Image();
images.heads.logo7.src = 'img/7.png'; 
images.heads.logo7.onload = onImageLoad;

images.heads.logo8 = new Image();
images.heads.logo8.src = 'img/8.png'; 
images.heads.logo8.onload = onImageLoad;

images.heads.logo9 = new Image();
images.heads.logo9.src = 'img/9.png'; 
images.heads.logo9.onload = onImageLoad;

images.heads.logo10 = new Image();
images.heads.logo10.src = 'img/10.png'; 
images.heads.logo10.onload = onImageLoad;

images.heads.logo11 = new Image();
images.heads.logo11.src = 'img/11.png'; 
images.heads.logo11.onload = onImageLoad;

images.heads.logo12 = new Image();
images.heads.logo12.src = 'img/11.png'; 
images.heads.logo12.onload = onImageLoad;

images.heads.logo13 = new Image();
images.heads.logo13.src = 'img/13.png'; 
images.heads.logo13.onload = onImageLoad;

images.heads.logo14 = new Image();
images.heads.logo14.src = 'img/15.png'; 
images.heads.logo14.onload = onImageLoad;

//Foods IMG 
images.foods.food1 = new Image();
images.foods.food1.src = 'img/1.png';
images.foods.food1.onload = onImageLoad;

images.foods.food2 = new Image();
images.foods.food2.src = 'img/2.png';
images.foods.food2.onload = onImageLoad;

images.foods.food3 = new Image();
images.foods.food3.src = 'img/3.png';
images.foods.food3.onload = onImageLoad;

images.foods.food4 = new Image();
images.foods.food4.src = 'img/4.png';
images.foods.food4.onload = onImageLoad;

images.foods.food5 = new Image();
images.foods.food5.src = 'img/5.png';
images.foods.food5.onload = onImageLoad;

images.foods.food6 = new Image();
images.foods.food6.src = 'img/6.png';
images.foods.food6.onload = onImageLoad;

images.foods.food7 = new Image();
images.foods.food7.src = 'img/7.png';
images.foods.food7.onload = onImageLoad;

images.foods.food8 = new Image();
images.foods.food8.src = 'img/8.png';
images.foods.food8.onload = onImageLoad;

images.foods.food9 = new Image();
images.foods.food9.src = 'img/9.png';
images.foods.food9.onload = onImageLoad;

images.foods.food10 = new Image();
images.foods.food10.src = 'img/10.png';
images.foods.food10.onload = onImageLoad;

images.foods.food11 = new Image();
images.foods.food11.src = 'img/11.png';
images.foods.food11.onload = onImageLoad;

images.foods.food12 = new Image();
images.foods.food12.src = 'img/12.png';
images.foods.food12.onload = onImageLoad;

images.foods.food13 = new Image();
images.foods.food13.src = 'img/13.png';
images.foods.food13.onload = onImageLoad;

images.foods.food14 = new Image();
images.foods.food14.src = 'img/15.png';
images.foods.food14.onload = onImageLoad;

const foodOptions = [images.foods.food1, images.foods.food2, images.foods.food3,
    images.foods.food4, images.foods.food5, images.foods.food6, images.foods.food7,
    images.foods.food8, images.foods.food9, images.foods.food10, images.foods.food11,
    images.foods.food12, images.foods.food13, images.foods.food14
];

let snake = [];
let food = {};
let dx = gridSize;
let dy = 0;
let score = 0;
let changingDirection = false;
let gameStarted = false;
let gameInterval;
let gameSpeed = 150;
let currentSnakeHeadImg = images.heads.logo1; 

function generateFood() {
    let newFoodX, newFoodY;
    let collisionWithSnake;
    do {
        newFoodX = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
        newFoodY = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
        collisionWithSnake = snake.some(part => part.x === newFoodX && part.y === newFoodY);
    } while (collisionWithSnake);

    
    const randomFoodImg = foodOptions[Math.floor(Math.random() * foodOptions.length)];
    food = { x: newFoodX, y: newFoodY, img: randomFoodImg };
}

function draw() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    if (food.img && food.img.complete) {
        ctx.drawImage(food.img, food.x, food.y, gridSize, gridSize);
    }

    snake.forEach(part => {
        if (part.img && part.img.complete) {
            ctx.drawImage(part.img, part.x, part.y, gridSize, gridSize);
        } else { 
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(part.x, part.y, gridSize, gridSize);
        }
    });
}

function moveSnake() {
    if (!gameStarted) return;

    const oldFoodImg = food.img; 
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy,
        img: currentSnakeHeadImg 
    };

    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize || checkCollisionWithSelf(head)) {
        gameOver();
        return;
    }

    snake.unshift(head);

    const didEatFood = head.x === food.x && head.y === food.y;
    if (didEatFood) {
        score += 10;
        scoreDisplay.textContent = score;
        
        if (snake.length > 1) {
            snake[1].img = oldFoodImg;
        }

        generateFood();
        gameSpeed = Math.max(50, gameSpeed - 5);
        clearInterval(gameInterval);
        gameInterval = setInterval(gameTick, gameSpeed);
    } else {
        snake.pop();
    }

    changingDirection = false;
}

function checkCollisionWithSelf(head) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function gameOver() {
    gameStarted = false;
    clearInterval(gameInterval);
    alert(`Game Over! Your score: ${score}`);
    startButton.style.display = 'block';
    logoSelectionDiv.style.display = 'block';
}

function changeDirection(event) {
    if (changingDirection || !gameStarted) return;
    changingDirection = true;

    const keyPressed = event.keyCode;
    const LEFT_KEY = 37, UP_KEY = 38, RIGHT_KEY = 39, DOWN_KEY = 40;
    const goingUp = dy === -gridSize, goingDown = dy === gridSize, goingRight = dx === gridSize, goingLeft = dx === -gridSize;

    if (keyPressed === LEFT_KEY && !goingRight) { dx = -gridSize; dy = 0; }
    if (keyPressed === UP_KEY && !goingDown) { dx = 0; dy = -gridSize; }
    if (keyPressed === RIGHT_KEY && !goingLeft) { dx = gridSize; dy = 0; }
    if (keyPressed === DOWN_KEY && !goingUp) { dx = 0; dy = gridSize; }
}

function resetGame() {
    snake = [
        { x: gridSize * 5, y: gridSize * 5, img: currentSnakeHeadImg },
        { x: gridSize * 4, y: gridSize * 5, img: currentSnakeHeadImg },
        { x: gridSize * 3, y: gridSize * 5, img: currentSnakeHeadImg }
    ];
    dx = gridSize;
    dy = 0;
    score = 0;
    scoreDisplay.textContent = score;
    gameSpeed = 150;
    generateFood();
    draw();
}

function gameTick() {
    moveSnake();
    draw();
}

// --- EVENT LISTENERS ---

logoButtons.forEach(button => {
    button.addEventListener('click', () => {
        logoButtons.forEach(btn => btn.classList.remove('selected'));

        button.classList.add('selected');

        const logoKey = button.dataset.logo;
        currentSnakeHeadImg = images.heads[logoKey];

        if (!gameStarted) {
            snake[0].img = currentSnakeHeadImg;
            draw();
        }
    });
});

// Event listener untuk tombol mulai
startButton.addEventListener('click', () => {
    if (!gameStarted) {
        resetGame();
        gameStarted = true;
        startButton.style.display = 'none';
        logoSelectionDiv.style.display = 'none';
        gameInterval = setInterval(gameTick, gameSpeed);
    }
});

document.addEventListener('keydown', changeDirection);