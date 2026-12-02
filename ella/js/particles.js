// ==========================================
// 3. LIRIOS Y PARTÍCULAS EN MOVIMIENTO EN EL LIENZO DE FONDO (JS)
// ==========================================
const canvas = document.getElementById("petalCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class AstralParticle {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : -30;
        const rand = Math.random();
        this.type = rand > 0.72 ? "lilyFlower" : (rand > 0.35 ? "star" : "petal");
        this.size = this.type === "lilyFlower" ? 10 + Math.random() * 8 : (this.type === "star" ? 1.5 + Math.random() * 2.5 : 6 + Math.random() * 7);
        this.speedY = this.type === "star" ? 0.15 + Math.random() * 0.4 : 0.35 + Math.random() * 0.65;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.012;
        this.opacity = 0.25 + Math.random() * 0.55;
        this.twinkleSpeed = 0.02 + Math.random() * 0.03;
        this.twinklePhase = Math.random() * Math.PI * 2;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.012) * 0.3;
        this.angle += this.spin;
        this.twinklePhase += this.twinkleSpeed;

        if (this.y > canvas.height + 35) {
            this.reset(false);
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        const currentAlpha = this.opacity * (0.65 + 0.35 * Math.sin(this.twinklePhase));
        ctx.globalAlpha = currentAlpha;

        if (this.type === "lilyFlower") {
            // Flor de lirio de 6 pétalos animada por JavaScript
            for (let i = 0; i < 6; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI) / 3);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(this.size * 0.35, -this.size * 0.6, 0, -this.size);
                ctx.quadraticCurveTo(-this.size * 0.35, -this.size * 0.6, 0, 0);
                ctx.fillStyle = i % 2 === 0 ? "#f472b6" : "#fbcfe8";
                ctx.fill();
                ctx.restore();
            }
            ctx.beginPath();
            ctx.arc(0, 0, this.size * 0.18, 0, Math.PI * 2);
            ctx.fillStyle = "#bef264";
            ctx.fill();
        } else if (this.type === "star") {
            ctx.fillStyle = "#ebd074";
            ctx.beginPath();
            const r = this.size * 1.8;
            ctx.moveTo(0, -r);
            ctx.quadraticCurveTo(0, 0, r, 0);
            ctx.quadraticCurveTo(0, 0, 0, r);
            ctx.quadraticCurveTo(0, 0, -r, 0);
            ctx.quadraticCurveTo(0, 0, 0, -r);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.moveTo(0, -this.size * 1.2);
            ctx.bezierCurveTo(this.size * 0.6, -this.size * 0.4, this.size * 0.5, this.size * 0.5, 0, this.size * 1.1);
            ctx.bezierCurveTo(-this.size * 0.5, this.size * 0.5, -this.size * 0.6, -this.size * 0.4, 0, -this.size * 1.2);
            ctx.closePath();
            ctx.fillStyle = "#e27ca6";
            ctx.fill();
            ctx.strokeStyle = "rgba(235, 208, 116, 0.6)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
        }

        ctx.restore();
    }
}

let petalsStarted = false;

function initPetals() {
    resizeCanvas();
    const count = window.innerWidth < 640 ? 28 : 48;
    particles = Array.from({ length: count }, () => new AstralParticle());
}

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animatePetals);
}

function startBackgroundPetals() {
    if (petalsStarted) return;
    petalsStarted = true;
    initPetals();
    animatePetals();
}

window.addEventListener("resize", () => {
    if (petalsStarted) resizeCanvas();
});
