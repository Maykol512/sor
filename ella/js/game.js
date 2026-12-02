// ==========================================
// 2. SISTEMA COMPLETO DEL VIDEOJUEGO 2D PIXEL ART (5 NIVELES)
//    "LA NIÑA EXPLORADORA"
// ==========================================
const fnafSection = document.getElementById("fnafGameSection");
const fnafCrtScreen = document.getElementById("fnafCrtScreen");
const fnafCanvas = document.getElementById("fnafPitCanvas");
const fnafCtx = fnafCanvas.getContext("2d");
const fnafOverlay = document.getElementById("fnafOverlay");
const fnafOverlayBadge = document.getElementById("fnafOverlayBadge");
const fnafOverlayTitle = document.getElementById("fnafOverlayTitle");
const fnafOverlayText = document.getElementById("fnafOverlayText");
const fnafOverlayIcon = document.getElementById("fnafOverlayIcon");
const victorySurpriseVideo = document.getElementById("victorySurpriseVideo");
const btnOpenVideoSurprise = document.getElementById("btnOpenVideoSurprise");
const surpriseVideoModal = document.getElementById("surpriseVideoModal");
const btnCloseSurpriseVideo = document.getElementById("btnCloseSurpriseVideo");
const startFnafBtn = document.getElementById("startFnafBtn");
const openFnafGameBtn = document.getElementById("openFnafGameBtn");

// Elementos del Cuento Ilustrado entre capítulos
const storyChapterModal = document.getElementById("storyChapterModal");
const storyChapterBadge = document.getElementById("storyChapterBadge");
const storyChapterIllust = document.getElementById("storyChapterIllust");
const storyChapterTitle = document.getElementById("storyChapterTitle");
const storyChapterText = document.getElementById("storyChapterText");
const btnContinueStory = document.getElementById("btnContinueStory");

// Elementos HUD minimalistas
const atariStageTitle = document.getElementById("atariStageTitle");

// Menú de Pausa
const btnPauseGame = document.getElementById("btnPauseGame");
const pauseGameModal = document.getElementById("pauseGameModal");
const btnResumeGame = document.getElementById("btnResumeGame");
const btnRestartCurrentLevel = document.getElementById("btnRestartCurrentLevel");

// Modal de la Caja Misteriosa del Nivel 4 (DOOM)
const gtaBoxModal = document.getElementById("gtaBoxModal");
const gtaBoxFormContainer = document.getElementById("gtaBoxFormContainer");
const gtaBoxRevealContainer = document.getElementById("gtaBoxRevealContainer");
const gtaBoxForm = document.getElementById("gtaBoxForm");
const gtaBoxInput = document.getElementById("gtaBoxInput");
const gtaBoxError = document.getElementById("gtaBoxError");
const closeGtaBoxBtn = document.getElementById("closeGtaBoxBtn");
const btnContinueAfterGta = document.getElementById("btnContinueAfterGta");

let fnafRunning = false;
let fnafPaused = false;
let storyChapterOpen = false;
let victoryCelebrationActive = false;
let showVictoryBannerOnCanvas = false;
let victoryAnimTick = 0;
let storyBannerText = "";
let storyBannerTimer = 0;
const storyFireflies = Array.from({ length: 26 }, (_, idx) => ({
    x: 60 + ((idx * 173) % (WORLD_W - 120)),
    y: 60 + ((idx * 131) % (WORLD_H - 120)),
    phase: idx * 0.7,
    speed: 0.25 + (idx % 4) * 0.08,
    color: idx % 3 === 0 ? "#fde047" : (idx % 3 === 1 ? "#f9a8d4" : "#93c5fd")
}));

const inputKeys = {
    up: false,
    down: false,
    left: false,
    right: false,
    sprint: false
};

// ==========================================
// 2.1 MOTOR DE SONIDO RETRO PROCEDIMENTAL (PASOS, SUSPENSO, PUERTAS, SUSTO Y VICTORIA)
// ==========================================
let retroAudioCtx = null;
let bgmIntervalId = null;
let bgmStep = 0;

function ensureRetroAudio() {
    if (!soundEnabled) return null;
    if (!retroAudioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) retroAudioCtx = new AudioCtx();
    }
    if (retroAudioCtx && retroAudioCtx.state === "suspended") {
        retroAudioCtx.resume().catch(() => { });
    }
    return retroAudioCtx;
}

function playRetroTone(freq = 440, duration = 0.08, type = "square", vol = 0.06, slideFreq = null) {
    const actx = ensureRetroAudio();
    if (!actx) return;
    try {
        const osc = actx.createOscillator();
        const gain = actx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, actx.currentTime);
        if (slideFreq) {
            osc.frequency.linearRampToValueAtTime(slideFreq, actx.currentTime + duration);
        }
        gain.gain.setValueAtTime(vol, actx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + duration);
        osc.connect(gain);
        gain.connect(actx.destination);
        osc.start();
        osc.stop(actx.currentTime + duration);
    } catch (e) { }
}

function sfxStepPlayer() {
    playRetroTone(190 + Math.random() * 35, 0.035, "triangle", 0.03);
}
function sfxStepAnimatronic() {
    playRetroTone(75 + Math.random() * 15, 0.06, "sawtooth", 0.045);
}
function sfxJump() {
    playRetroTone(260, 0.14, "square", 0.05, 520);
}
function sfxHide(entering) {
    playRetroTone(entering ? 380 : 240, 0.12, "triangle", 0.06, entering ? 180 : 420);
}
function sfxCollect(kind) {
    if (kind === "heart") {
        playRetroTone(523.25, 0.09, "square", 0.06, 659.25);
        setTimeout(() => playRetroTone(783.99, 0.12, "square", 0.06), 70);
    } else if (kind === "lily") {
        playRetroTone(587.33, 0.09, "triangle", 0.07, 880);
        setTimeout(() => playRetroTone(1046.5, 0.14, "triangle", 0.06), 75);
    } else {
        playRetroTone(440, 0.08, "square", 0.06, 554.37);
        setTimeout(() => playRetroTone(659.25, 0.12, "square", 0.06), 70);
    }
}
function sfxDoorTransition() {
    playRetroTone(300, 0.18, "sawtooth", 0.06, 600);
}
function sfxJumpscare() {
    playRetroTone(110, 0.45, "sawtooth", 0.14, 55);
    setTimeout(() => playRetroTone(145, 0.4, "square", 0.12, 48), 60);
}
function sfxVictoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((n, idx) => {
        setTimeout(() => playRetroTone(n, 0.18, "square", 0.07), idx * 140);
    });
}

// Música ambiental adaptativa (cambia según exploración, escondite o persecución)
function startAdaptiveBgm() {
    if (bgmIntervalId) clearInterval(bgmIntervalId);
    bgmIntervalId = setInterval(() => {
        if (!fnafRunning || fnafPaused || !soundEnabled) return;
        bgmStep = (bgmStep + 1) % 8;
        const anyChasing = game2D.enemies.some(e => e.aiState === "CHASE" || e.aiState === "DETECT");
        if (anyChasing) {
            // Música tensa de persecución
            const chaseNotes = [146.83, 155.56, 146.83, 130.81, 164.81, 155.56, 146.83, 123.47];
            playRetroTone(chaseNotes[bgmStep], 0.11, "sawtooth", 0.035);
        } else if (game2D.player.hiding) {
            // Latido suave de suspenso en escondite
            if (bgmStep % 2 === 0) playRetroTone(98, 0.09, "triangle", 0.025);
        } else {
            // Melodía Atari misteriosa según el nivel
            const exploreScales = [
                [220, 261.63, 293.66, 329.63, 293.66, 261.63, 246.94, 196],
                [196, 233.08, 261.63, 293.66, 261.63, 233.08, 220, 174.61],
                [246.94, 293.66, 329.63, 369.99, 329.63, 293.66, 277.18, 220],
                [164.81, 196, 220, 233.08, 220, 196, 185, 146.83],
                [130.81, 155.56, 174.61, 185, 174.61, 155.56, 146.83, 110]
            ];
            const scale = exploreScales[game2D.currentLevelIndex] || exploreScales[0];
            if (bgmStep % 2 === 0) {
                playRetroTone(scale[bgmStep], 0.12, "triangle", 0.022);
            }
        }
    }, 240);
}

// ==========================================
// 2.4 ESTADO GLOBAL DEL JUEGO Y PERSISTENCIA ENTRE NIVELES
// ==========================================
const persistentLevelStates = {};

const game2D = {
    worldWidth: WORLD_W,
    worldHeight: WORLD_H,
    viewWidth: VIEW_W,
    viewHeight: VIEW_H,
    camera: { x: 0, y: 0 },
    currentLevelIndex: 0,
    maxReachedLevelIndex: 0,
    frameTick: 0,
    floatingAlert: { text: "", timer: 0, color: "#fde047" },
    player: {
        x: 95,
        y: 410,
        vx: 0,
        vy: 0,
        z: 0,
        vz: 0,
        accel: 0.58,
        friction: 0.82,
        walkSpeed: 2.75,
        sprintSpeed: 4.05,
        radius: 13,
        hiding: false,
        hideAnimScale: 1,
        currentHideSpot: null,
        nearestHideSpot: null,
        facingX: 1,
        facingY: 0,
        stepTimer: 0
    },
    obstacles: [],
    hideSpots: [],
    props: [],
    items: [],
    enemies: [],
    prevDoor: null,
    nextDoor: null,
    secretZoneRect: null,
    mysteryBox: { active: false, unlocked: false, x: 600, y: 105, modalOpen: false },
    companion: { active: false, x: 1060, y: 410 },
    particles: [],
    doorCooldown: 0
};

function resetAllPersistentProgress() {
    Object.keys(persistentLevelStates).forEach(k => delete persistentLevelStates[k]);
    LEVEL_BLUEPRINTS.forEach((bp, idx) => {
        persistentLevelStates[idx] = {
            collectedItemIds: new Set(),
            enemiesVanishedBecauseReturned: false,
            mysteryBoxUnlocked: false,
            chapterNarrated: idx === 0,
            savedProps: bp.props.map(pr => ({ ...pr, vx: 0, vy: 0 }))
        };
    });
    game2D.maxReachedLevelIndex = 0;
}

function openStoryChapterPage(levelIdx, state) {
    const chapters = unlockedGameStrings.storyChapters || [];
    const ch = chapters[levelIdx];
    if (!ch || !storyChapterModal) return;
    if (state) state.chapterNarrated = true;
    storyChapterOpen = true;
    fnafPaused = true;
    inputKeys.up = inputKeys.down = inputKeys.left = inputKeys.right = inputKeys.sprint = false;
    if (storyChapterBadge) storyChapterBadge.textContent = ch.badge || `📖 CAPÍTULO ${levelIdx + 1}`;
    if (storyChapterIllust) storyChapterIllust.textContent = ch.icon || "✨";
    if (storyChapterTitle) storyChapterTitle.textContent = ch.title || "";
    if (storyChapterText) storyChapterText.textContent = ch.story || "";
    storyChapterModal.classList.remove("hidden");
    if (typeof playChime === "function") playChime(["E4", "G#4", "B4", "E5"]);
}

