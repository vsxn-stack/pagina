const badge = document.getElementById('badge');
const badgeInner = document.getElementById('badgeInner');
const canvas = document.getElementById('cordonCanvas');
const ctx = canvas.getContext('2d');

let isDragging = false;
let x = window.innerWidth / 2;
let y = 100; // Posición inicial más arriba
let vx = 0, vy = 0;
let rotationY = 0;
let vRotation = 0;

const anchorX = window.innerWidth / 2;
const anchorY = -50;
const targetY = 100; // Posición de reposo más arriba (antes era 250)
const stiffness = 0.15;
const friction = 0.88;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

badge.addEventListener('mousedown', (e) => {
    isDragging = true;
});

window.addEventListener('mouseup', () => {
    isDragging = false;
});

window.addEventListener('mousemove', (e) => {
    if (isDragging) {
        x = e.clientX;
        y = e.clientY;
        vRotation = e.movementX * 1.8;
    }
});

function animate() {
    if (!isDragging) {
        let ax = (anchorX - x) * stiffness;
        let ay = (targetY - y) * stiffness; // Usa el nuevo targetY más alto
        
        vx += ax;
        vy += ay;
        vx *= friction;
        vy *= friction;
        
        x += vx;
        y += vy;

        vRotation *= 0.98;
        rotationY += vRotation;
    } else {
        rotationY += (0 - (rotationY % 360)) * 0.1;
    }

    badge.style.left = `${x - 140}px`;
    badge.style.top = `${y}px`;
    
    let tiltZ = vx * 0.8;
    badgeInner.style.transform = `rotateY(${rotationY}deg) rotateZ(${tiltZ}deg)`;

    drawCord();
    requestAnimationFrame(animate);
}

function drawCord() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.quadraticCurveTo(anchorX, y * 0.5, x, y);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 4;
    ctx.stroke();
}

animate();