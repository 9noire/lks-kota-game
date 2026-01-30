const board = document.getElementById("board");
const ctx = board.getContext("2d");

// Player Stats
const player = {
    x : 50,
    y : 50,
    size : 13,
    speed : 2
};

// Score Logic
let score = 0;

// Speed Global
let moveSpeed = 0;
let sprintStamina = 100;
const maxStamina = 100;

// Key Press Logic
const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
})
window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
})

// Coin Stats and Logic
let coin = {
    x : Math.random() * (board.width - 10),
    y : Math.random() * (board.height - 10),
    size : 6
}
function respawnCoin() {
    coin.x = Math.random() * (board.width - coin.size); 
    coin.y = Math.random() * (board.height - coin.size);
}

// Sounds
let coinSound = new Audio("./assets/coin_pickup.mp3")

// Updates
function update() {
    moveSpeed = player.speed;

    // Keys
    if (keys["Shift"] && sprintStamina > 0) {
        moveSpeed = player.speed + 2;
        sprintStamina -= 0.5
    }

    if (!keys["Shift"]) {
        sprintStamina += 0.1;
    }

    if (keys["ArrowUp"] || keys["w"]) player.y -= moveSpeed;
    if (keys["ArrowDown"] || keys["s"]) player.y += moveSpeed;
    if (keys["ArrowLeft"] || keys["a"]) player.x -= moveSpeed;
    if (keys["ArrowRight"] || keys["d"]) player.x += moveSpeed;

    if (keys["Shift"] && keys["ArrowUp"]) player.y -= player.speed + 2;

    if (detectCollision(player, coin)) {
        score++;
        respawnCoin();
        coinSound.currentTime = 0;
        coinSound.play();
    }

    if (sprintStamina < 0) sprintStamina = 0;
    if (sprintStamina > maxStamina) sprintStamina = maxStamina;

}

 function draw() {
    ctx.clearRect(0, 0, board.width, board.height)

    // Player
    ctx.fillStyle = "cyan";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Coin
    ctx.fillStyle = "gold";
    ctx.beginPath();
    ctx.arc(coin.x + coin.size/2, coin.y + coin.size/2, coin.size/2, 0, Math.PI*2);
    ctx.fill();

    // Score
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 25);

    // Current Speed
    ctx.fillStyle = "gold";
    ctx.font = "10px Arial";
    ctx.fillText("Current Speed: " + moveSpeed, 200, 15 )

    //Stamina
    ctx.fillStyle = "white";
    ctx.font = "10px Arial";
    ctx.fillText("Current stamina: " + sprintStamina, 200, 30 )


    // Border
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x > board.width - player.size) 
        player.x = board.width - player.size;
    if (player.y > board.height - player.size) 
        player.y = board.height - player.size;

}

    // Collision Logic
    function detectCollision(a, b) {
        return a.x < b.x + b.size &&
            a.x + a.size > b.x &&
            a.y < b.y + b.size &&
            a.y + a.size > b.y;

    }

    function gameLoop() {
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }

    gameLoop();