function closeStoryChapterModal() {
    if (!storyChapterModal) return;
    storyChapterOpen = false;
    fnafPaused = false;
    storyChapterModal.classList.add("hidden");
    if (typeof playChime === "function") playChime(["B4", "E5"]);
}

function hideVictoryVideoSurprise() {
    if (victorySurpriseVideo) {
        try {
            victorySurpriseVideo.pause();
            victorySurpriseVideo.currentTime = 0;
        } catch (e) { }
    }
    if (surpriseVideoModal) surpriseVideoModal.classList.add("hidden");
    if (btnOpenVideoSurprise) btnOpenVideoSurprise.classList.add("hidden");
}

function countGlobalCollectibles() {
    let totalHearts = 0, gotHearts = 0;
    let totalFlowers = 0, gotFlowers = 0;
    let totalFood = 0, gotFood = 0;

    LEVEL_BLUEPRINTS.forEach((bp, idx) => {
        const st = persistentLevelStates[idx];
        bp.items.forEach(it => {
            const isTaken = st && st.collectedItemIds.has(it.id);
            if (it.kind === "heart") { totalHearts++; if (isTaken) gotHearts++; }
            else if (it.kind === "lily") { totalFlowers++; if (isTaken) gotFlowers++; }
            else if (it.kind === "food") { totalFood++; if (isTaken) gotFood++; }
        });
    });

    return { totalHearts, gotHearts, totalFlowers, gotFlowers, totalFood, gotFood };
}

function showFloatingAlert(text, color = "#fde047", duration = 110) {
    game2D.floatingAlert = { text, timer: duration, color };
}

function spawnParticles(x, y, color, count = 16) {
    for (let i = 0; i < count; i++) {
        game2D.particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 5.2,
            vy: (Math.random() - 0.5) * 5.2,
            color,
            life: 22 + Math.floor(Math.random() * 12)
        });
    }
}

// Carga un escenario manteniendo su progreso y haciendo desaparecer los animatrónicos si regresa a un nivel anterior
function loadScenario(levelIdx, entrySide = "fromPrev") {
    if (!persistentLevelStates[0]) {
        resetAllPersistentProgress();
    }

    const previousIndex = game2D.currentLevelIndex;
    const isReturningToPreviousScenario = levelIdx < previousIndex || levelIdx < game2D.maxReachedLevelIndex;

    if (levelIdx > game2D.maxReachedLevelIndex) {
        game2D.maxReachedLevelIndex = levelIdx;
    }

    const bp = LEVEL_BLUEPRINTS[levelIdx];
    const state = persistentLevelStates[levelIdx];

    // REGLA OBLIGATORIA: "Los animatrónicos del escenario anterior deben desaparecer cuando la protagonista regrese a él"
    if (isReturningToPreviousScenario) {
        state.enemiesVanishedBecauseReturned = true;
    }

    game2D.currentLevelIndex = levelIdx;
    game2D.doorCooldown = 45;

    // Posición de entrada según la puerta utilizada
    const spawnPt = entrySide === "fromNext" ? bp.spawnFromNext : bp.spawnFromPrev;
    game2D.player.x = spawnPt.x;
    game2D.player.y = spawnPt.y;
    game2D.player.vx = 0;
    game2D.player.vy = 0;
    game2D.player.z = 0;
    game2D.player.vz = 0;
    game2D.player.hiding = false;
    game2D.player.hideAnimScale = 1;
    game2D.player.currentHideSpot = null;
    game2D.player.nearestHideSpot = null;

    game2D.obstacles = bp.obstacles.map(o => ({ ...o }));
    game2D.hideSpots = bp.hideSpots.map(h => ({ ...h, radius: 26 }));
    game2D.props = state.savedProps.map(pr => ({ ...pr }));
    game2D.prevDoor = bp.prevDoor ? { ...bp.prevDoor } : null;
    game2D.nextDoor = bp.nextDoor ? { ...bp.nextDoor } : null;
    game2D.secretZoneRect = bp.secretZoneRect ? { ...bp.secretZoneRect } : null;

    // Conservar coleccionables ya recogidos
    game2D.items = bp.items.map(it => ({
        ...it,
        taken: state.collectedItemIds.has(it.id)
    }));

    // Caja misteriosa en el Nivel 4
    game2D.mysteryBox = {
        active: Boolean(bp.hasMysteryBox),
        unlocked: Boolean(state.mysteryBoxUnlocked),
        x: bp.mysteryBoxPos ? bp.mysteryBoxPos.x : 600,
        y: bp.mysteryBoxPos ? bp.mysteryBoxPos.y : 105,
        modalOpen: false
    };

    // Compañero en el Nivel 5
    game2D.companion = {
        active: Boolean(bp.hasCompanion),
        x: bp.companionPos ? bp.companionPos.x : 1060,
        y: bp.companionPos ? bp.companionPos.y : 410
    };

    // Si regresó a un escenario anterior, los animatrónicos desaparecen y no reaparecen
    if (state.enemiesVanishedBecauseReturned) {
        game2D.enemies = [];
    } else {
        game2D.enemies = bp.enemies.map((e, idx) => {
            const firstWp = e.patrolPoints[0] || { x: e.x, y: e.y };
            return {
                ...e,
                vx: 0,
                vy: 0,
                radius: 15,
                aiState: "PATROL", // PATROL | DETECT | CHASE | INVESTIGATE | SEARCH | LOST_TRACK | RETURN
                patrolIndex: 0,
                targetX: firstWp.x,
                targetY: firstWp.y,
                lastKnownX: firstWp.x,
                lastKnownY: firstWp.y,
                stateTimer: 0,
                seekTimer: (e.seekInterval || 200) + idx * 45,
                inspectedSpotsCount: 0,
                searchOriginX: firstWp.x,
                searchOriginY: firstWp.y,
                witnessedPlayerHide: false,
                stuckTicks: 0,
                lastPosX: e.x,
                lastPosY: e.y,
                stepSoundTick: 0
            };
        });
    }

    // Centrar cámara inmediatamente en la protagonista
    updateCamera2D(true);

    if (atariStageTitle) {
        atariStageTitle.textContent = `NIVEL ${levelIdx + 1} / 5`;
    }

    const chapterInfo = (unlockedGameStrings.storyChapters || [])[levelIdx];
    storyBannerText = chapterInfo && chapterInfo.canvasBanner ? chapterInfo.canvasBanner : `★ CAPÍTULO ${levelIdx + 1} ★`;
    storyBannerTimer = 320;
    game2D.floatingAlert.timer = 0;

    if (entrySide === "fromPrev" && fnafRunning && !state.chapterNarrated && chapterInfo) {
        openStoryChapterPage(levelIdx, state);
    }

    updateFnafHud();
}

function updateCamera2D(instant = false) {
    const targetCamX = Math.max(0, Math.min(game2D.worldWidth - game2D.viewWidth, game2D.player.x - game2D.viewWidth / 2));
    const targetCamY = Math.max(0, Math.min(game2D.worldHeight - game2D.viewHeight, game2D.player.y - game2D.viewHeight / 2));
    if (instant) {
        game2D.camera.x = targetCamX;
        game2D.camera.y = targetCamY;
    } else {
        game2D.camera.x += (targetCamX - game2D.camera.x) * 0.14;
        game2D.camera.y += (targetCamY - game2D.camera.y) * 0.14;
    }
}

function updateFnafHud() {
    if (atariStageTitle) {
        atariStageTitle.textContent = `NIVEL ${game2D.currentLevelIndex + 1} / 5`;
    }

    const hideHintEl = document.getElementById("hideHintStatus");
    if (hideHintEl) {
        if (game2D.player.hiding) {
            hideHintEl.textContent = "Oculta • Presiona E o ESPACIO para salir";
        } else if (game2D.player.nearestHideSpot) {
            hideHintEl.textContent = "Presiona E o ESPACIO para esconderte";
        } else {
            hideHintEl.textContent = "WASD/Flechas • E/Espacio: Esconderse • Z: Saltar • Shift: Correr";
        }
    }
}

// ==========================================
// 2.5 SISTEMA DE ESCONDITES ESPECÍFICOS Y SALTO CON GRAVEDAD
// ==========================================
function triggerJump() {
    if (!fnafRunning || fnafPaused || game2D.mysteryBox.modalOpen) return;
    const p = game2D.player;
    if (p.hiding) return;
    if (p.z <= 0.1) {
        p.vz = 5.4;
        sfxJump();
        spawnParticles(p.x, p.y, "#fde047", 6);
    }
}

function toggleHideInSpot() {
    if (!fnafRunning || fnafPaused || game2D.mysteryBox.modalOpen) return;
    const p = game2D.player;

    // Salir del escondite
    if (p.hiding) {
        p.hiding = false;
        p.hideAnimScale = 0.4;
        p.y = Math.min(game2D.worldHeight - 36, p.y + 18);
        resolveObstacleCollision(p, p.radius);
        p.currentHideSpot = null;
        sfxHide(false);
        showFloatingAlert("SALISTE", "#4ade80", 60);
        updateFnafHud();
        return;
    }

    // Buscar únicamente escondites específicos cercanos
    let closestSpot = null;
    let minDist = Infinity;
    game2D.hideSpots.forEach(spot => {
        const d = Math.hypot(p.x - spot.x, p.y - spot.y);
        if (d < minDist) {
            minDist = d;
            closestSpot = spot;
        }
    });

    if (closestSpot && minDist <= 54) {
        p.hiding = true;
        p.hideAnimScale = 1;
        p.currentHideSpot = closestSpot;
        p.x = closestSpot.x;
        p.y = closestSpot.y;
        p.vx = 0;
        p.vy = 0;
        p.z = 0;
        p.vz = 0;
        sfxHide(true);
        spawnParticles(closestSpot.x, closestSpot.y, "#c084fc", 14);
        showFloatingAlert("🕳️ OCULTA", "#c084fc", 70);

        // Evaluar la IA de los enemigos cuando la niña se esconde:
        // Los enemigos NO saben automáticamente dónde está escondida, sino que van a su última posición conocida
        game2D.enemies.forEach(en => {
            const distEnemy = Math.hypot(en.x - closestSpot.x, en.y - closestSpot.y);
            const hasLOS = hasLineOfSight(en.x, en.y, closestSpot.x, closestSpot.y);
            if (en.aiState === "CHASE" || en.aiState === "DETECT") {
                // El enemigo recuerda el último lugar donde la vio e irá a investigar allí
                en.lastKnownX = closestSpot.x + (Math.random() - 0.5) * 45;
                en.lastKnownY = closestSpot.y + (Math.random() - 0.5) * 45;
                en.aiState = "INVESTIGATE";
                en.stateTimer = 140;
                // Solo si se metió literalmente en su cara (< 45px con visión directa) sospecha fuerte
                en.witnessedPlayerHide = (distEnemy < 45 && hasLOS);
            }
        });

        updateFnafHud();
    } else {
        playRetroTone(150, 0.12, "sawtooth", 0.05);
        showFloatingAlert("⚠️ ACÉRCATE A UN ESCONDITE", "#f87171", 75);
    }
}

