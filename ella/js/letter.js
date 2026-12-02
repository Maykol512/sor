// ==========================================
// LIMPIEZA DE RUTA (EVITA MOSTRAR "index" O ".html" EN LA URL)
// ==========================================
function normalizeRouteUrl(rawUrl) {
    const url = new URL(rawUrl);
    if (url.protocol === "http:" || url.protocol === "https:") {
        url.pathname = url.pathname
            .replace(/\/index(?:\.html?)?$/i, "/")
            .replace(/\.html?$/i, "");
    }
    return url;
}

function cleanIndexFromRoute() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    try {
        const cleanUrl = normalizeRouteUrl(window.location.href);
        if (cleanUrl.pathname !== window.location.pathname) {
            window.history.replaceState(null, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
        }
    } catch (e) { }
}

cleanIndexFromRoute();

// ==========================================
// VERIFICACIÓN CIFRADA DE CLAVE Y DESCIFRADO ESTÁTICO
// ==========================================
const ACCESS_SALT = "v1-9f3c7e1a-salt";
const CIPHER_SALT = "c1-4b8d2e6a-stream";
const EXPECTED_KEY_HASH = "149a8ea6122739af9a5e1838366ff6c5b5f802da0982617b552a3e05f8e82a48";
const ENCRYPTED_PAYLOAD = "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";

const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

function sha256Bytes(bytes) {
    const H = new Uint32Array([
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
        0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ]);
    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    const w = new Uint32Array(64);
    for (let offset = 0; offset < paddedLen; offset += 64) {
        for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
        for (let i = 16; i < 64; i++) {
            const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
            const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, h] = H;
        for (let i = 0; i < 64; i++) {
            const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
            const ch = (e & f) ^ ((~e) & g);
            const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
            const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + temp1) >>> 0;
            d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
        }
        H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
        H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
        H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
        H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }

    const out = new Uint8Array(32);
    const outView = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) outView.setUint32(i * 4, H[i], false);
    return out;
}

