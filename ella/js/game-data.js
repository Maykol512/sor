// ==========================================
// 2.2 SPRITES PIXEL ART ESTILO ATARI Y MAPAS DE LOS 5 ESCENARIOS
// ==========================================
const ATARI_PALETTE = {
    R: "#ef4444", // Rojo Foxy / Baby / Corazón
    P: "#f472b6", // Rosa Lirio / Compañero / Chica Cupcake
    W: "#ffffff", // Blanco Ojos / Puppet
    Y: "#fde047", // Amarillo Chica / Golden Freddy / Spring Bonnie
    O: "#f97316", // Naranja
    G: "#4ade80", // Verde Exploradora
    C: "#38bdf8", // Azul Toy Bonnie / Helado
    B: "#3b82f6", // Azul Bonnie
    S: "#fcd34d", // Piel / Dorado
    N: "#78350f", // Marrón Freddy / Cabello
    K: "#9ca3af", // Gris Compañero / Metal
    M: "#a855f7", // Morado Shadow / Hombre Morado
    D: "#111827"  // Negro / Sombras
};

const ATARI_SPRITES = {
    // Sprite Atari de La Niña Exploradora (mujer: lazo rosado, cabello largo con coletas, blusa y falda de exploradora)
    explorerFrame1: [
        "...PPPPP...",
        "..PNNNNNP..",
        ".NNSwSwSNN.",
        "NN.SSSSS.NN",
        "NN..PPP..NN",
        ".SGGGGGGGS.",
        "..GGGGGGG..",
        ".PPPPPPPPP.",
        "..BBBBBBB..",
        "..NN...NN..",
        ".NNN...NNN."
    ],
    explorerFrame2: [
        "...PPPPP...",
        "..PNNNNNP..",
        ".NNSwSwSNN.",
        "NN.SSSSS.NN",
        "NN..PPP..NN",
        ".SGGGGGGGS.",
        "..GGGGGGG..",
        ".PPPPPPPPP.",
        "..BBBBBBB..",
        "...NN.NN...",
        "..NNN.NNN.."
    ],
    // Personaje final (hombre: polera azul rey, detalles celestes y pantalón oscuro)
    companion: [
        "KK.KKKK.KK",
        "KKKKKKKKKK",
        ".KDKWWKDK.",
        "..KKDDKK..",
        "..BBBBBB..",
        ".BBCBBCBB.",
        ".BBBBBBBB.",
        "..DDDDDD..",
        "..DD..DD..",
        "..NN..NN.."
    ],
    freddy: [
        "..DDDD..",
        "BBDDDD..BB",
        "BBBBBBBBBB",
        ".BBWBBWBB.",
        ".BBBDDBBB.",
        "...DDDD...",
        ".BBBBBBBB.",
        "BBBBBBBBBB",
        ".BB....BB.",
        ".BB....BB."
    ],
    bonnie: [
        ".BB....BB.",
        ".BB....BB.",
        ".BBBBBBBB.",
        ".BBWBBWBB.",
        ".BBBDDBBB.",
        "..BBRRBB..",
        ".BBBBBBBB.",
        "BBBBBBBBBB",
        ".BB....BB."
    ],
    chica: [
        "...YYYY...",
        ".YYYYYYYY.",
        ".YYWYYWYY.",
        "..YYOOYY..",
        ".YYYYYYYY.",
        "YYWWWWWWYY",
        ".YYYYYYYY.",
        "..OO..OO..",
        "..OO..OO.."
    ],
    foxy: [
        "RR..RR..RR",
        ".RRRRRRRR.",
        ".RRWRRDRR.",
        "..RRRRRR..",
        "..DDDDDD..",
        ".RRRRRRRR.",
        "RRRR..RRRR",
        ".NN....NN.",
        ".KK....KK."
    ],
    circusBaby: [
        "RR.RRRR.RR",
        "RRRRRRRRRR",
        ".WWGWWGWW.",
        ".WWWRRWWW.",
        "..RRRRRR..",
        ".RRRRRRRR.",
        "WWWRRRRWWW",
        "..RR..RR..",
        "..RR..RR.."
    ],
    puppet: [
        "..WWWW..",
        ".WDWWWD.",
        ".WMPPMW.",
        "..WWWW..",
        "...DD...",
        ".DWWWWWD",
        "...DD...",
        "..D..D..",
        "..W..W.."
    ],
    springBonnie: [
        ".YY....YY.",
        ".YY....YY.",
        ".YY.YY.YY.",
        ".YYYYYYYY.",
        ".YYMYYMYY.",
        ".YYYDDYYY.",
        "..YYMMYY..",
        ".YYYYYYYY.",
        "YYYYYYYYYY",
        ".YY....YY."
    ],
    heart: [
        ".RR..RR.",
        "RRRRRRRR",
        "RRRRRRRR",
        ".RRRRRR.",
        "..RRRR..",
        "...RR..."
    ],
    lily: [
        "...PP...",
        ".P.PP.P.",
        "PPPPPPPP",
        ".PPYYPP.",
        "...GG...",
        "..GGGG..",
        "...GG..."
    ],
    food: [
        "...RR...",
        "..WWWW..",
        ".CCCCCC.",
        ".PPPPPP.",
        "..YYYY..",
        "..YYYY..",
        "...YY..."
    ],
    giftBox: [
        "..Y..Y..",
        ".YYYYYY.",
        "RRRRRRRR",
        "RRYRRYRR",
        "YYYYYYYY",
        "RRYRRYRR",
        "RRRRRRRR"
    ]
};