// ==========================================
// 2.6 COLISIONES Y LÍNEA DE VISIÓN
// ==========================================
function resolveObstacleCollision(entity, radius) {
    game2D.obstacles.forEach(obs => {
        const closestX = Math.max(obs.x, Math.min(entity.x, obs.x + obs.w));
        const closestY = Math.max(obs.y, Math.min(entity.y, obs.y + obs.h));
        const dx = entity.x - closestX;
        const dy = entity.y - closestY;
        const distSq = dx * dx + dy * dy;
        if (distSq < radius * radius) {
            const dist = Math.sqrt(distSq) || 1;
            const overlap = radius - dist;
            const nx = dx / dist;
            const ny = dy / dist;
            entity.x += nx * overlap;
            entity.y += ny * overlap;
            if (entity.vx !== undefined && entity.vy !== undefined) {
                const dot = entity.vx * nx + entity.vy * ny;
                if (dot < 0) {
                    entity.vx -= 1.2 * dot * nx;
                    entity.vy -= 1.2 * dot * ny;
                }
            }
        }
    });
}

function hasLineOfSight(x1, y1, x2, y2) {
    const steps = 14;
    for (let i = 1; i < steps; i++) {
        const tx = x1 + ((x2 - x1) * i) / steps;
        const ty = y1 + ((y2 - y1) * i) / steps;
        for (const obs of game2D.obstacles) {
            if (tx >= obs.x && tx <= obs.x + obs.w && ty >= obs.y && ty <= obs.y + obs.h) {
                return false;
            }
        }
    }
    return true;
}

function isInsideVisionCone(en, targetX, targetY) {
    const dist = Math.hypot(targetX - en.x, targetY - en.y);
    if (dist > en.sightRange) return false;

    const lookAngle = Math.atan2(en.vy || 0.01, en.vx || 0.01);
    const angleToTarget = Math.atan2(targetY - en.y, targetX - en.x);
    let diff = angleToTarget - lookAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    // Detecta dentro de su cono de visión, por proximidad cercana o si la niña hace ruido dentro de su rango auditivo
    const inCone = Math.abs(diff) <= (en.sightAngle || 0.65);
    const closeSense = dist < 78;
    const heardRunningOrJumping = dist < (en.hearingRange || 140) && (inputKeys.sprint || game2D.player.z > 1);

    if (!inCone && !closeSense && !heardRunningOrJumping) return false;

    return hasLineOfSight(en.x, en.y, targetX, targetY);
}

// Notificar a los animatrónicos cuando la niña hace ruido o recoge un objeto (según la dificultad del nivel)
function notifyEnemiesOfPlayerActivity(actX, actY, radiusBonus = 0) {
    if (game2D.player.hiding) return;
    game2D.enemies.forEach(en => {
        const dist = Math.hypot(actX - en.x, actY - en.y);
        const hearLimit = (en.hearingRange || 150) + radiusBonus;
        if (dist <= hearLimit && en.aiState !== "CHASE" && en.aiState !== "DETECT") {
            const spread = (en.seekAccuracy || 140) * 0.45;
            en.lastKnownX = Math.max(60, Math.min(WORLD_W - 60, actX + (Math.random() - 0.5) * spread));
            en.lastKnownY = Math.max(60, Math.min(WORLD_H - 60, actY + (Math.random() - 0.5) * spread));
            en.aiState = "INVESTIGATE";
            en.stateTimer = 150 + game2D.currentLevelIndex * 25;
        }
    });
}

// Selección de dirección con evasión de obstáculos en 8 ángulos (evita que los animatrónicos se atasquen en mesas o muros)
function computeSmartSteering(en, desiredSpeed) {
    const baseAngle = Math.atan2(en.targetY - en.y, en.targetX - en.x);
    const candidateOffsets = [0, 0.42, -0.42, 0.85, -0.85, 1.3, -1.3, Math.PI];
    let chosenAngle = baseAngle;

    for (const offset of candidateOffsets) {
        const testAngle = baseAngle + offset;
        const probeDist = en.radius + 22;
        const testX = en.x + Math.cos(testAngle) * probeDist;
        const testY = en.y + Math.sin(testAngle) * probeDist;
        let blocked = false;

        for (const obs of game2D.obstacles) {
            if (
                testX + en.radius * 0.75 > obs.x &&
                testX - en.radius * 0.75 < obs.x + obs.w &&
                testY + en.radius * 0.75 > obs.y &&
                testY - en.radius * 0.75 < obs.y + obs.h
            ) {
                blocked = true;
                break;
            }
        }
        if (!blocked) {
            chosenAngle = testAngle;
            break;
        }
    }

    return {
        vx: Math.cos(chosenAngle) * desiredSpeed,
        vy: Math.sin(chosenAngle) * desiredSpeed
    };
}

// ==========================================
// 2.7 INTELIGENCIA ARTIFICIAL DE 7 ESTADOS DE LOS ANIMATRÓNICOS
// ==========================================
function updateAnimatronicsAI() {
    const p = game2D.player;
    const lvl = game2D.currentLevelIndex; // 0 (Nivel 1) a 4 (Nivel 5)

    game2D.enemies.forEach(en => {
        const canSeeExplorer = !p.hiding && isInsideVisionCone(en, p.x, p.y);

        // Transición a DETECT / CHASE si ve a la niña exploradora
        if (canSeeExplorer) {
            if (en.aiState !== "CHASE" && en.aiState !== "DETECT") {
                en.aiState = "DETECT";
                // Tiempo de reacción más rápido en niveles altos
                en.stateTimer = Math.max(4, 14 - lvl * 2);
                playRetroTone(320 + lvl * 35, 0.09, "sawtooth", 0.05, 480 + lvl * 40);
            }
            en.lastKnownX = p.x;
            en.lastKnownY = p.y;
            en.targetX = p.x;
            en.targetY = p.y;

            // En niveles altos (Nivel 3, 4 y 5), alerta a otros animatrónicos cercanos
            if (lvl >= 2) {
                game2D.enemies.forEach(ally => {
                    if (ally !== en && ally.aiState === "PATROL" && Math.hypot(ally.x - en.x, ally.y - en.y) < 380) {
                        ally.lastKnownX = p.x + (Math.random() - 0.5) * 80;
                        ally.lastKnownY = p.y + (Math.random() - 0.5) * 80;
                        ally.aiState = "INVESTIGATE";
                        ally.stateTimer = 140;
                    }
                });
            }
        }

        // Búsqueda Activa por IA: Si la niña NO está escondida, el animatrónico rastrea periódicamente
        // el sector del mapa por donde ella se mueve (la frecuencia y precisión aumentan en cada nivel)
        if (!p.hiding && (en.aiState === "PATROL" || en.aiState === "RETURN")) {
            en.seekTimer = (en.seekTimer || 180) - 1;
            if (en.seekTimer <= 0) {
                en.seekTimer = en.seekInterval || (260 - lvl * 38);
                const spread = en.seekAccuracy || Math.max(55, 230 - lvl * 40);
                en.lastKnownX = Math.max(65, Math.min(WORLD_W - 65, p.x + (Math.random() - 0.5) * spread));
                en.lastKnownY = Math.max(65, Math.min(WORLD_H - 65, p.y + (Math.random() - 0.5) * spread));
                en.aiState = "INVESTIGATE";
                en.stateTimer = 145 + lvl * 25;
            }
        }

        // Máquina de 7 Estados de Comportamiento
        switch (en.aiState) {
            case "PATROL": {
                const wp = en.patrolPoints[en.patrolIndex] || { x: en.x, y: en.y };
                en.targetX = wp.x;
                en.targetY = wp.y;
                if (Math.hypot(en.targetX - en.x, en.targetY - en.y) < 30) {
                    en.patrolIndex = (en.patrolIndex + 1) % en.patrolPoints.length;
                }
                break;
            }

            case "DETECT": {
                en.targetX = en.lastKnownX;
                en.targetY = en.lastKnownY;
                en.stateTimer--;
                if (en.stateTimer <= 0) {
                    en.aiState = "CHASE";
                }
                break;
            }

            case "CHASE": {
                if (canSeeExplorer) {
                    en.lastKnownX = p.x;
                    en.lastKnownY = p.y;
                    en.targetX = p.x;
                    en.targetY = p.y;
                } else {
                    // Si la pierde de vista, pasa al estado 4: INVESTIGAR última posición conocida
                    en.aiState = "INVESTIGATE";
                    en.targetX = en.lastKnownX;
                    en.targetY = en.lastKnownY;
                    en.stateTimer = 150 + lvl * 25;
                }
                break;
            }

            case "INVESTIGATE": {
                // Acude al último lugar donde vio o intuyó a la protagonista
                en.targetX = en.lastKnownX;
                en.targetY = en.lastKnownY;
                en.stateTimer--;
                if (Math.hypot(en.targetX - en.x, en.targetY - en.y) < 28 || en.stateTimer <= 0) {
                    // Pasa al estado 5: BUSCAR en zonas y posibles escondites cercanos
                    en.aiState = "SEARCH";
                    en.searchOriginX = en.x;
                    en.searchOriginY = en.y;
                    en.inspectedSpotsCount = 0;
                    en.stateTimer = 140 + lvl * 25;

                    // Busca escondites cercanos al punto sospechoso (sin saber automáticamente si está ahí)
                    const nearbyHideSpots = game2D.hideSpots
                        .filter(s => Math.hypot(s.x - en.x, s.y - en.y) < 230 && s !== p.currentHideSpot)
                        .sort((a, b) => Math.hypot(a.x - en.x, a.y - en.y) - Math.hypot(b.x - en.x, b.y - en.y));

                    if (nearbyHideSpots.length > 0) {
                        en.targetX = nearbyHideSpots[0].x;
                        en.targetY = nearbyHideSpots[0].y;
                    } else {
                        en.targetX = Math.max(60, Math.min(WORLD_W - 60, en.searchOriginX + (Math.random() - 0.5) * 210));
                        en.targetY = Math.max(60, Math.min(WORLD_H - 60, en.searchOriginY + (Math.random() - 0.5) * 210));
                    }
                }
                break;
            }

            case "SEARCH": {
                en.stateTimer--;
                if (Math.hypot(en.targetX - en.x, en.targetY - en.y) < 28) {
                    en.inspectedSpotsCount = (en.inspectedSpotsCount || 0) + 1;
                    // Inspecciona otro escondite o rincón cercano
                    const otherSpots = game2D.hideSpots.filter(s => Math.hypot(s.x - en.searchOriginX, s.y - en.searchOriginY) < 260 && s !== p.currentHideSpot);
                    if (otherSpots.length > 0 && en.inspectedSpotsCount <= 2) {
                        const pick = otherSpots[Math.floor(Math.random() * otherSpots.length)];
                        en.targetX = pick.x;
                        en.targetY = pick.y;
                    } else {
                        en.targetX = Math.max(60, Math.min(WORLD_W - 60, en.searchOriginX + (Math.random() - 0.5) * 230));
                        en.targetY = Math.max(60, Math.min(WORLD_H - 60, en.searchOriginY + (Math.random() - 0.5) * 230));
                    }
                }
                if (en.stateTimer <= 0) {
                    // Estado 6: PERDER EL RASTRO
                    en.aiState = "LOST_TRACK";
                    en.stateTimer = 45;
                }
                break;
            }

            case "LOST_TRACK": {
                en.stateTimer--;
                if (en.stateTimer <= 0) {
                    // Estado 7: REGRESAR a su ruta de patrullaje alejándose para dejar salir a la niña si se escondió bien
                    en.aiState = "RETURN";
                    let bestIdx = 0;
                    let bestDist = Infinity;
                    en.patrolPoints.forEach((pt, idx) => {
                        const d = Math.hypot(pt.x - p.x, pt.y - p.y);
                        if (d > 240 && d < bestDist) {
                            bestDist = d;
                            bestIdx = idx;
                        }
                    });
                    en.patrolIndex = bestIdx;
                    en.targetX = en.patrolPoints[bestIdx].x;
                    en.targetY = en.patrolPoints[bestIdx].y;
                }
                break;
            }

            case "RETURN": {
                const wp = en.patrolPoints[en.patrolIndex] || { x: en.x, y: en.y };
                en.targetX = wp.x;
                en.targetY = wp.y;
                if (Math.hypot(en.targetX - en.x, en.targetY - en.y) < 32) {
                    en.aiState = "PATROL";
                }
                break;
            }
        }

        // Velocidad progresiva según el estado de la IA y la dificultad de cada escenario (Nivel 1 lento -> Nivel 5 muy rápido)
        let speedMult = 0.88;
        if (en.aiState === "CHASE") speedMult = en.chaseMultiplier || 1.2;
        else if (en.aiState === "DETECT") speedMult = 0.5;
        else if (en.aiState === "INVESTIGATE") speedMult = 1.04;
        else if (en.aiState === "SEARCH") speedMult = 0.96;
        else if (en.aiState === "LOST_TRACK") speedMult = 0.35;
        else if (en.aiState === "RETURN") speedMult = 0.92;

        const activeSpeed = en.baseSpeed * speedMult;
        const smartVel = computeSmartSteering(en, activeSpeed);

        en.vx = en.vx * 0.72 + smartVel.vx * 0.28;
        en.vy = en.vy * 0.72 + smartVel.vy * 0.28;

        en.x += en.vx;
        en.y += en.vy;

        // Desatasco automático si choca con una esquina por varios frames
        if (Math.hypot(en.x - (en.lastPosX || en.x), en.y - (en.lastPosY || en.y)) < 0.25 && en.aiState !== "LOST_TRACK") {
            en.stuckTicks = (en.stuckTicks || 0) + 1;
            if (en.stuckTicks > 24) {
                en.x += (Math.random() - 0.5) * 16;
                en.y += (Math.random() - 0.5) * 16;
                en.stuckTicks = 0;
            }
        } else {
            en.stuckTicks = 0;
        }
        en.lastPosX = en.x;
        en.lastPosY = en.y;

        en.x = Math.max(36, Math.min(game2D.worldWidth - 36, en.x));
        en.y = Math.max(48, Math.min(game2D.worldHeight - 36, en.y));

        resolveObstacleCollision(en, en.radius);

        // Sonido de pasos de animatrónico cuando está cerca de la protagonista
        const distToExplorer = Math.hypot(p.x - en.x, p.y - en.y);
        if (distToExplorer < 260) {
            en.stepSoundTick = (en.stepSoundTick || 0) + 1;
            if (en.stepSoundTick % 28 === 0) {
                sfxStepAnimatronic();
            }
        }

        // Captura si alcanza a la Niña Exploradora fuera de un escondite válido
        if (!p.hiding && distToExplorer < 24 && p.z < 10) {
            fnafRunning = false;
            sfxJumpscare();
            hideVictoryVideoSurprise();
            if (fnafOverlayBadge) fnafOverlayBadge.textContent = "⚠️ SOMBRA EN EL CUENTO";
            fnafOverlayIcon.textContent = "🐰⚡📺";
            // Mensaje obligatorio de derrota: "¡TE ENCONTRÓ SPRING BONNIE!"
            fnafOverlayTitle.textContent = "¡TE ENCONTRÓ SPRING BONNIE!";
            fnafOverlayText.textContent = "Escóndete a tiempo para seguir buscando.";
            startFnafBtn.textContent = "🔄 REINTENTAR CAPÍTULO";
            fnafOverlay.classList.remove("hidden");
        }
    });
}

