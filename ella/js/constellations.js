// ==========================================
// ATLAS CELESTE DE CONSTELACIONES (INDEX)
// ==========================================
function cleanConstellationsRoute() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    try {
        const url = new URL(window.location.href);
        const cleanPath = url.pathname.replace(/\/index(?:\.html?)?$/i, "/");
        if (cleanPath !== url.pathname) {
            window.history.replaceState(null, "", cleanPath + url.search + url.hash);
        }
    } catch (e) {}
}

cleanConstellationsRoute();

function initStarfieldCanvas() {
    const canvas = document.getElementById("starfieldCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars = [];
    const buildStars = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const count = Math.min(85, Math.max(36, Math.floor((canvas.width * canvas.height) / 14000)));
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 0.7 + Math.random() * 1.5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.012 + Math.random() * 0.025,
            gold: Math.random() > 0.72
        }));
    };

    buildStars();
    window.addEventListener("resize", buildStars);

    let tick = 0;
    function render() {
        tick++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const s of stars) {
            const alpha = 0.25 + Math.abs(Math.sin(tick * s.speed + s.phase)) * 0.65;
            ctx.fillStyle = s.gold
                ? `rgba(253, 224, 71, ${alpha.toFixed(2)})`
                : `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
}

function initHemisphereFilters() {
    const buttons = document.querySelectorAll("[data-sky-filter]");
    const cards = document.querySelectorAll("[data-hemisphere]");
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.skyFilter;
            buttons.forEach(b => b.classList.toggle("active-pill", b === btn));
            cards.forEach(card => {
                const region = card.dataset.hemisphere || "all";
                const show = target === "all" || region === target || region === "all";
                card.classList.toggle("hidden", !show);
            });
        });
    });
}

function attachConstellationImageFallbacks() {
    document.querySelectorAll("[data-fallback-label]").forEach(img => {
        img.addEventListener("error", () => {
            if (img.dataset.fallbackDone) return;
            img.dataset.fallbackDone = "true";
            const label = img.dataset.fallbackLabel || "Constelación";
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#070b1a"/><circle cx="110" cy="95" r="3" fill="#fde047"/><circle cx="195" cy="70" r="2.5" fill="#fff"/><circle cx="240" cy="145" r="3.5" fill="#fde047"/><circle cx="300" cy="195" r="2.5" fill="#93c5fd"/><path d="M110 95 L195 70 L240 145 L300 195" stroke="rgba(253,224,71,0.45)" fill="none" stroke-dasharray="4 4"/><text x="200" y="255" text-anchor="middle" fill="#cbd5e1" font-family="serif" font-size="16">${label}</text></svg>`;
            img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
        });
    });
}

function initConstellationsPage() {
    initStarfieldCanvas();
    initHemisphereFilters();
    attachConstellationImageFallbacks();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConstellationsPage);
} else {
    initConstellationsPage();
}