function drawPixelMatrix(ctx2d, matrix, centerX, centerY, scale = 3, overrides = {}, flipX = false) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const startX = Math.floor(centerX - (cols * scale) / 2);
    const startY = Math.floor(centerY - (rows * scale) / 2);

    for (let r = 0; r < rows; r++) {
        const rowStr = matrix[r];
        for (let c = 0; c < cols; c++) {
            const ch = rowStr[flipX ? cols - 1 - c : c];
            if (ch === ".") continue;
            ctx2d.fillStyle = overrides[ch] || ATARI_PALETTE[ch] || "#ffffff";
            ctx2d.fillRect(startX + c * scale, startY + r * scale, scale, scale);
        }
    }
}

// ==========================================
// 2.3 DISEÑO DE LOS 5 ESCENARIOS AMPLIOS (1200x820) CON CÁMARA 2D
// ==========================================
const WORLD_W = 1200;
const WORLD_H = 820;
const VIEW_W = 640;
const VIEW_H = 400;

const LEVEL_BLUEPRINTS = [
    // ==========================================
    // NIVEL 1: LA FIESTA ABANDONADA (Dificultad: Fácil - 2 enemigos lentos)
    // ==========================================
    {
        level: 1,
        name: "NIVEL 1",
        subtitle: "",
        bgColor: "#070312",
        floorGridColor: "rgba(236, 72, 153, 0.06)",
        borderColor: "#f59e0b",
        theme: "abandonedParty",
        spawnFromPrev: { x: 95, y: 410 },
        spawnFromNext: { x: 1080, y: 410 },
        prevDoor: null,
        nextDoor: { x: 1145, y: 410, label: "" },
        secretZoneRect: { x: 420, y: 35, w: 340, h: 150, label: "" },
        obstacles: [
            // Muros divisores con pasillos para habitaciones superiores e inferiores
            { x: 380, y: 200, w: 120, h: 26, kind: "wall", label: "" },
            { x: 660, y: 200, w: 140, h: 26, kind: "wall", label: "" },
            // Mesas de fiesta con pasteles y regalos
            { x: 210, y: 270, w: 120, h: 56, kind: "partyTable", label: "MESA DE PASTEL" },
            { x: 210, y: 510, w: 120, h: 56, kind: "partyTable", label: "MESA DE REGALOS" },
            { x: 540, y: 380, w: 130, h: 64, kind: "partyTable", label: "BANQUETE CENTRAL" },
            { x: 840, y: 260, w: 115, h: 56, kind: "stageSpeaker", label: "ESCENARIO FIESTA" },
            { x: 840, y: 520, w: 115, h: 56, kind: "partyTable", label: "MESA DULCES" }
        ],
        hideSpots: [
            { x: 140, y: 170, kind: "ballPit", label: "PISCINA PELOTAS" },
            { x: 365, y: 310, kind: "tableCloth", label: "DEBAJO DE MESA" },
            { x: 580, y: 95, kind: "closet", label: "ARMARIO SECRETO" },
            { x: 490, y: 540, kind: "giftBoxHide", label: "CAJA DE REGALO" },
            { x: 780, y: 395, kind: "tableCloth", label: "DEBAJO DE MESA" },
            { x: 1010, y: 210, kind: "closet", label: "ARMARIO FIESTA" },
            { x: 1010, y: 630, kind: "ballPit", label: "CAJA GRANDE" }
        ],
        props: [
            { x: 180, y: 410, r: 11, color: "#f43f5e", kind: "balloon" },
            { x: 450, y: 350, r: 11, color: "#38bdf8", kind: "balloon" },
            { x: 720, y: 480, r: 11, color: "#facc15", kind: "balloon" },
            { x: 930, y: 400, r: 11, color: "#a855f7", kind: "chair" }
        ],
        items: [
            { id: "l1_h1", x: 260, y: 130, kind: "heart" },
            { id: "l1_h2", x: 590, y: 95, kind: "heart" }, // En habitación secreta
            { id: "l1_h3", x: 960, y: 140, kind: "heart" },
            { id: "l1_f1", x: 260, y: 690, kind: "lily" },
            { id: "l1_f2", x: 610, y: 670, kind: "lily" },
            { id: "l1_m1", x: 470, y: 410, kind: "food" },
            { id: "l1_m2", x: 960, y: 680, kind: "food" }
        ],
        enemies: [
            {
                name: "FREDDY",
                spriteKey: "freddy",
                color: "#b45309",
                x: 720,
                y: 280,
                baseSpeed: 0.76,
                chaseMultiplier: 1.08,
                sightRange: 175,
                sightAngle: 0.52,
                hearingRange: 110,
                seekInterval: 310,
                seekAccuracy: 240,
                patrolPoints: [
                    { x: 260, y: 180 },
                    { x: 760, y: 260 },
                    { x: 760, y: 650 },
                    { x: 280, y: 650 }
                ]
            },
            {
                name: "TOY BONNIE",
                spriteKey: "bonnie",
                color: "#38bdf8",
                x: 980,
                y: 540,
                baseSpeed: 0.80,
                chaseMultiplier: 1.10,
                sightRange: 180,
                sightAngle: 0.52,
                hearingRange: 115,
                seekInterval: 290,
                seekAccuracy: 230,
                patrolPoints: [
                    { x: 520, y: 150 },
                    { x: 1050, y: 220 },
                    { x: 1050, y: 670 },
                    { x: 520, y: 670 }
                ]
            }
        ]
    },

    // ==========================================
    // NIVEL 2: EL RESTAURANTE ABANDONADO (Dificultad: Fácil-Intermedia)
    // ==========================================
    {
        level: 2,
        name: "NIVEL 2",
        subtitle: "",
        bgColor: "#040814",
        floorGridColor: "rgba(56, 189, 248, 0.07)",
        borderColor: "#3b82f6",
        theme: "abandonedRestaurant",
        spawnFromPrev: { x: 95, y: 410 },
        spawnFromNext: { x: 1080, y: 410 },
        prevDoor: { x: 45, y: 410, label: "" },
        nextDoor: { x: 1145, y: 410, label: "" },
        secretZoneRect: { x: 430, y: 640, w: 350, h: 145, label: "" },
        obstacles: [
            { x: 200, y: 190, w: 130, h: 55, kind: "pizzaOven", label: "HORNO INDUSTRIAL" },
            { x: 200, y: 540, w: 130, h: 55, kind: "partyTable", label: "COMEDOR SUR" },
            { x: 490, y: 250, w: 150, h: 55, kind: "fridge", label: "REFRIGERADORES" },
            { x: 520, y: 460, w: 140, h: 55, kind: "pizzaOven", label: "ISLA DE COCINA" },
            { x: 830, y: 220, w: 130, h: 55, kind: "shelf", label: "ESTANTERÍA ALMACÉN" },
            { x: 830, y: 530, w: 130, h: 55, kind: "shelf", label: "ESTANTERÍA CAJAS" },
            // Muros del almacén secreto inferior
            { x: 410, y: 615, w: 120, h: 22, kind: "wall", label: "" },
            { x: 670, y: 615, w: 120, h: 22, kind: "wall", label: "" }
        ],
        hideSpots: [
            { x: 150, y: 310, kind: "tableCloth", label: "BAJO MESA COMEDOR" },
            { x: 380, y: 140, kind: "closet", label: "ARMARIO COCINA" },
            { x: 430, y: 380, kind: "giftBoxHide", label: "DETRÁS DE CAJAS" },
            { x: 595, y: 720, kind: "closet", label: "CÁMARA SECRETA" },
            { x: 760, y: 350, kind: "tableCloth", label: "BAJO MOSTRADOR" },
            { x: 1015, y: 190, kind: "closet", label: "ARMARIO DESPENSA" },
            { x: 1015, y: 640, kind: "giftBoxHide", label: "CAJAS ALMACÉN" }
        ],
        props: [
            { x: 290, y: 400, r: 11, color: "#fb923c", kind: "pizzaBox" },
            { x: 620, y: 360, r: 11, color: "#38bdf8", kind: "chair" },
            { x: 750, y: 500, r: 11, color: "#facc15", kind: "pizzaBox" },
            { x: 950, y: 390, r: 11, color: "#f43f5e", kind: "chair" }
        ],
        items: [
            { id: "l2_h1", x: 170, y: 105, kind: "heart" },
            { id: "l2_h2", x: 590, y: 120, kind: "heart" },
            { id: "l2_h3", x: 1020, y: 115, kind: "heart" },
            { id: "l2_f1", x: 360, y: 530, kind: "lily" },
            { id: "l2_f2", x: 595, y: 705, kind: "lily" }, // En almacén secreto
            { id: "l2_m1", x: 690, y: 260, kind: "food" },
            { id: "l2_m2", x: 920, y: 690, kind: "food" },
            { id: "l2_m3", x: 170, y: 700, kind: "food" }
        ],
        enemies: [
            {
                name: "CHICA",
                spriteKey: "chica",
                color: "#facc15",
                x: 680,
                y: 180,
                baseSpeed: 1.05,
                chaseMultiplier: 1.16,
                sightRange: 215,
                sightAngle: 0.60,
                hearingRange: 155,
                seekInterval: 220,
                seekAccuracy: 175,
                patrolPoints: [
                    { x: 240, y: 140 },
                    { x: 760, y: 150 },
                    { x: 760, y: 430 },
                    { x: 260, y: 440 }
                ]
            },
            {
                name: "WITHERED BONNIE",
                spriteKey: "bonnie",
                color: "#6366f1",
                x: 960,
                y: 600,
                baseSpeed: 1.10,
                chaseMultiplier: 1.18,
                sightRange: 225,
                sightAngle: 0.62,
                hearingRange: 165,
                seekInterval: 205,
                seekAccuracy: 165,
                patrolPoints: [
                    { x: 380, y: 660 },
                    { x: 1040, y: 650 },
                    { x: 1040, y: 220 },
                    { x: 580, y: 260 }
                ]
            }
        ]
    },

    // ==========================================
    // NIVEL 3: EL PARQUE DE DIVERSIONES (Dificultad: Intermedia)
    // ==========================================
    {
        level: 3,
        name: "NIVEL 3",
        subtitle: "",
        bgColor: "#120411",
        floorGridColor: "rgba(244, 114, 182, 0.06)",
        borderColor: "#ec4899",
        theme: "amusementPark",
        spawnFromPrev: { x: 95, y: 410 },
        spawnFromNext: { x: 1080, y: 410 },
        prevDoor: { x: 45, y: 410, label: "" },
        nextDoor: { x: 1145, y: 410, label: "" },
        secretZoneRect: { x: 430, y: 35, w: 340, h: 140, label: "" },
        obstacles: [
            { x: 220, y: 210, w: 125, h: 75, kind: "carousel", label: "CARRUSEL NORTE" },
            { x: 220, y: 520, w: 125, h: 65, kind: "foodStand", label: "PUESTO ALGODÓN" },
            { x: 535, y: 355, w: 135, h: 90, kind: "carousel", label: "RUEDA FORTUNA" },
            { x: 840, y: 210, w: 125, h: 65, kind: "foodStand", label: "PUESTO HELADOS" },
            { x: 840, y: 520, w: 125, h: 75, kind: "arcade", label: "ATRACCIÓN LASER" },
            { x: 415, y: 180, w: 115, h: 22, kind: "wall", label: "" },
            { x: 670, y: 180, w: 115, h: 22, kind: "wall", label: "" }
        ],
        hideSpots: [
            { x: 145, y: 150, kind: "boothHide", label: "DETRÁS DE TAQUILLA" },
            { x: 390, y: 340, kind: "curtainBooth", label: "CARPA DE FERIA" },
            { x: 595, y: 95, kind: "closet", label: "CAMERINO SECRETO" },
            { x: 400, y: 650, kind: "boothHide", label: "DETRÁS DE PUESTO" },
            { x: 760, y: 410, kind: "curtainBooth", label: "ATRACCIÓN CORTINA" },
            { x: 1020, y: 170, kind: "boothHide", label: "ESTRUCTURA FERIA" },
            { x: 1020, y: 650, kind: "ballPit", label: "PISCINA DEL PARQUE" }
        ],
        props: [
            { x: 190, y: 410, r: 11, color: "#ec4899", kind: "balloon" },
            { x: 480, y: 480, r: 11, color: "#fde047", kind: "balloon" },
            { x: 740, y: 290, r: 11, color: "#38bdf8", kind: "balloon" },
            { x: 960, y: 420, r: 11, color: "#4ade80", kind: "chair" }
        ],
        items: [
            { id: "l3_h1", x: 175, y: 95, kind: "heart" },
            { id: "l3_h2", x: 560, y: 95, kind: "heart" },
            { id: "l3_h3", x: 990, y: 95, kind: "heart" },
            { id: "l3_f1", x: 280, y: 410, kind: "lily" },
            { id: "l3_f2", x: 600, y: 690, kind: "lily" },
            { id: "l3_f3", x: 990, y: 710, kind: "lily" },
            { id: "l3_m1", x: 640, y: 95, kind: "food" },
            { id: "l3_m2", x: 180, y: 710, kind: "food" },
            { id: "l3_m3", x: 790, y: 590, kind: "food" }
        ],
        enemies: [
            {
                name: "FOXY",
                spriteKey: "foxy",
                color: "#ef4444",
                x: 690,
                y: 250,
                baseSpeed: 1.38,
                chaseMultiplier: 1.24,
                sightRange: 255,
                sightAngle: 0.68,
                hearingRange: 210,
                seekInterval: 155,
                seekAccuracy: 125,
                patrolPoints: [
                    { x: 220, y: 140 },
                    { x: 790, y: 250 },
                    { x: 790, y: 680 },
                    { x: 250, y: 660 }
                ]
            },
            {
                name: "CIRCUS BABY",
                spriteKey: "circusBaby",
                color: "#f43f5e",
                x: 980,
                y: 520,
                baseSpeed: 1.34,
                chaseMultiplier: 1.22,
                sightRange: 250,
                sightAngle: 0.68,
                hearingRange: 200,
                seekInterval: 165,
                seekAccuracy: 130,
                patrolPoints: [
                    { x: 520, y: 120 },
                    { x: 1050, y: 140 },
                    { x: 1050, y: 690 },
                    { x: 520, y: 680 }
                ]
            }
        ]
    },

    // ==========================================
    // NIVEL 4: EL ALMACÉN DE LOS SECRETOS (Dificultad: Difícil + LA CAJA ESPECIAL DOOM)
    // ==========================================
    {
        level: 4,
        name: "NIVEL 4",
        subtitle: "",
        bgColor: "#06030f",
        floorGridColor: "rgba(168, 85, 247, 0.07)",
        borderColor: "#a855f7",
        theme: "secretWarehouse",
        hasMysteryBox: true,
        mysteryBoxPos: { x: 600, y: 105 },
        spawnFromPrev: { x: 95, y: 410 },
        spawnFromNext: { x: 1080, y: 410 },
        prevDoor: { x: 45, y: 410, label: "" },
        nextDoor: { x: 1145, y: 410, label: "" },
        secretZoneRect: { x: 420, y: 35, w: 360, h: 155, label: "" },
        obstacles: [
            { x: 410, y: 195, w: 125, h: 24, kind: "wall", label: "" },
            { x: 665, y: 195, w: 125, h: 24, kind: "wall", label: "" },
            { x: 200, y: 210, w: 125, h: 60, kind: "shelf", label: "ESTANTERÍA ANTIGUA 1" },
            { x: 200, y: 520, w: 125, h: 60, kind: "arcade", label: "MÁQUINA GENERADOR" },
            { x: 535, y: 390, w: 130, h: 65, kind: "arcade", label: "CONSOLA ANTIGUA" },
            { x: 840, y: 210, w: 125, h: 60, kind: "shelf", label: "CAJAS SELLADAS" },
            { x: 840, y: 520, w: 125, h: 60, kind: "shelf", label: "ARCHIVOS SECRETOS" }
        ],
        hideSpots: [
            { x: 140, y: 150, kind: "closet", label: "ARMARIO METAL" },
            { x: 375, y: 340, kind: "giftBoxHide", label: "CAJAS APILADAS" },
            { x: 465, y: 95, kind: "closet", label: "CÁPSULA BÓVEDA" },
            { x: 465, y: 650, kind: "tableCloth", label: "MESA ARCHIVOS" },
            { x: 760, y: 350, kind: "closet", label: "ARMARIO PASILLO" },
            { x: 1020, y: 180, kind: "giftBoxHide", label: "CONTENEDOR" },
            { x: 1020, y: 640, kind: "closet", label: "REFUGIO SUR" }
        ],
        props: [
            { x: 290, y: 400, r: 11, color: "#a855f7", kind: "pizzaBox" },
            { x: 600, y: 540, r: 11, color: "#fde047", kind: "chair" },
            { x: 790, y: 460, r: 11, color: "#38bdf8", kind: "pizzaBox" }
        ],
        items: [
            { id: "l4_h1", x: 165, y: 90, kind: "heart" },
            { id: "l4_h2", x: 720, y: 95, kind: "heart" },
            { id: "l4_h3", x: 1030, y: 100, kind: "heart" },
            { id: "l4_f1", x: 165, y: 710, kind: "lily" },
            { id: "l4_f2", x: 600, y: 700, kind: "lily" },
            { id: "l4_f3", x: 1030, y: 710, kind: "lily" },
            { id: "l4_m1", x: 360, y: 480, kind: "food" },
            { id: "l4_m2", x: 820, y: 390, kind: "food" }
        ],
        enemies: [
            {
                name: "PUPPET",
                spriteKey: "puppet",
                color: "#ffffff",
                x: 460,
                y: 280,
                baseSpeed: 1.64,
                chaseMultiplier: 1.26,
                sightRange: 280,
                sightAngle: 0.76,
                hearingRange: 250,
                seekInterval: 120,
                seekAccuracy: 90,
                patrolPoints: [
                    { x: 200, y: 140 },
                    { x: 600, y: 240 },
                    { x: 600, y: 670 },
                    { x: 220, y: 660 }
                ]
            },
            {
                name: "GOLDEN FREDDY",
                spriteKey: "freddy",
                color: "#fde047",
                x: 820,
                y: 320,
                baseSpeed: 1.70,
                chaseMultiplier: 1.28,
                sightRange: 290,
                sightAngle: 0.78,
                hearingRange: 260,
                seekInterval: 115,
                seekAccuracy: 85,
                patrolPoints: [
                    { x: 680, y: 140 },
                    { x: 1040, y: 240 },
                    { x: 1040, y: 680 },
                    { x: 680, y: 660 }
                ]
            },
            {
                name: "SHADOW FREDDY",
                spriteKey: "freddy",
                color: "#a855f7",
                x: 600,
                y: 660,
                baseSpeed: 1.62,
                chaseMultiplier: 1.25,
                sightRange: 275,
                sightAngle: 0.75,
                hearingRange: 245,
                seekInterval: 125,
                seekAccuracy: 95,
                patrolPoints: [
                    { x: 180, y: 680 },
                    { x: 600, y: 660 },
                    { x: 1020, y: 660 },
                    { x: 600, y: 290 }
                ]
            }
        ]
    },

    // ==========================================
    // NIVEL 5: EL ENCUENTRO FINAL (SOLO APARECE SPRING BONNIE)
    // ==========================================
    {
        level: 5,
        name: "NIVEL 5",
        subtitle: "",
        bgColor: "#0d0702",
        floorGridColor: "rgba(234, 179, 8, 0.08)",
        borderColor: "#eab308",
        theme: "finalSanctuary",
        hasCompanion: true,
        companionPos: { x: 1060, y: 410 },
        spawnFromPrev: { x: 95, y: 410 },
        spawnFromNext: { x: 95, y: 410 },
        prevDoor: { x: 45, y: 410, label: "" },
        nextDoor: null,
        secretZoneRect: { x: 940, y: 260, w: 220, h: 300, label: "" },
        obstacles: [
            { x: 230, y: 190, w: 130, h: 65, kind: "arcade", label: "MÁQUINA MAESTRA I" },
            { x: 230, y: 540, w: 130, h: 65, kind: "arcade", label: "MÁQUINA MAESTRA II" },
            { x: 540, y: 260, w: 140, h: 65, kind: "arcade", label: "NÚCLEO CENTRAL N" },
            { x: 540, y: 490, w: 140, h: 65, kind: "arcade", label: "NÚCLEO CENTRAL S" },
            { x: 820, y: 180, w: 110, h: 65, kind: "arcade", label: "TORRE DE CONTROL 1" },
            { x: 820, y: 560, w: 110, h: 65, kind: "arcade", label: "TORRE DE CONTROL 2" }
        ],
        hideSpots: [
            { x: 150, y: 290, kind: "ballPit", label: "PISCINA DORADA" },
            { x: 150, y: 530, kind: "closet", label: "CÁPSULA OESTE" },
            { x: 430, y: 150, kind: "closet", label: "ARMARIO BLINDADO" },
            { x: 430, y: 410, kind: "tableCloth", label: "CONSOLA CUBIERTA" },
            { x: 430, y: 670, kind: "giftBoxHide", label: "CAJA DE ENERGÍA" },
            { x: 750, y: 410, kind: "closet", label: "CÁPSULA CENTRAL" },
            { x: 900, y: 310, kind: "ballPit", label: "REFUGIO FINAL N" },
            { x: 900, y: 510, kind: "ballPit", label: "REFUGIO FINAL S" }
        ],
        props: [
            { x: 310, y: 410, r: 11, color: "#eab308", kind: "chair" },
            { x: 610, y: 410, r: 11, color: "#f472b6", kind: "balloon" },
            { x: 840, y: 410, r: 11, color: "#38bdf8", kind: "chair" }
        ],
        items: [
            { id: "l5_h1", x: 190, y: 100, kind: "heart" },
            { id: "l5_h2", x: 610, y: 110, kind: "heart" },
            { id: "l5_h3", x: 950, y: 120, kind: "heart" },
            { id: "l5_f1", x: 190, y: 710, kind: "lily" },
            { id: "l5_f2", x: 610, y: 710, kind: "lily" },
            { id: "l5_m1", x: 490, y: 410, kind: "food" },
            { id: "l5_m2", x: 950, y: 700, kind: "food" }
        ],
        // REGLA OBLIGATORIA: En el Nivel 5 SOLAMENTE aparece SPRING BONNIE
        enemies: [
            {
                name: "SPRING BONNIE",
                spriteKey: "springBonnie",
                color: "#eab308",
                x: 780,
                y: 410,
                baseSpeed: 1.98,
                chaseMultiplier: 1.35,
                sightRange: 335,
                sightAngle: 0.88,
                hearingRange: 310,
                seekInterval: 80,
                seekAccuracy: 60,
                isSpringBonnie: true,
                patrolPoints: [
                    { x: 320, y: 140 },
                    { x: 880, y: 160 },
                    { x: 930, y: 410 },
                    { x: 880, y: 680 },
                    { x: 320, y: 680 },
                    { x: 260, y: 410 }
                ]
            }
        ]
    }
];