// ==========================================
// 2.8 ACTUALIZACIÓN PRINCIPAL DE FÍSICAS, PUERTAS Y VICTORIA
// ==========================================
function updatePitGame() {
    if (!fnafRunning || fnafPaused || storyChapterOpen || game2D.mysteryBox.modalOpen) return;

    game2D.frameTick++;
    if (storyBannerTimer > 0) storyBannerTimer--;
    if (game2D.floatingAlert.timer > 0) game2D.floatingAlert.timer--;
    if (game2D.doorCooldown > 0) game2D.doorCooldown--;

    const p = game2D.player;

    // 1. Físicas de movimiento, carrera y salto con gravedad
    if (!p.hiding) {
        if (p.hideAnimScale < 1) {
            p.hideAnimScale = Math.min(1, p.hideAnimScale + 0.12);
        }

        const maxSpd = inputKeys.sprint ? p.sprintSpeed : p.walkSpeed;
        if (inputKeys.left) { p.vx -= p.accel; p.facingX = -1; }
        if (inputKeys.right) { p.vx += p.accel; p.facingX = 1; }
        if (inputKeys.up) { p.vy -= p.accel; p.facingY = -1; }
        if (inputKeys.down) { p.vy += p.accel; p.facingY = 1; }

        p.vx *= p.friction;
        p.vy *= p.friction;

        const currentSpeed = Math.hypot(p.vx, p.vy);
        if (currentSpeed > maxSpd) {
            p.vx = (p.vx / currentSpeed) * maxSpd;
            p.vy = (p.vy / currentSpeed) * maxSpd;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Sonido de pasos de la niña exploradora
        if (currentSpeed > 0.6 && p.z <= 0.1) {
            p.stepTimer++;
            if (p.stepTimer % (inputKeys.sprint ? 12 : 18) === 0) {
                sfxStepPlayer();
            }
        }

        // Físicas de Salto y Gravedad vertical
        if (p.z > 0 || p.vz > 0) {
            p.z += p.vz;
            p.vz -= 0.42; // Gravedad
            if (p.z <= 0) {
                p.z = 0;
                p.vz = 0;
            }
        }

        p.x = Math.max(32, Math.min(game2D.worldWidth - 32, p.x));
        p.y = Math.max(44, Math.min(game2D.worldHeight - 32, p.y));

        resolveObstacleCollision(p, p.radius);
    } else if (p.currentHideSpot) {
        p.hideAnimScale = Math.max(0.25, p.hideAnimScale - 0.12);
        p.x += (p.currentHideSpot.x - p.x) * 0.25;
        p.y += (p.currentHideSpot.y - p.y) * 0.25;
    }

    // Detectar escondite específico más cercano
    let nearSpot = null;
    if (!p.hiding) {
        for (const spot of game2D.hideSpots) {
            if (Math.hypot(p.x - spot.x, p.y - spot.y) <= 54) {
                nearSpot = spot;
                break;
            }
        }
    }
    if (p.nearestHideSpot !== nearSpot) {
        p.nearestHideSpot = nearSpot;
        updateFnafHud();
    }

    // 2. Físicas de objetos interactivos empujables (globos, cajas de pizza, sillas)
    game2D.props.forEach(pr => {
        if (!p.hiding) {
            const dx = pr.x - p.x;
            const dy = pr.y - p.y;
            const dist = Math.hypot(dx, dy);
            const minDist = p.radius + pr.r;
            if (dist < minDist && dist > 0.01) {
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = minDist - dist;
                pr.x += nx * overlap * 0.75;
                pr.y += ny * overlap * 0.75;
                p.x -= nx * overlap * 0.25;
                p.y -= ny * overlap * 0.25;
                pr.vx += nx * 1.7 + p.vx * 0.4;
                pr.vy += ny * 1.7 + p.vy * 0.4;
            }
        }

        pr.x += pr.vx;
        pr.y += pr.vy;
        pr.vx *= 0.88;
        pr.vy *= 0.88;
        pr.x = Math.max(36, Math.min(game2D.worldWidth - 36, pr.x));
        pr.y = Math.max(48, Math.min(game2D.worldHeight - 36, pr.y));
        resolveObstacleCollision(pr, pr.r);
    });
    // Guardar posición de objetos físicos en el estado del nivel
    if (persistentLevelStates[game2D.currentLevelIndex]) {
        persistentLevelStates[game2D.currentLevelIndex].savedProps = game2D.props.map(pr => ({ ...pr }));
    }

    // 3. Recolección persistente de Corazones, Flores y Comida Favorita
    const levelState = persistentLevelStates[game2D.currentLevelIndex];
    game2D.items.forEach(item => {
        if (!item.taken && !p.hiding && Math.hypot(p.x - item.x, p.y - item.y) < 26) {
            item.taken = true;
            if (levelState) levelState.collectedItemIds.add(item.id);
            const pColor = item.kind === "heart" ? "#ef4444" : (item.kind === "lily" ? "#f472b6" : "#38bdf8");
            spawnParticles(item.x, item.y, pColor, 18);
            sfxCollect(item.kind);

            // Al recolectar un objeto, la IA en niveles superiores puede escuchar el sonido e ir a investigar
            notifyEnemiesOfPlayerActivity(item.x, item.y, 45);

            const remainingInLevel = game2D.items.filter(i => !i.taken).length;
            if (remainingInLevel === 0) {
                sfxDoorTransition();
                if (game2D.currentLevelIndex === 3 && !game2D.mysteryBox.unlocked) {
                    showFloatingAlert("🎁 ¡BUSCA LA CAJA ESPECIAL!", "#fde047", 105);
                } else if (game2D.currentLevelIndex === 4) {
                    showFloatingAlert(unlockedGameStrings.alertLevel5Ready, "#4ade80", 110);
                } else {
                    showFloatingAlert("🔓 ¡PUERTA ABIERTA!", "#4ade80", 105);
                }
            } else {
                const labelMap = { heart: "❤️ +1", lily: "❀ +1", food: "🍦 +1" };
                showFloatingAlert(labelMap[item.kind], pColor, 60);
            }
            updateFnafHud();
        }
    });

    // 4. Interacción con LA CAJA ESPECIAL en el Nivel 4 (Contraseña: Doom / DOOM / doom)
    if (game2D.mysteryBox.active && !game2D.mysteryBox.unlocked) {
        if (Math.hypot(p.x - game2D.mysteryBox.x, p.y - game2D.mysteryBox.y) < 38) {
            game2D.mysteryBox.modalOpen = true;
            inputKeys.up = inputKeys.down = inputKeys.left = inputKeys.right = false;
            gtaBoxInput.value = "";
            gtaBoxError.classList.add("hidden");
            gtaBoxFormContainer.classList.remove("hidden");
            gtaBoxRevealContainer.classList.add("hidden");
            gtaBoxRevealContainer.classList.remove("flex");
            gtaBoxModal.classList.remove("hidden");
            gtaBoxInput.focus();
            playRetroTone(440, 0.15, "square", 0.06, 660);
            return;
        }
    }

    // 5. Sistema de Puertas Bidireccionales (Avanzar y Retroceder entre niveles)
    if (game2D.doorCooldown <= 0 && !p.hiding) {
        // Puerta hacia el escenario anterior (Nivel N -> Nivel N-1)
        if (game2D.prevDoor && game2D.currentLevelIndex > 0) {
            if (Math.hypot(p.x - game2D.prevDoor.x, p.y - game2D.prevDoor.y) < 36) {
                sfxDoorTransition();
                loadScenario(game2D.currentLevelIndex - 1, "fromNext");
                return;
            }
        }

        // Puerta hacia el siguiente escenario (Nivel N -> Nivel N+1)
        // REGLA OBLIGATORIA: No se puede pasar a la otra puerta hasta completar todos los corazones, flores y comida del nivel
        if (game2D.nextDoor && game2D.currentLevelIndex < 4) {
            if (Math.hypot(p.x - game2D.nextDoor.x, p.y - game2D.nextDoor.y) < 38) {
                const missingItems = game2D.items.filter(i => !i.taken);

                if (missingItems.length > 0) {
                    playRetroTone(140, 0.16, "sawtooth", 0.06);
                    showFloatingAlert(
                        `🔒 FALTAN ${missingItems.length} OBJETOS EN ESTE NIVEL`,
                        "#f87171",
                        95
                    );
                    p.x -= 26;
                } else if (game2D.currentLevelIndex === 3 && !game2D.mysteryBox.unlocked) {
                    playRetroTone(140, 0.16, "sawtooth", 0.06);
                    showFloatingAlert("🔒 FALTA ABRIR LA CAJA ESPECIAL", "#f87171", 95);
                    p.x -= 26;
                } else {
                    sfxDoorTransition();
                    loadScenario(game2D.currentLevelIndex + 1, "fromPrev");
                    return;
                }
            }
        }
    }

    // 6. Encuentro Final en el Nivel 5 (requiere haber recolectado los corazones y flores del Nivel 5)
    if (game2D.companion.active && !p.hiding) {
        if (Math.hypot(p.x - game2D.companion.x, p.y - game2D.companion.y) < 42) {
            const missingFinalItems = game2D.items.filter(i => !i.taken);
            if (missingFinalItems.length > 0) {
                playRetroTone(160, 0.15, "sawtooth", 0.06);
                showFloatingAlert(
                    unlockedGameStrings.alertCollectLevel5.replace("{count}", String(missingFinalItems.length)),
                    "#fde047",
                    120
                );
                p.x -= 28;
            } else {
                triggerFinalVictory();
                return;
            }
        }
    }

    // 7. Actualizar IA de los Animatrónicos
    updateAnimatronicsAI();

    // 8. Actualizar Cámara 2D y Partículas
    updateCamera2D(false);

    game2D.particles.forEach(pt => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
    });
    game2D.particles = game2D.particles.filter(pt => pt.life > 0);
}

