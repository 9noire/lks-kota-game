const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")

const player = {
    x: 180,
    y: 450,
    w: 40,
    h: 40,
    speed: 8
}

const enemy = {
    x: Math.random() * 360,
    y: 0,
    w: 40,
    h: 40,
    speed: 12
}

let gameOver = false
const keys = {}

window.addEventListener("keydown", e => keys[e.key] = true)
window.addEventListener("keyup", e => keys[e.key] = false)

function detectCollision(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    )
}

function update() {
    if (gameOver) return

    if (keys["ArrowLeft"] || keys["a"] || keys["A"]) player.x -= player.speed
    if (keys["ArrowRight"] || keys["d"] || keys["D"]) player.x += player.speed
    if (keys["ArrowUp"] || keys["w"] || keys ["W"]) player.y -= player.speed
    if(keys["ArrowDown"] || keys["s"] || keys["S"]) player.y += player.speed

    enemy.y += enemy.speed

if (enemy.y > canvas.height || enemy.y + enemy.h < 0) {

    if (Math.random() < 0.5) {
        enemy.y = -enemy.h
        enemy.speed = Math.abs(enemy.speed)
    } else {
        enemy.y = canvas.height
        enemy.speed = -Math.abs(enemy.speed)
    }

    enemy.x = Math.random() * (canvas.width - enemy.w)
}


    if (detectCollision(player, enemy)) {
        gameOver = true
    }

    // Boundary
    player.x = Math.max(0, Math.min(canvas.width - player.w, player.x))
    player.y = Math.max(0, Math.min(canvas.height - player.h  , player.y))
}

// DRAW
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = "red"
    ctx.fillRect(player.x, player.y, player.w, player.h)

    ctx.fillStyle = "skyblue"
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h)

    if (gameOver) {
        ctx.fillStyle = "white"
        ctx.font = "30px Arial" 
    }
}

// LOOP
function gameLoop() {
    update()
    draw()
    requestAnimationFrame(gameLoop)
}

gameLoop()