function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    return Array.from(sha256Bytes(bytes)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function decryptSecretPayload(key) {
    const rawBin = atob(ENCRYPTED_PAYLOAD);
    const cipherBytes = new Uint8Array(rawBin.length);
    for (let i = 0; i < rawBin.length; i++) cipherBytes[i] = rawBin.charCodeAt(i);

    const out = new Uint8Array(cipherBytes.length);
    let block = null;
    for (let i = 0; i < cipherBytes.length; i++) {
        if (i % 32 === 0) {
            const blockIdx = Math.floor(i / 32);
            block = sha256Bytes(new TextEncoder().encode(CIPHER_SALT + ":" + key + ":" + blockIdx));
        }
        out[i] = cipherBytes[i] ^ block[i % 32];
    }
    return JSON.parse(new TextDecoder().decode(out));
}

// ==========================================
// DATOS Y ESTADO DESBLOQUEABLE
// ==========================================
const PINTEREST_LILY_URL = "https://i.pinimg.com/736x/a9/6c/9a/a96c9ae6a85838e3aefacfb8d53b68aa.jpg";
const STORAGE_KEY = "astral_letter_data_v1";

const defaultData = {
    herName: "",
    hisName: "",
    specialDate: "",
    couplePhotoUrl: "imagen/10.jpeg",
    memoryVideoUrl: "imagen/2.mp4",
    mainLilyUrl: PINTEREST_LILY_URL,
    letterText: "",
    letterPart2: "",
    letterPart3: ""
};

let pageData = { ...defaultData };

let unlockedGameStrings = {
    hudLevel5Ready: "🔓 ¡TODO RECOLECTADO!",
    alertLevel5Ready: "✨ ¡TODOS LOS OBJETOS DEL NIVEL 5 COMPLETADOS!",
    alertCollectLevel5: "✨ ¡PRIMERO RECOLECTA LOS {count} OBJETOS RESTANTES DEL NIVEL 5!",
    companionTag: "★ FINAL",
    gameOverlayTitle: "LA NIÑA EXPLORADORA 👧🎀",
    gameOverlayText: "",
    gameStartBtnLabel: "📖 EMPEZAR EL CUENTO",
    storyChapters: [],
    victoryTitle: "¡MISIÓN CUMPLIDA!",
    victoryTextTemplate: "¡Recolectaste {hearts} Corazones ❤️, {flowers} Flores ❀ y {food} Comidas 🍦!",
    victoryBannerLine1: "¡CONTROLARON TODAS LAS MÁQUINAS"
};

function applyUnlockedContent(data) {
    document.title = data.pageTitle || "Grimorio de Lirios";

    defaultData.herName = data.herName;
    defaultData.hisName = data.hisName;
    defaultData.specialDate = data.specialDate;
    defaultData.couplePhotoUrl = data.couplePhotoUrl;
    defaultData.memoryVideoUrl = data.memoryVideoUrl || "imagen/2.mp4";
    defaultData.mainLilyUrl = data.mainLilyUrl;
    defaultData.letterText = data.letterText;
    defaultData.letterPart2 = data.letterPart2;
    defaultData.letterPart3 = data.letterPart3;
    pageData = { ...defaultData };

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val) el.textContent = val;
    };
    const setHtml = (id, val) => {
        const el = document.getElementById(id);
        if (el && val) el.innerHTML = val;
    };

    setText("envelopePreviewQuote", data.envelopePreviewQuote);
    setText("heroPhotoBadgeDisplay", data.heroPhotoBadge);
    setText("heroPhotoCaptionDisplay", data.heroPhotoCaption);
    setText("victoryVideoBadge", data.victoryVideoBadge);
    setText("victoryVideoCaption", data.victoryVideoCaption);
    setText("stampTagBadge", data.stampTag);
    setText("secretPsDisplay", data.secretPs);
    setText("openFnafGameLabel", data.gameBtnLabel);
    setHtml("atariMissionHintText", data.gameHintHtml);
    setText("fnafOverlayTitle", data.gameOverlayTitle);
    setText("fnafOverlayText", data.gameOverlayText);
    setText("startFnafBtn", data.gameStartBtnLabel);
    setText("gtaBoxPromptTitle", data.gtaPromptTitle);
    setHtml("gtaBoxRevealText", data.gtaRevealText);

    if (typeof LEVEL_BLUEPRINTS !== "undefined" && LEVEL_BLUEPRINTS[4]) {
        LEVEL_BLUEPRINTS[4].name = data.level5Name;
    }

    unlockedGameStrings = {
        hudLevel5Ready: data.hudLevel5Ready,
        alertLevel5Ready: data.alertLevel5Ready,
        alertCollectLevel5: data.alertCollectLevel5,
        companionTag: data.companionTag,
        gameOverlayTitle: data.gameOverlayTitle,
        gameOverlayText: data.gameOverlayText,
        gameStartBtnLabel: data.gameStartBtnLabel,
        storyChapters: Array.isArray(data.storyChapters) ? data.storyChapters : [],
        victoryTitle: data.victoryTitle,
        victoryTextTemplate: data.victoryTextTemplate,
        victoryBannerLine1: data.victoryBannerLine1
    };
}

// Reproductor de musica/1.mp3 (carta) y musica/2.mp3 (juego) + respaldo de arpa mística
const bgMusicPlayer = document.getElementById("bgMusicPlayer");
const gameMusicPlayer = document.getElementById("gameMusicPlayer");
let soundEnabled = true;
let activeMusicMode = "letter";
let synth = null;

function playCustomMp3() {
    if (gameMusicPlayer && !gameMusicPlayer.paused) {
        gameMusicPlayer.pause();
    }
    if (!soundEnabled || !bgMusicPlayer) return;
    bgMusicPlayer.volume = 0.85;
    if (!bgMusicPlayer.paused) return;
    bgMusicPlayer.play().catch(() => {
        // Si el navegador aún no carga musica/1.mp3 localmente, suena el arpa suave de respaldo
        playChime(["E4", "B4", "E5", "G#5"]);
    });
}

function switchToGameMusic() {
    activeMusicMode = "game";
    if (bgMusicPlayer) {
        bgMusicPlayer.pause();
    }
    if (!soundEnabled || !gameMusicPlayer) return;
    gameMusicPlayer.volume = 0.85;
    if (!gameMusicPlayer.paused) return;
    gameMusicPlayer.play().catch(() => {
        if (typeof startAdaptiveBgm === "function") startAdaptiveBgm();
    });
}