function triggerFinalVictory() {
    fnafRunning = false;
    victoryCelebrationActive = true;
    showVictoryBannerOnCanvas = true;
    victoryAnimTick = 0;

    // Acercar a la Niña Exploradora junto al personaje final para celebrar juntos
    game2D.player.x = game2D.companion.x - 36;
    game2D.player.y = game2D.companion.y;
    game2D.player.vx = 0;
    game2D.player.vy = 0;
    game2D.player.facingX = 1;
    spawnParticles(game2D.companion.x - 18, game2D.companion.y - 10, "#f472b6", 28);
    spawnParticles(game2D.companion.x - 18, game2D.companion.y - 10, "#fde047", 24);

    // Desintegrar a Spring Bonnie en partículas doradas y hacer que desaparezca
    game2D.enemies.forEach(en => {
        spawnParticles(en.x, en.y, "#fde047", 45);
        spawnParticles(en.x, en.y, "#f472b6", 35);
    });
    game2D.enemies = [];

    sfxVictoryFanfare();
    playChime(["E4", "G#4", "B4", "E5", "G#5", "B5"]);

    // Mostrar la escena de celebración durante 2.2 segundos y luego abrir la tarjeta final con el botón Mirar Sorpresa
    setTimeout(() => {
        showVictoryBannerOnCanvas = false;
        if (fnafOverlayBadge) fnafOverlayBadge.textContent = "✨ EPÍLOGO DEL CUENTO ✨";
        fnafOverlayIcon.textContent = "👧🎀👦💖✨";
        fnafOverlayTitle.textContent = unlockedGameStrings.victoryTitle;
        const c = countGlobalCollectibles();
        fnafOverlayText.textContent = unlockedGameStrings.victoryTextTemplate
            .replace("{hearts}", String(c.gotHearts))
            .replace("{flowers}", String(c.gotFlowers))
            .replace("{food}", String(c.gotFood))
            .replace("{herName}", pageData.herName);
        if (btnOpenVideoSurprise) btnOpenVideoSurprise.classList.remove("hidden");
        startFnafBtn.textContent = "📖 LEER EL CUENTO OTRA VEZ";
        fnafOverlay.classList.remove("hidden");
    }, 2200);
}

