const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Tank properties
const tank = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 30,
    height: 30,
    speed: 5,
    direction: 0 // degrees: 0 = right, 90 = down, 180 = left, 270 = up
};

// Draw tank
function drawTank() {
    ctx.save();
    ctx.translate(tank.x, tank.y);
    ctx.rotate(tank.direction * Math.PI / 180);
    ctx.fillStyle = 'green';
    ctx.fillRect(-tank.width / 2, -tank.height / 2, tank.width, tank.height);
    ctx.restore();
}

// Game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTank();
    requestAnimationFrame(gameLoop);
}

// Handle keyboard input
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            tank.direction = 270;
            tank.y -= tank.speed;
            break;
        case 'ArrowDown':
            tank.direction = 90;
            tank.y += tank.speed;
            break;
        case 'ArrowLeft':
            tank.direction = 180;
            tank.x -= tank.speed;
            break;
        case 'ArrowRight':
            tank.direction = 0;
            tank.x += tank.speed;
            break;
    }
});

gameLoop();