function switchToLetterMusic() {
    activeMusicMode = "letter";
    if (gameMusicPlayer) {
        gameMusicPlayer.pause();
    }
    playCustomMp3();
}

function initAudio() {
    if (synth) return;
    try {
        synth = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "triangle" },
            envelope: {
                attack: 0.04,
                decay: 1.1,
                sustain: 0.2,
                release: 2.4
            }
        }).toDestination();
        synth.volume.value = -13;
    } catch (err) { }
}

function playChime(notes = ["E4", "B4", "E5", "F#5", "G#5"]) {
    if (!soundEnabled) return;
    try {
        if (Tone.context.state !== "running") {
            Tone.start();
        }
        initAudio();
        if (!synth) return;
        const now = Tone.now();
        notes.forEach((note, index) => {
            synth.triggerAttackRelease(note, "8n", now + index * 0.11);
        });
    } catch (e) { }
}

// ==========================================
// 1. FUNCIONES DE PERSONALIZACIÓN, CLAVE Y SOBRE 3D
// ==========================================
function attachCouplePhotoFallback() {
    document.querySelectorAll('[data-bind-src="couplePhotoUrl"]').forEach(img => {
        const applyFallback = () => {
            const currentSrc = img.getAttribute("src") || "";
            if (!img.dataset.triedLegacyPng && currentSrc.startsWith("imagen/")) {
                img.dataset.triedLegacyPng = "true";
                img.src = "1.png";
                return;
            }
            if (!img.dataset.triedUpperPng && /1\.png$/i.test(currentSrc) && currentSrc !== "1.PNG") {
                img.dataset.triedUpperPng = "true";
                img.src = "1.PNG";
                return;
            }
            if (img.dataset.fallbackApplied === "true") return;
            img.dataset.fallbackApplied = "true";
            img.src = PINTEREST_LILY_URL;
        };
        img.addEventListener("error", applyFallback);
        if (img.complete && img.naturalWidth === 0) {
            applyFallback();
        }
    });

    const memoryVideo = document.getElementById("victorySurpriseVideo");
    if (memoryVideo && !memoryVideo.dataset.audioSyncAttached) {
        memoryVideo.dataset.audioSyncAttached = "true";
        let musicPausedByVideo = false;
        memoryVideo.addEventListener("play", () => {
            if ((bgMusicPlayer && !bgMusicPlayer.paused) || (gameMusicPlayer && !gameMusicPlayer.paused)) {
                musicPausedByVideo = true;
            }
            if (bgMusicPlayer) bgMusicPlayer.pause();
            if (gameMusicPlayer) gameMusicPlayer.pause();
        });
        ["pause", "ended"].forEach(ev => {
            memoryVideo.addEventListener(ev, () => {
                if (musicPausedByVideo && soundEnabled) {
                    musicPausedByVideo = false;
                    if (activeMusicMode === "game") switchToGameMusic();
                    else playCustomMp3();
                }
            });
        });
    }
}

function applyPageData() {
    document.querySelectorAll('[data-bind="herName"]').forEach(el => {
        el.textContent = pageData.herName;
    });
    document.querySelectorAll('[data-bind="hisName"]').forEach(el => {
        el.textContent = pageData.hisName;
    });
    document.querySelectorAll('[data-bind="specialDate"]').forEach(el => {
        el.textContent = pageData.specialDate;
    });
    document.querySelectorAll('[data-bind-src="couplePhotoUrl"]').forEach(img => {
        delete img.dataset.fallbackApplied;
        delete img.dataset.triedLegacyPng;
        delete img.dataset.triedUpperPng;
        img.src = pageData.couplePhotoUrl || "imagen/10.jpeg";
    });
    document.querySelectorAll('[data-bind-src="memoryVideoUrl"]').forEach(vid => {
        vid.src = pageData.memoryVideoUrl || "imagen/2.mp4";
    });
    document.querySelectorAll('[data-bind-src="mainLilyUrl"]').forEach(img => {
        img.src = pageData.mainLilyUrl || PINTEREST_LILY_URL;
    });

    const l1 = document.getElementById("letterContentDisplay");
    const l2 = document.getElementById("letterPart2Display");
    const l3 = document.getElementById("letterPart3Display");
    if (l1) l1.textContent = pageData.letterText;
    if (l2) l2.textContent = pageData.letterPart2;
    if (l3) l3.textContent = pageData.letterPart3;
}