// ==========================================
// 2.9 RENDERIZADO 2D PIXEL ART CON CÁMARA Y DETALLES DE LOS 5 ESCENARIOS
// ==========================================
function drawPitGameFrame() {
    const vw = fnafCanvas.width || VIEW_W;
    const vh = fnafCanvas.height || VIEW_H;
    const bp = LEVEL_BLUEPRINTS[game2D.currentLevelIndex] || LEVEL_BLUEPRINTS[0];

    fnafCtx.fillStyle = bp.bgColor;
    fnafCtx.fillRect(0, 0, vw, vh);

    fnafCtx.save();
    fnafCtx.translate(-Math.floor(game2D.camera.x), -Math.floor(game2D.camera.y));

    // 1. Piso cuadriculado Atari en todo el mapa (1200x820)
    for (let gx = 20; gx < WORLD_W - 20; gx += 40) {
        for (let gy = 20; gy < WORLD_H - 20; gy += 40) {
            if (((gx + gy) / 40) % 2 === 0) {
                fnafCtx.fillStyle = bp.floorGridColor;
                fnafCtx.fillRect(gx, gy, 24, 24);
            }
        }
    }

    // 1.5 Luciérnagas mágicas del cuento y rastro luminoso hacia el destino
    storyFireflies.forEach(ff => {
        const fx = ff.x + Math.sin(game2D.frameTick * 0.02 * ff.speed + ff.phase) * 26;
        const fy = ff.y + Math.cos(game2D.frameTick * 0.025 * ff.speed + ff.phase) * 18;
        const alpha = 0.28 + Math.sin(game2D.frameTick * 0.07 + ff.phase) * 0.22;
        fnafCtx.fillStyle = ff.color;
        fnafCtx.save();
        fnafCtx.globalAlpha = Math.max(0.08, Math.min(0.8, alpha));
        fnafCtx.fillRect(fx, fy, 3, 3);
        fnafCtx.restore();
    });

    const trailTarget = game2D.companion.active ? game2D.companion : game2D.nextDoor;
    if (trailTarget) {
        const steps = 7;
        for (let s = 1; s < steps; s++) {
            const t = s / steps;
            const bx = game2D.player.x * (1 - t) + trailTarget.x * t;
            const by = game2D.player.y * (1 - t) + trailTarget.y * t + Math.sin(t * Math.PI * 2) * 18;
            const sparkPulse = 0.16 + Math.max(0, Math.sin(game2D.frameTick * 0.08 - s * 0.7)) * 0.35;
            fnafCtx.save();
            fnafCtx.globalAlpha = sparkPulse;
            fnafCtx.fillStyle = game2D.companion.active ? "#f472b6" : "#fde047";
            fnafCtx.fillRect(bx - 2, by - 2, 4, 4);
            fnafCtx.restore();
        }
    }

    // 2. Zona secreta visual (sin texto spoiler)
    if (game2D.secretZoneRect) {
        const sz = game2D.secretZoneRect;
        fnafCtx.fillStyle = "rgba(234, 179, 8, 0.05)";
        fnafCtx.fillRect(sz.x, sz.y, sz.w, sz.h);
        fnafCtx.strokeStyle = "rgba(253, 224, 71, 0.25)";
        fnafCtx.lineWidth = 2;
        fnafCtx.strokeRect(sz.x, sz.y, sz.w, sz.h);
    }

    // 3. Paredes exteriores con detalle retro
    fnafCtx.strokeStyle = bp.borderColor;
    fnafCtx.lineWidth = 10;
    fnafCtx.strokeRect(12, 12, WORLD_W - 24, WORLD_H - 24);
    fnafCtx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    fnafCtx.lineWidth = 2;
    fnafCtx.strokeRect(18, 18, WORLD_W - 36, WORLD_H - 36);

    // Luces decorativas animadas en el borde superior
    for (let lx = 36; lx < WORLD_W - 40; lx += 44) {
        const pulse = (Math.floor(game2D.frameTick / 20) + lx) % 2 === 0;
        fnafCtx.fillStyle = lx % 88 === 0 ? (pulse ? "#f43f5e" : "#be123c") : (lx % 3 === 0 ? "#fde047" : "#38bdf8");
        fnafCtx.fillRect(lx, 18, 16, 8);
    }

    // Cables luminosos en el Nivel 5 hacia el Altar Final
    if (bp.theme === "finalSanctuary") {
        fnafCtx.strokeStyle = victoryCelebrationActive ? "#4ade80" : "rgba(234, 179, 8, 0.25)";
        fnafCtx.lineWidth = 3;
        game2D.obstacles.forEach(obs => {
            fnafCtx.beginPath();
            fnafCtx.moveTo(obs.x + obs.w / 2, obs.y + obs.h / 2);
            fnafCtx.lineTo(game2D.companion.x, game2D.companion.y);
            fnafCtx.stroke();
        });
    }

    // 4. Puertas pixel art entre niveles
    if (game2D.prevDoor) {
        const pd = game2D.prevDoor;
        fnafCtx.fillStyle = "#0369a1";
        fnafCtx.fillRect(pd.x - 16, pd.y - 36, 32, 72);
        fnafCtx.strokeStyle = "#7dd3fc";
        fnafCtx.lineWidth = 3;
        fnafCtx.strokeRect(pd.x - 16, pd.y - 36, 32, 72);
        fnafCtx.fillStyle = "#fde047";
        fnafCtx.fillRect(pd.x + 7, pd.y - 2, 4, 6);
        fnafCtx.fillStyle = "#bae6fd";
        fnafCtx.font = "bold 11px monospace";
        fnafCtx.fillText("◀", pd.x - 4, pd.y - 43);
    }

    if (game2D.nextDoor) {
        const nd = game2D.nextDoor;
        const remainingCount = game2D.items.filter(i => !i.taken).length;
        const boxLocked = (game2D.currentLevelIndex === 3 && !game2D.mysteryBox.unlocked);
        const locked = remainingCount > 0 || boxLocked;

        fnafCtx.fillStyle = locked ? "#7f1d1d" : "#15803d";
        fnafCtx.fillRect(nd.x - 16, nd.y - 36, 32, 72);
        fnafCtx.strokeStyle = locked ? "#f87171" : "#86efac";
        fnafCtx.lineWidth = 3;
        fnafCtx.strokeRect(nd.x - 16, nd.y - 36, 32, 72);
        fnafCtx.fillStyle = locked ? "#fca5a5" : "#fde047";
        fnafCtx.fillRect(nd.x - 11, nd.y - 2, 4, 6);
        fnafCtx.font = "bold 12px monospace";
        fnafCtx.fillText(locked ? "🔒" : "🔓", nd.x - 8, nd.y - 44);
    }

    // 5. Estructuras y Obstáculos (limpios, sin etiquetas de texto)
    game2D.obstacles.forEach(obs => {
        if (obs.kind === "wall") {
            fnafCtx.fillStyle = "#334155";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.strokeStyle = bp.borderColor;
            fnafCtx.lineWidth = 2;
            fnafCtx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        } else if (obs.kind === "partyTable") {
            fnafCtx.fillStyle = "#be185d";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.fillStyle = "#fbcfe8";
            fnafCtx.fillRect(obs.x + 4, obs.y + 4, obs.w - 8, 12);
            fnafCtx.fillStyle = "#fde047";
            fnafCtx.fillRect(obs.x + 18, obs.y + 22, 14, 14);
            fnafCtx.fillStyle = "#38bdf8";
            fnafCtx.fillRect(obs.x + obs.w - 32, obs.y + 22, 14, 14);
        } else if (obs.kind === "pizzaOven" || obs.kind === "fridge") {
            fnafCtx.fillStyle = obs.kind === "fridge" ? "#0f172a" : "#374151";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.fillStyle = obs.kind === "fridge" ? "#38bdf8" : "#f97316";
            fnafCtx.fillRect(obs.x + 12, obs.y + 12, obs.w - 24, obs.h - 24);
        } else if (obs.kind === "carousel" || obs.kind === "foodStand") {
            fnafCtx.fillStyle = "#701a75";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.fillStyle = (game2D.frameTick % 24 < 12) ? "#fde047" : "#f472b6";
            fnafCtx.fillRect(obs.x + 10, obs.y + 10, obs.w - 20, 14);
        } else if (obs.kind === "shelf") {
            fnafCtx.fillStyle = "#451a03";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.fillStyle = "#d97706";
            fnafCtx.fillRect(obs.x + 8, obs.y + 10, obs.w - 16, 10);
            fnafCtx.fillRect(obs.x + 8, obs.y + 30, obs.w - 16, 10);
        } else {
            fnafCtx.fillStyle = "#31105f";
            fnafCtx.fillRect(obs.x, obs.y, obs.w, obs.h);
            fnafCtx.fillStyle = victoryCelebrationActive ? "#4ade80" : ((game2D.frameTick % 30 < 15) ? "#38bdf8" : "#a855f7");
            fnafCtx.fillRect(obs.x + 12, obs.y + 10, obs.w - 24, 20);
        }
    });

    // 6. Escondites (indicador limpio [E] solo al acercarse)
    game2D.hideSpots.forEach(spot => {
        const isNear = game2D.player.nearestHideSpot === spot;
        const isInside = game2D.player.currentHideSpot === spot && game2D.player.hiding;

        if (spot.kind === "ballPit") {
            fnafCtx.fillStyle = "#1e1b4b";
            fnafCtx.fillRect(spot.x - 24, spot.y - 20, 48, 40);
            const ballColors = ["#ef4444", "#eab308", "#3b82f6", "#ec4899", "#22c55e"];
            for (let bx = -18; bx <= 16; bx += 8) {
                for (let by = -14; by <= 12; by += 8) {
                    fnafCtx.fillStyle = ballColors[Math.abs(bx + by) % ballColors.length];
                    fnafCtx.fillRect(spot.x + bx, spot.y + by, 5, 5);
                }
            }
        } else if (spot.kind === "closet") {
            fnafCtx.fillStyle = "#3b0764";
            fnafCtx.fillRect(spot.x - 22, spot.y - 22, 44, 44);
            fnafCtx.fillStyle = "#a855f7";
            fnafCtx.fillRect(spot.x - 2, spot.y - 20, 4, 40);
        } else if (spot.kind === "giftBoxHide") {
            fnafCtx.fillStyle = "#7c2d12";
            fnafCtx.fillRect(spot.x - 22, spot.y - 20, 44, 40);
            fnafCtx.fillStyle = "#fde047";
            fnafCtx.fillRect(spot.x - 22, spot.y - 4, 44, 8);
        } else {
            fnafCtx.fillStyle = "#581c87";
            fnafCtx.fillRect(spot.x - 24, spot.y - 18, 48, 36);
            fnafCtx.fillStyle = "#f5d0fe";
            fnafCtx.fillRect(spot.x - 24, spot.y - 18, 48, 8);
        }

        fnafCtx.strokeStyle = isInside ? "#4ade80" : (isNear ? "#fde047" : "#c084fc");
        fnafCtx.lineWidth = (isNear || isInside) ? 3 : 1.5;
        fnafCtx.strokeRect(spot.x - 24, spot.y - 20, 48, 40);

        if (isNear && !game2D.player.hiding) {
            fnafCtx.fillStyle = "#fde047";
            fnafCtx.font = "bold 10px monospace";
            fnafCtx.fillText("[E]", spot.x - 10, spot.y - 25);
        }
    });

    // 7. Objetos Físicos Empujables
    game2D.props.forEach(pr => {
        fnafCtx.fillStyle = pr.color;
        fnafCtx.fillRect(pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2);
        fnafCtx.strokeStyle = "#ffffff";
        fnafCtx.lineWidth = 1;
        fnafCtx.strokeRect(pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2);
    });

    // 8. Coleccionables con brillo suave
    game2D.items.forEach(item => {
        if (item.taken) return;
        const glowColor = item.kind === "heart"
            ? "rgba(239, 68, 68, 0.22)"
            : (item.kind === "food" ? "rgba(56, 189, 248, 0.22)" : "rgba(244, 114, 182, 0.24)");
        fnafCtx.fillStyle = glowColor;
        fnafCtx.beginPath();
        fnafCtx.arc(item.x, item.y, 14 + Math.sin(game2D.frameTick * 0.1 + item.x) * 2, 0, Math.PI * 2);
        fnafCtx.fill();

        const matrix = item.kind === "heart" ? ATARI_SPRITES.heart : (item.kind === "food" ? ATARI_SPRITES.food : ATARI_SPRITES.lily);
        const bounceY = Math.sin(game2D.frameTick * 0.09 + item.x) * 3;
        drawPixelMatrix(fnafCtx, matrix, item.x, item.y + bounceY, 3);
    });

    // 9. Caja Misteriosa del Nivel 4 (sin spoilers)
    if (game2D.mysteryBox.active) {
        const boxBob = game2D.mysteryBox.unlocked ? 0 : Math.sin(game2D.frameTick * 0.1) * 2;
        if (!game2D.mysteryBox.unlocked) {
            fnafCtx.strokeStyle = "rgba(253, 224, 71, 0.45)";
            fnafCtx.lineWidth = 2;
            fnafCtx.beginPath();
            fnafCtx.arc(game2D.mysteryBox.x, game2D.mysteryBox.y, 24 + Math.sin(game2D.frameTick * 0.12) * 3, 0, Math.PI * 2);
            fnafCtx.stroke();
        }
        drawPixelMatrix(fnafCtx, ATARI_SPRITES.giftBox, game2D.mysteryBox.x, game2D.mysteryBox.y + boxBob, 4);
        fnafCtx.fillStyle = game2D.mysteryBox.unlocked ? "#4ade80" : "#fde047";
        fnafCtx.font = "bold 12px monospace";
        fnafCtx.fillText(game2D.mysteryBox.unlocked ? "✓" : "🎁", game2D.mysteryBox.x - 6, game2D.mysteryBox.y - 24 + boxBob);
    }

    // 10. Personaje masculino final en el Nivel 5
    if (game2D.companion.active) {
        const kBounce = victoryCelebrationActive ? Math.abs(Math.sin(game2D.frameTick * 0.22)) * -10 : 0;
        fnafCtx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        fnafCtx.lineWidth = 2;
        fnafCtx.beginPath();
        fnafCtx.arc(game2D.companion.x, game2D.companion.y, 26 + Math.sin(game2D.frameTick * 0.1) * 3, 0, Math.PI * 2);
        fnafCtx.stroke();
        drawPixelMatrix(fnafCtx, ATARI_SPRITES.companion, game2D.companion.x, game2D.companion.y + kBounce, 4);
        fnafCtx.fillStyle = "#38bdf8";
        fnafCtx.font = "bold 11px monospace";
        fnafCtx.fillText(unlockedGameStrings.companionTag, game2D.companion.x - 34, game2D.companion.y - 28 + kBounce);

        if (victoryCelebrationActive) {
            const floatHeartY = -44 - Math.abs(Math.sin(game2D.frameTick * 0.16)) * 10;
            drawPixelMatrix(fnafCtx, ATARI_SPRITES.heart, game2D.companion.x - 18, game2D.companion.y + floatHeartY, 3);
        }
    }

    // 11. Protagonista (con linterna suave y giro direccional)
    const p = game2D.player;
    const pCelebrateBounce = victoryCelebrationActive ? Math.abs(Math.sin(game2D.frameTick * 0.22 + 0.8)) * -9 : 0;
    if (!p.hiding) {
        const lantern = fnafCtx.createRadialGradient(p.x, p.y - p.z, 8, p.x, p.y - p.z, 125);
        lantern.addColorStop(0, "rgba(253, 224, 71, 0.14)");
        lantern.addColorStop(1, "rgba(253, 224, 71, 0)");
        fnafCtx.fillStyle = lantern;
        fnafCtx.beginPath();
        fnafCtx.arc(p.x, p.y - p.z, 125, 0, Math.PI * 2);
        fnafCtx.fill();
    }

    fnafCtx.fillStyle = "rgba(0, 0, 0, 0.55)";
    fnafCtx.fillRect(p.x - 12, p.y + 14, 24, 6);

    if (!p.hiding) {
        const isMoving = Math.hypot(p.vx, p.vy) > 0.35;
        const sprite = (isMoving && Math.floor(game2D.frameTick / 8) % 2 === 0)
            ? ATARI_SPRITES.explorerFrame2
            : ATARI_SPRITES.explorerFrame1;
        const scale = Math.max(1, Math.round(3 * p.hideAnimScale));
        drawPixelMatrix(fnafCtx, sprite, p.x, p.y - p.z + pCelebrateBounce, scale, { w: "#111827" }, p.facingX < 0);
    } else {
        fnafCtx.fillStyle = "#f472b6";
        fnafCtx.fillRect(p.x - 5, p.y - 9, 10, 3);
        fnafCtx.fillStyle = "#ffffff";
        fnafCtx.fillRect(p.x - 6, p.y - 3, 4, 4);
        fnafCtx.fillRect(p.x + 2, p.y - 3, 4, 4);
    }

    // 12. Animatrónicos y Conos de Visión (iconos limpios ! / ?)
    game2D.enemies.forEach(en => {
        const lookAngle = Math.atan2(en.vy || 0.01, en.vx || 0.01);
        fnafCtx.save();
        fnafCtx.beginPath();
        fnafCtx.moveTo(en.x, en.y);
        fnafCtx.arc(en.x, en.y, en.sightRange * 0.55, lookAngle - (en.sightAngle || 0.6), lookAngle + (en.sightAngle || 0.6));
        fnafCtx.closePath();
        fnafCtx.fillStyle = (en.aiState === "CHASE" || en.aiState === "DETECT")
            ? "rgba(239, 68, 68, 0.22)"
            : (en.aiState === "INVESTIGATE" || en.aiState === "SEARCH" ? "rgba(245, 158, 11, 0.16)" : "rgba(253, 224, 71, 0.08)");
        fnafCtx.fill();
        fnafCtx.restore();

        const spriteMatrix = ATARI_SPRITES[en.spriteKey] || ATARI_SPRITES.freddy;
        const walkBob = Math.sin(game2D.frameTick * 0.18) * 2;
        drawPixelMatrix(fnafCtx, spriteMatrix, en.x, en.y + walkBob, 3, { B: en.color });

        if (en.aiState === "CHASE" || en.aiState === "DETECT") {
            fnafCtx.fillStyle = "#f87171";
            fnafCtx.font = "bold 14px monospace";
            fnafCtx.fillText("!", en.x - 4, en.y - 24);
        } else if (en.aiState === "INVESTIGATE" || en.aiState === "SEARCH") {
            fnafCtx.fillStyle = "#fde047";
            fnafCtx.font = "bold 13px monospace";
            fnafCtx.fillText("?", en.x - 4, en.y - 24);
        }
    });

    // 13. Partículas
    game2D.particles.forEach(pt => {
        fnafCtx.fillStyle = pt.color;
        fnafCtx.fillRect(pt.x, pt.y, 4, 4);
    });

    fnafCtx.restore();

    // Viñeta atmosférica en los bordes del CRT
    const vig = fnafCtx.createRadialGradient(vw / 2, vh / 2, vw * 0.28, vw / 2, vh / 2, vw * 0.68);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(0, 0, 0, 0.42)");
    fnafCtx.fillStyle = vig;
    fnafCtx.fillRect(0, 0, vw, vh);

    // 14. Banner Superior Mínimo + Minimapa radar
    fnafCtx.fillStyle = "rgba(0, 0, 0, 0.72)";
    fnafCtx.fillRect(0, 0, vw, 24);
    fnafCtx.fillStyle = "#fde047";
    fnafCtx.font = "bold 11px monospace";
    fnafCtx.fillText(`NIVEL ${game2D.currentLevelIndex + 1} / 5`, 12, 16);

    // Minimapa radar 2D en la esquina superior derecha del CRT
    const mapW = 96, mapH = 64;
    const mapX = vw - mapW - 10, mapY = 30;
    fnafCtx.fillStyle = "rgba(0, 0, 0, 0.8)";
    fnafCtx.fillRect(mapX, mapY, mapW, mapH);
    fnafCtx.strokeStyle = bp.borderColor;
    fnafCtx.lineWidth = 1.5;
    fnafCtx.strokeRect(mapX, mapY, mapW, mapH);

    // Puntos en el minimapa: Objetos, Puertas, Compañero y Protagonista
    game2D.items.forEach(it => {
        if (it.taken) return;
        fnafCtx.fillStyle = it.kind === "heart" ? "#ef4444" : (it.kind === "lily" ? "#f472b6" : "#38bdf8");
        fnafCtx.fillRect(mapX + (it.x / WORLD_W) * mapW, mapY + (it.y / WORLD_H) * mapH, 3, 3);
    });
    if (game2D.nextDoor) {
        fnafCtx.fillStyle = "#22c55e";
        fnafCtx.fillRect(mapX + (game2D.nextDoor.x / WORLD_W) * mapW - 2, mapY + (game2D.nextDoor.y / WORLD_H) * mapH - 2, 4, 4);
    }
    if (game2D.companion.active) {
        fnafCtx.fillStyle = "#f472b6";
        fnafCtx.fillRect(mapX + (game2D.companion.x / WORLD_W) * mapW - 2, mapY + (game2D.companion.y / WORLD_H) * mapH - 2, 5, 5);
    }
    // Niña exploradora en el minimapa
    fnafCtx.fillStyle = "#4ade80";
    fnafCtx.fillRect(mapX + (p.x / WORLD_W) * mapW - 2, mapY + (p.y / WORLD_H) * mapH - 2, 4, 4);

    // 15. Alerta Flotante Inferior o Narración Suave de Capítulo
    if (game2D.floatingAlert.timer > 0) {
        fnafCtx.fillStyle = "rgba(0, 0, 0, 0.86)";
        fnafCtx.fillRect(vw / 2 - 240, vh - 34, 480, 24);
        fnafCtx.fillStyle = game2D.floatingAlert.color;
        fnafCtx.font = "bold 10px monospace";
        fnafCtx.textAlign = "center";
        fnafCtx.fillText(game2D.floatingAlert.text, vw / 2, vh - 18);
        fnafCtx.textAlign = "start";
    } else if (fnafRunning && !fnafPaused && !victoryCelebrationActive && !showVictoryBannerOnCanvas && storyBannerTimer > 0 && storyBannerText) {
        const ribbonAlpha = Math.min(0.92, storyBannerTimer / 45);
        fnafCtx.save();
        fnafCtx.globalAlpha = ribbonAlpha;
        fnafCtx.fillStyle = "rgba(18, 9, 32, 0.9)";
        fnafCtx.fillRect(28, vh - 36, vw - 56, 26);
        fnafCtx.strokeStyle = "rgba(251, 191, 36, 0.7)";
        fnafCtx.lineWidth = 1.5;
        fnafCtx.strokeRect(28, vh - 36, vw - 56, 26);
        fnafCtx.fillStyle = "#fde68a";
        fnafCtx.font = "bold 10px monospace";
        fnafCtx.textAlign = "center";
        fnafCtx.fillText(storyBannerText, vw / 2, vh - 19);
        fnafCtx.textAlign = "start";
        fnafCtx.restore();
    }

    // 16. Escena de Celebración final (solo visible durante los 2.2s antes de abrir la tarjeta final)
    if (showVictoryBannerOnCanvas) {
        fnafCtx.fillStyle = "rgba(7, 4, 14, 0.92)";
        fnafCtx.fillRect(24, vh - 68, vw - 48, 52);
        fnafCtx.strokeStyle = "#fde047";
        fnafCtx.lineWidth = 2;
        fnafCtx.strokeRect(24, vh - 68, vw - 48, 52);
        fnafCtx.fillStyle = "#fde047";
        fnafCtx.font = "bold 11px monospace";
        fnafCtx.textAlign = "center";
        fnafCtx.fillText(unlockedGameStrings.victoryBannerLine1, vw / 2, vh - 46);
        fnafCtx.fillStyle = "#f9a8d4";
        fnafCtx.fillText("✨ ¡SPRING BONNIE DESAPARECIÓ! ✨", vw / 2, vh - 28);
        fnafCtx.textAlign = "start";
    }
}