function loadSavedCustomization() {
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("her")) pageData.herName = params.get("her");
        if (params.get("his")) pageData.hisName = params.get("his");
        if (params.get("date")) pageData.specialDate = params.get("date");
        if (params.get("photo")) pageData.couplePhotoUrl = params.get("photo");
        if (params.get("msg1")) pageData.letterText = params.get("msg1");
        if (params.get("msg2")) pageData.letterPart2 = params.get("msg2");
    } catch (e) { }
    applyPageData();
}

function revealUnlockedExperience(unlockedData) {
    applyUnlockedContent(unlockedData);
    loadSavedCustomization();

    ["petalCanvas", "welcomeOverlay"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("hidden");
    });

    if (typeof window.scrollTo === "function") {
        window.scrollTo(0, 0);
    }

    if (typeof startBackgroundPetals === "function") {
        startBackgroundPetals();
    }
}

// Candado de clave sin pistas
const passwordGateOverlay = document.getElementById("passwordGateOverlay");
const nicknamePasswordForm = document.getElementById("nicknamePasswordForm");
const nicknameInput = document.getElementById("nicknameInput");
const passwordErrorMsg = document.getElementById("passwordErrorMsg");

if (nicknamePasswordForm) {
    nicknamePasswordForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = (nicknameInput.value || "").trim().toLowerCase();
        const candidateHash = sha256Hex(ACCESS_SALT + ":" + val);
        if (candidateHash === EXPECTED_KEY_HASH) {
            try {
                const unlockedData = decryptSecretPayload(val);
                passwordErrorMsg.classList.add("hidden");
                if (typeof nicknameInput.blur === "function") nicknameInput.blur();
                revealUnlockedExperience(unlockedData);
                playChime(["E4", "G#4", "B4", "E5"]);
                passwordGateOverlay.classList.add("opacity-0", "pointer-events-none");
                setTimeout(() => {
                    passwordGateOverlay.classList.add("hidden");
                }, 650);
                return;
            } catch (err) { }
        }

        passwordErrorMsg.classList.remove("hidden");
        nicknameInput.classList.remove("shake-anim");
        void nicknameInput.offsetWidth;
        nicknameInput.classList.add("shake-anim");
    });
}

// Apertura del Sobre 3D Interactivo
const welcomeOverlay = document.getElementById("welcomeOverlay");
const interactiveEnvelope = document.getElementById("interactiveEnvelope");
const openGardenBtn = document.getElementById("openGardenBtn");
const openGardenSecondaryBtn = document.getElementById("openGardenSecondaryBtn");
let isEnvelopeOpening = false;

function triggerOpenEnvelope() {
    if (isEnvelopeOpening) return;
    isEnvelopeOpening = true;
    playCustomMp3();
    playChime(["E4", "B4", "E5", "G#5", "B5"]);
    if (interactiveEnvelope) {
        interactiveEnvelope.classList.add("envelope-opened");
    }
    setTimeout(() => {
        ["mainHeader", "mainContent", "mainFooter"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove("hidden");
        });
        if (typeof window.scrollTo === "function") {
            window.scrollTo(0, 0);
        }
        if (welcomeOverlay) {
            welcomeOverlay.classList.add("opacity-0", "pointer-events-none");
            setTimeout(() => {
                welcomeOverlay.classList.add("hidden");
                isEnvelopeOpening = false;
            }, 900);
        }
    }, 1350);
}

if (interactiveEnvelope) interactiveEnvelope.addEventListener("click", triggerOpenEnvelope);
if (openGardenBtn) openGardenBtn.addEventListener("click", (e) => { e.stopPropagation(); triggerOpenEnvelope(); });
if (openGardenSecondaryBtn) openGardenSecondaryBtn.addEventListener("click", triggerOpenEnvelope);

// Lirios CSS interactivos con chispas de polen
function spawnLilyPollenBurst(lilyEl) {
    for (let i = 0; i < 9; i++) {
        const spark = document.createElement("span");
        spark.className = "lily-pollen-spark";
        const angle = (Math.PI * 2 * i) / 9 + (Math.random() - 0.5) * 0.4;
        const dist = 28 + Math.random() * 34;
        spark.style.left = "50%";
        spark.style.top = "38px";
        spark.style.setProperty("--px", `${Math.round(Math.cos(angle) * dist)}px`);
        spark.style.setProperty("--py", `${Math.round(Math.sin(angle) * dist - 18)}px`);
        lilyEl.appendChild(spark);
        setTimeout(() => spark.remove(), 950);
    }
}

const interactiveCssLilyGarden = document.getElementById("interactiveCssLilyGarden");
if (interactiveCssLilyGarden) {
    interactiveCssLilyGarden.querySelectorAll(".css-lily-stem-wrap").forEach(lilyEl => {
        lilyEl.addEventListener("click", () => {
            lilyEl.classList.toggle("bloom-active");
            spawnLilyPollenBurst(lilyEl);
            playChime(["E5", "G#5", "B5"]);
        });
    });
}

// Posdata Secreta (P.D.)
const toggleSecretPsBtn = document.getElementById("toggleSecretPsBtn");
const secretPsContent = document.getElementById("secretPsContent");
if (toggleSecretPsBtn && secretPsContent) {
    toggleSecretPsBtn.addEventListener("click", () => {
        secretPsContent.classList.toggle("hidden");
        playChime(["F#4", "A4", "C#5", "F#5"]);
    });
}

// Botón único superior: Apagar o Prender Música
const soundToggleBtn = document.getElementById("soundToggleBtn");
const soundIcon = document.getElementById("soundIcon");
const soundText = document.getElementById("soundText");

function updateSoundButtonUI() {
    if (soundIcon) soundIcon.textContent = soundEnabled ? "🔇" : "🔊";
    if (soundText) soundText.textContent = soundEnabled ? "Apagar música" : "Prender música";
    if (soundToggleBtn) {
        soundToggleBtn.setAttribute("aria-label", soundEnabled ? "Apagar música" : "Prender música");
    }
}

updateSoundButtonUI();

if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        updateSoundButtonUI();
        if (soundEnabled) {
            if (activeMusicMode === "game") switchToGameMusic();
            else playCustomMp3();
        } else {
            if (bgMusicPlayer) bgMusicPlayer.pause();
            if (gameMusicPlayer) gameMusicPlayer.pause();
        }
    });
}

// ==========================================
// 3 COFRES SELLADOS ("PRÓXIMAMENTE" + PANTALLAZO TERRORÍFICO EN COFRE NEGRO)
// ==========================================
function playScaryHorrorSound() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") ctx.resume().catch(() => {});

        const now = ctx.currentTime;
        // Grave disonante + chillido metálico descendente
        [55, 78, 116.54, 466.16, 493.88].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = idx < 2 ? "sawtooth" : "square";
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(Math.max(28, freq * 0.48), now + 1.45);
            gain.gain.setValueAtTime(idx < 2 ? 0.14 : 0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 1.55);
        });
    } catch (e) {}
}

const chestStatusMsg = document.getElementById("chestStatusMsg");
const horrorFlashOverlay = document.getElementById("horrorFlashOverlay");
let horrorFlashTimer = null;

function hideHorrorFlash() {
    if (horrorFlashTimer) {
        clearTimeout(horrorFlashTimer);
        horrorFlashTimer = null;
    }
    if (horrorFlashOverlay) horrorFlashOverlay.classList.add("hidden");
}

if (horrorFlashOverlay) {
    horrorFlashOverlay.addEventListener("click", hideHorrorFlash);
}

document.querySelectorAll("[data-chest-id]").forEach(chestBtn => {
    chestBtn.addEventListener("click", () => {
        const chestId = chestBtn.dataset.chestId;
        if (chestId === "3") {
            if (chestStatusMsg) {
                chestStatusMsg.textContent = "👁️ Próximamente...";
                chestStatusMsg.classList.remove("hidden");
            }
            playScaryHorrorSound();
            if (horrorFlashOverlay) {
                horrorFlashOverlay.classList.remove("hidden");
                if (horrorFlashTimer) clearTimeout(horrorFlashTimer);
                horrorFlashTimer = setTimeout(hideHorrorFlash, 2400);
            }
        } else {
            if (chestStatusMsg) {
                chestStatusMsg.textContent = "⏳ Próximamente...";
                chestStatusMsg.classList.remove("hidden");
            }
            playChime(["E4", "B4"]);
        }
    });
});