// ==========================================
// 2.10 EVENTOS DE CONTROLES, CAJA MISTERIOSA (DOOM) Y PAUSA
// ==========================================
gtaBoxForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawVal = gtaBoxInput.value.trim();
    // Aceptar Doom, DOOM, doom
    if (rawVal === "Doom" || rawVal === "DOOM" || rawVal === "doom" || rawVal.toLowerCase() === "doom") {
        gtaBoxError.classList.add("hidden");
        if (typeof gtaBoxInput.blur === "function") gtaBoxInput.blur();
        game2D.mysteryBox.unlocked = true;
        if (persistentLevelStates[3]) {
            persistentLevelStates[3].mysteryBoxUnlocked = true;
        }
        spawnParticles(game2D.mysteryBox.x, game2D.mysteryBox.y, "#fde047", 35);
        sfxVictoryFanfare();
        gtaBoxFormContainer.classList.add("hidden");
        gtaBoxRevealContainer.classList.remove("hidden");
        gtaBoxRevealContainer.classList.add("flex");
        updateFnafHud();
    } else {
        gtaBoxError.classList.remove("hidden");
        playRetroTone(130, 0.2, "sawtooth", 0.08);
    }
});

btnContinueAfterGta.addEventListener("click", () => {
    game2D.mysteryBox.modalOpen = false;
    gtaBoxModal.classList.add("hidden");
    showFloatingAlert("🔓 ¡PUERTA ABIERTA!", "#4ade80", 110);
});

closeGtaBoxBtn.addEventListener("click", () => {
    game2D.mysteryBox.modalOpen = false;
    gtaBoxModal.classList.add("hidden");
    game2D.player.y += 32;
});

if (btnContinueStory) {
    btnContinueStory.addEventListener("click", closeStoryChapterModal);
}

// Pausa y Continuar
function togglePauseGame() {
    if (storyChapterOpen || game2D.mysteryBox.modalOpen) return;
    if (!fnafRunning && !fnafPaused) return;
    fnafPaused = !fnafPaused;
    if (fnafPaused) {
        pauseGameModal.classList.remove("hidden");
    } else {
        pauseGameModal.classList.add("hidden");
    }
}

btnPauseGame.addEventListener("click", togglePauseGame);
btnResumeGame.addEventListener("click", () => {
    fnafPaused = false;
    pauseGameModal.classList.add("hidden");
});
btnRestartCurrentLevel.addEventListener("click", () => {
    fnafPaused = false;
    storyChapterOpen = false;
    if (storyChapterModal) storyChapterModal.classList.add("hidden");
    pauseGameModal.classList.add("hidden");
    loadScenario(game2D.currentLevelIndex, "fromPrev");
});

openFnafGameBtn.addEventListener("click", () => {
    fnafSection.classList.remove("hidden");
    fnafCanvas.width = VIEW_W;
    fnafCanvas.height = VIEW_H;
    victoryCelebrationActive = false;
    showVictoryBannerOnCanvas = false;
    storyChapterOpen = false;
    hideVictoryVideoSurprise();
    if (storyChapterModal) storyChapterModal.classList.add("hidden");
    if (fnafOverlayBadge) fnafOverlayBadge.textContent = "📖 CUENTO INTERACTIVO";
    if (fnafOverlayIcon) fnafOverlayIcon.textContent = "👧🎀✨";
    if (unlockedGameStrings.gameOverlayTitle) fnafOverlayTitle.textContent = unlockedGameStrings.gameOverlayTitle;
    if (unlockedGameStrings.gameOverlayText) fnafOverlayText.textContent = unlockedGameStrings.gameOverlayText;
    if (startFnafBtn) startFnafBtn.textContent = unlockedGameStrings.gameStartBtnLabel || "📖 EMPEZAR EL CUENTO";
    resetAllPersistentProgress();
    loadScenario(0, "fromPrev");
    drawPitGameFrame();
    fnafSection.scrollIntoView({ behavior: "smooth" });
    playChime(["E4", "G4", "B4", "E5"]);
});

startFnafBtn.addEventListener("click", () => {
    fnafCanvas.width = VIEW_W;
    fnafCanvas.height = VIEW_H;
    ensureRetroAudio();
    if (typeof switchToGameMusic === "function") switchToGameMusic();
    if (victoryCelebrationActive || !persistentLevelStates[0]) {
        resetAllPersistentProgress();
        game2D.currentLevelIndex = 0;
    }
    victoryCelebrationActive = false;
    showVictoryBannerOnCanvas = false;
    storyChapterOpen = false;
    hideVictoryVideoSurprise();
    if (storyChapterModal) storyChapterModal.classList.add("hidden");
    fnafPaused = false;
    loadScenario(game2D.currentLevelIndex, "fromPrev");
    fnafOverlay.classList.add("hidden");
    fnafRunning = true;
});

if (btnOpenVideoSurprise && surpriseVideoModal) {
    btnOpenVideoSurprise.addEventListener("click", () => {
        if (typeof bgMusicPlayer !== "undefined" && bgMusicPlayer) bgMusicPlayer.pause();
        if (typeof gameMusicPlayer !== "undefined" && gameMusicPlayer) gameMusicPlayer.pause();
        surpriseVideoModal.classList.remove("hidden");
        if (victorySurpriseVideo) {
            victorySurpriseVideo.play().catch(() => {});
        }
    });
}
if (btnCloseSurpriseVideo && surpriseVideoModal) {
    btnCloseSurpriseVideo.addEventListener("click", () => {
        if (victorySurpriseVideo) {
            try {
                victorySurpriseVideo.pause();
                victorySurpriseVideo.currentTime = 0;
            } catch (e) {}
        }
        surpriseVideoModal.classList.add("hidden");
    });
}

function bindDirectionButton(btnId, dirKey) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    ["mousedown", "touchstart"].forEach(evt => {
        btn.addEventListener(evt, (e) => {
            e.preventDefault();
            inputKeys[dirKey] = true;
            if (game2D.player.hiding) {
                game2D.player.hiding = false;
                game2D.player.currentHideSpot = null;
                updateFnafHud();
            }
        });
    });
    ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(evt => {
        btn.addEventListener(evt, () => {
            inputKeys[dirKey] = false;
        });
    });
}

bindDirectionButton("btnMoveUp", "up");
bindDirectionButton("btnMoveDown", "down");
bindDirectionButton("btnMoveLeft", "left");
bindDirectionButton("btnMoveRight", "right");
bindDirectionButton("btnSprintAction", "sprint");

document.getElementById("btnHidePit").addEventListener("click", (e) => {
    e.preventDefault();
    toggleHideInSpot();
});

document.getElementById("btnJumpAction").addEventListener("click", (e) => {
    e.preventDefault();
    triggerJump();
});

window.addEventListener("keydown", (e) => {
    if (game2D.mysteryBox.modalOpen) return;
    const k = e.key.toLowerCase();
    if (storyChapterOpen) {
        if (k === "enter" || k === " ") {
            e.preventDefault();
            closeStoryChapterModal();
        }
        return;
    }
    if ((k === "enter" || k === " ") && fnafOverlay && !fnafOverlay.classList.contains("hidden")) {
        if (surpriseVideoModal && !surpriseVideoModal.classList.contains("hidden")) {
            return;
        }
        if (fnafSection && !fnafSection.classList.contains("hidden")) {
            e.preventDefault();
            startFnafBtn.click();
        }
        return;
    }
    if (k === "p" || k === "escape") {
        if (fnafRunning || fnafPaused) {
            e.preventDefault();
            togglePauseGame();
        }
        return;
    }
    if (!fnafRunning || fnafPaused) return;

    if (k === "arrowup" || k === "w") { e.preventDefault(); inputKeys.up = true; }
    if (k === "arrowdown" || k === "s") { e.preventDefault(); inputKeys.down = true; }
    if (k === "arrowleft" || k === "a") { e.preventDefault(); inputKeys.left = true; }
    if (k === "arrowright" || k === "d") { e.preventDefault(); inputKeys.right = true; }
    if (k === "shift") { inputKeys.sprint = true; }
    if (k === "z") { e.preventDefault(); triggerJump(); }
    if (k === " " || k === "e") {
        e.preventDefault();
        toggleHideInSpot();
    }
});

// Atajo directo al Nivel 5 listo para rescatar
const SHORTCUT_KEY_HASH = "72c2d0b531dd6f7a8137b4aae4983f406e7b38f20f94d872d3b0c71fcdca0c0f";
const shortcutForm = document.getElementById("shortcutForm");
const shortcutInput = document.getElementById("shortcutInput");
if (shortcutForm && shortcutInput) {
    shortcutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = (shortcutInput.value || "").trim().toLowerCase();
        if (typeof sha256Hex === "function" && sha256Hex(ACCESS_SALT + ":" + val) === SHORTCUT_KEY_HASH) {
            shortcutInput.value = "";
            if (typeof shortcutInput.blur === "function") shortcutInput.blur();
            ensureRetroAudio();
            if (!persistentLevelStates[0]) resetAllPersistentProgress();
            if (persistentLevelStates[4]) persistentLevelStates[4].chapterNarrated = true;
            victoryCelebrationActive = false;
            showVictoryBannerOnCanvas = false;
            storyChapterOpen = false;
            fnafPaused = false;
            hideVictoryVideoSurprise();
            if (typeof switchToGameMusic === "function") switchToGameMusic();
            if (storyChapterModal) storyChapterModal.classList.add("hidden");
            if (pauseGameModal) pauseGameModal.classList.add("hidden");
            if (gtaBoxModal) gtaBoxModal.classList.add("hidden");
            if (fnafOverlay) fnafOverlay.classList.add("hidden");
            loadScenario(4, "fromPrev");
            game2D.items.forEach(it => {
                it.taken = true;
                if (persistentLevelStates[4]) persistentLevelStates[4].collectedItemIds.add(it.id);
            });
            fnafRunning = true;
            showFloatingAlert(unlockedGameStrings.alertLevel5Ready || "✨ ¡VE AL ENCUENTRO FINAL!", "#4ade80", 120);
            updateFnafHud();
        } else {
            shortcutInput.classList.remove("shake-anim");
            void shortcutInput.offsetWidth;
            shortcutInput.classList.add("shake-anim");
            playRetroTone(140, 0.15, "sawtooth", 0.06);
        }
    });
}

window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") inputKeys.up = false;
    if (k === "arrowdown" || k === "s") inputKeys.down = false;
    if (k === "arrowleft" || k === "a") inputKeys.left = false;
    if (k === "arrowright" || k === "d") inputKeys.right = false;
    if (k === "shift") inputKeys.sprint = false;
});

let lastLoopTime = 0;
let frameAccumulator = 0;
const FIXED_STEP_MS = 1000 / 60;

function fnafGameLoop(timestamp = 0) {
    if (fnafRunning || victoryCelebrationActive) {
        if (!lastLoopTime) lastLoopTime = timestamp;
        const delta = Math.min(50, Math.max(0, timestamp - lastLoopTime));
        lastLoopTime = timestamp;
        frameAccumulator += delta;

        if (fnafRunning && !fnafPaused) {
            while (frameAccumulator >= FIXED_STEP_MS) {
                updatePitGame();
                frameAccumulator -= FIXED_STEP_MS;
            }
        } else if (victoryCelebrationActive) {
            while (frameAccumulator >= FIXED_STEP_MS) {
                game2D.frameTick++;
                victoryAnimTick++;
                if (victoryAnimTick % 8 === 0) {
                    spawnParticles(game2D.companion.x - 16 + (Math.random() - 0.5) * 90, game2D.companion.y + (Math.random() - 0.5) * 80, "#fde047", 8);
                }
                game2D.particles.forEach(pt => {
                    pt.x += pt.vx;
                    pt.y += pt.vy;
                    pt.life--;
                });
                game2D.particles = game2D.particles.filter(pt => pt.life > 0);
                frameAccumulator -= FIXED_STEP_MS;
            }
        } else {
            frameAccumulator = 0;
        }
        drawPitGameFrame();
    } else {
        lastLoopTime = 0;
        frameAccumulator = 0;
    }
    requestAnimationFrame(fnafGameLoop);
}
