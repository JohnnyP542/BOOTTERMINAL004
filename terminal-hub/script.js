/* typing function */
function typeLine(text, speed) {
    return new Promise(resolve => {
        let i = 0;

        function type() {
            if (i < text.length) {
                $("#boot").append(text.charAt(i));
                i++;
                setTimeout(type, speed);
            } else {
                $("#boot").append("\n");
                resolve();
            }
        }

        type();
    });
}

/* boot phase */
async function bootSequence() {
    await typeLine("INITIALIZING SYSTEM...", 30);
    await typeLine("LOADING KERNEL MODULES...", 25);
    await typeLine("CHECKING MEMORY...", 20);
    await typeLine("MEMORY OK", 20);
    await typeLine("CONNECTING TO GAME DATABASE...", 20);
    await typeLine("ACCESS GRANTED", 20);
    await typeLine("STARTING TERMINAL UI...", 20);

    setTimeout(() => {
        $("#boot").fadeOut(500, function () {
            $("#main").fadeIn(500);
            $(".menu").css("display", "flex");
        });
    }, 600);
}

/* simple typing for game text */
function typeGame(text) {
    let i = 0;
    $(".typing").text("");

    function type() {
        if (i < text.length) {
            $(".typing").append(text.charAt(i));
            i++;
            setTimeout(type, 20);
        }
    }

    type();
}
/* README WINDOW */
function buildReadmeButton(gameId) {
    return `<button class="readme-btn" data-readme="${gameId}">README</button>`;
}

function getReadmeContent(gameId) {
    if (gameId === 1) {
        return `
            <div class="readme-box">
                <h3>_aimtrainer README</h3>
                <p><strong>PURPOSE:</strong> This game is a reflex and mouse accuracy challenge for FPS enjoyers. The player must click ten targets as quickly as possible to record your score.</p>
                <p><strong>CONTROLS:</strong> Use the mouse to click the glowing targets. Press START to begin. The game tracks completion time and score.</p>
                <p><strong>COPYRIGHT:</strong> Game design, code, and visual styling created for this project by Johnathan Peirce, 2026. Built as an original browser terminal mini game using HTML, CSS, JavaScript, and jQuery.</p>
            </div>
        `;
    }

    if (gameId === 2) {
        return `
            <div class="readme-box">
                <h3>r1c0chet README</h3>
                <p><strong>PURPOSE:</strong> This game is a physics based puzzle challenge where the player launches an energy core and uses rebounds to reach the relay goal while navigating a series of obstacles.</p>
                <p><strong>CONTROLS:</strong> Move the mouse to aim the guiding arrow. Click once to launch the core. Use START to begin, NEXT LEVEL to continue, and RESTART to reset the current run.</p>
                <p><strong>COPYRIGHT:</strong> Game design, code, and visual styling created for this project by Johnathan Peirce, 2026. Built as an original browser terminal mini game using HTML5 canvas, CSS, JavaScript, and jQuery.</p>
            </div>
        `;
    }

    if (gameId === 3) {
        return `
            <div class="readme-box">
                <h3>\`caT@comB5~ README</h3>
                <p><strong>PURPOSE:</strong> This game is a maze exploration game where the player must collect gold cells, locate the key, unlock the door, and reach the exit while navigating in a fog of war across five levels.</p>
                <p><strong>CONTROLS:</strong> Use WASD or the Arrow Keys to move. Press START to begin, NEXT LEVEL to advance, and RESTART to reset the level.</p>
                <p><strong>COPYRIGHT:</strong> Game design, code, and visual styling created for this project by Johnathan Peirce, 2026. Built as an original browser terminal mini game using HTML5 canvas, CSS, JavaScript, and jQuery.</p>
            </div>
        `;
    }

    return "";
}

function attachReadmeHandler(gameId) {
    $(".readme-btn").off("click").on("click", function () {
        const targetGame = $(this).data("readme");
        if (targetGame !== gameId) return;

        const existing = $(".readme-box");
        if (existing.length) {
            existing.remove();
            return;
        }

       $(".typing").append(getReadmeContent(gameId));
    });
}

/* ----------------- GAME 2 VARIABLES ----------------- */
let ricochetAnimationId = null;
let ricochetCanvas = null;
let ricochetCtx = null;
let ricochetClickHandler = null;
let ricochetMouseMoveHandler = null;
let ricochetMouseLeaveHandler = null;
let ricochetGameRunning = false;
let ricochetLaunched = false;
let ricochetCurrentLevel = 0;
let ricochetCore = null;
let ricochetGoal = null;
let ricochetObstacles = [];
let ricochetJustScored = false;
let ricochetAimPoint = null;

const ricochetMaxVelocity = 6.5;
const ricochetArrowLength = 70;

const ricochetLevels = [
    {
        core: { x: 30, y: 270, radius: 15 },
        goal: { x: 350, y: 30, radius: 20 },
        obstacles: [
            { x: 140, y: 70, width: 20, height: 160 },
            { x: 220, y: 140, width: 110, height: 20 }
        ]
    },
    {
        core: { x: 35, y: 35, radius: 15 },
        goal: { x: 345, y: 260, radius: 20 },
        obstacles: [
            { x: 90, y: 60, width: 20, height: 190 },
            { x: 170, y: 0, width: 20, height: 180 },
            { x: 250, y: 120, width: 20, height: 180 }
        ]
    },
    {
        core: { x: 30, y: 270, radius: 15 },
        goal: { x: 350, y: 30, radius: 20 },
        obstacles: [
            { x: 70, y: 110, width: 100, height: 20 },
            { x: 150, y: 180, width: 20, height: 120 },
            { x: 220, y: 0, width: 20, height: 140 },
            { x: 270, y: 120, width: 90, height: 20 },
            { x: 300, y: 180, width: 20, height: 90 }
        ]
    }
];

/* ----------------- GAME 3 VARIABLES ----------------- */
let catGameLoopRunning = false;
let catAnimationId = null;
let catKeys = {};
let catMoveCooldown = 0;

const catTileSize = 32;
const catVisionRadius = 2;

let catCurrentLevel = 0;
let catScore = 0;
let catTotalGold = 0;
let catLevelGold = 0;
let catGameWon = false;

let catPlayer = { x: 1, y: 1, hasKey: false };
let catMap = [];
let catKey = null;
let catDoor = null;
let catExit = null;
let catGold = [];
let catVisited = [];

const catLevels = [
    [
        "###############",
        "#P....G....#..#",
        "#.#####.##.#..#",
        "#.....#....#..#",
        "#####.####.#.##",
        "#........#.#..#",
        "#.#.####.#.##.#",
        "#.#....#.#....#",
        "#.##.#.#.######",
        "#....K.#...D.E#",
        "###############"
    ],
    [
        "#################",
        "#P....#...G.....#",
        "#.###.#.#####.#.#",
        "#...#.#.....#.#.#",
        "###.#.#####.#.#.#",
        "#...#.....#.#...#",
        "#.#######.#.###.#",
        "#.....G.#.#...#.#",
        "#####.#.#.###.#.#",
        "#...#.#.#...#.#.#",
        "#.#.#.#.###.#.#.#",
        "#G#...#..K#..D#E#",
        "#################"
    ],
    [
        "###################",
        "#P..#.....G...#...#",
        "#.#.#.#######.#.#.#",
        "#.#.#.......#.#.#.#",
        "#.#.#######.#.#.#.#",
        "#.#.....#...#...#.#",
        "#.#####.#.#######.#",
        "#...G.#.#.#.......#",
        "###.#.#.#.#.#####.#",
        "#...#.#.#.#.#.....#",
        "#.###.#.#.#.#.###.#",
        "#.....#...#.#.#...#",
        "#.#########.#.#.###",
        "#....K......#..D.E#",
        "###################"
    ],
    [
        "#####################",
        "#P....#.......G....D#",
        "#.###.#.###########.#",
        "#...#.#...........#.#",
        "###.#.###.#######.#.#",
        "#...#.....#....G#.#.#",
        "#.#######.#.#####.#.#",
        "#.....G.#.#.#..G#.#.#",
        "#####.#.#.#.#.###.#.#",
        "#...#.#.#.#.#.....#.#",
        "#.#.#.#.#.#.#######.#",
        "#.#...#.#.#.........#",
        "#.#####.#.#########.#",
        "#.....#.#....K....#.#",
        "#.###.#.#######.#.#.#",
        "#...#...........#.#E#",
        "#####################"
    ],
    [
        "#######################",
        "#P....#..D.....G......#",
        "#.###.#.#############G#",
        "#...#.#.#G..........#G#",
        "###.#.#.###########.#G#",
        "#...#.#.....#.....#.#G#",
        "#.###.#####.#.###.#.#G#",
        "#...#.....#.#...#.#.#G#",
        "###.#####.#.###.#.#.#G#",
        "#...#...#.#.#...#.#.#G#",
        "#.###.#.#.#.#.###.#.#G#",
        "#.#...#.#.#.#.#...#.#G#",
        "#.#.###.#.#.#.#.###.#G#",
        "#.#...#.#.#.#.#...#.#G#",
        "#.###.#.#.#.#.###.#.#G#",
        "#...#...#...#..K..#.#G#",
        "###.###########.###.#.#",
        "#....G..............#E#",
        "#######################"
    ]
];

/* ----------------- GAME 3 FUNCTIONS ----------------- */
function catLoadLevel(levelIndex) {
    catMap = catLevels[levelIndex].map(row => row.split(""));
    catPlayer.hasKey = false;
    catLevelGold = 0;
    catKey = null;
    catDoor = null;
    catExit = null;
    catGold = [];
    catVisited = [];

    for (let y = 0; y < catMap.length; y++) {
        catVisited[y] = [];
        for (let x = 0; x < catMap[y].length; x++) {
            catVisited[y][x] = false;
        }
    }

    for (let y = 0; y < catMap.length; y++) {
        for (let x = 0; x < catMap[y].length; x++) {
            const cell = catMap[y][x];

            if (cell === "P") {
                catPlayer.x = x;
                catPlayer.y = y;
                catMap[y][x] = ".";
            } else if (cell === "K") {
                catKey = { x, y };
                catMap[y][x] = ".";
            } else if (cell === "D") {
                catDoor = { x, y, unlocked: false };
                catMap[y][x] = ".";
            } else if (cell === "E") {
                catExit = { x, y };
                catMap[y][x] = ".";
            } else if (cell === "G") {
                catGold.push({ x, y, collected: false });
                catMap[y][x] = ".";
            }
        }
    }
}

function catRevealFog() {
    for (let y = 0; y < catMap.length; y++) {
        for (let x = 0; x < catMap[y].length; x++) {
            const dx = x - catPlayer.x;
            const dy = y - catPlayer.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= catVisionRadius) {
                catVisited[y][x] = true;
            }
        }
    }
}

function catUpdateHud() {
    $("#cat-level").text("LEVEL: " + (catCurrentLevel + 1) + " / 5");
    $("#cat-score").text("SCORE: " + catScore);
    $("#cat-gold").text("CELLS: " + catTotalGold);
    $("#cat-status").text(catPlayer.hasKey ? "KEY: ACQUIRED" : "KEY: NOT FOUND");
}

function catIsWall(x, y) {
    if (y < 0 || y >= catMap.length || x < 0 || x >= catMap[0].length) return true;
    return catMap[y][x] === "#";
}

function catTryMove(dx, dy) {
    if (!catGameLoopRunning) return;
    if (catMoveCooldown > 0) return;

    const newX = catPlayer.x + dx;
    const newY = catPlayer.y + dy;

    if (catIsWall(newX, newY)) return;

    if (catDoor && !catDoor.unlocked && newX === catDoor.x && newY === catDoor.y) {
        if (catPlayer.hasKey) {
            catDoor.unlocked = true;
            catScore += 50;
            $("#cat-message").text("DOOR UNLOCKED");
            catUpdateHud();
        } else {
            $("#cat-message").text("LOCKED DOOR - FIND THE KEY");
            catMoveCooldown = 8;
            return;
        }
    }

    catPlayer.x = newX;
    catPlayer.y = newY;
    catMoveCooldown = 6;
    catRevealFog();

    if (catKey && catPlayer.x === catKey.x && catPlayer.y === catKey.y) {
        catPlayer.hasKey = true;
        catKey = null;
        catScore += 100;
        $("#cat-message").text("KEY ACQUIRED");
        catUpdateHud();
    }

    catGold.forEach(orb => {
        if (!orb.collected && catPlayer.x === orb.x && catPlayer.y === orb.y) {
            orb.collected = true;
            catScore += 25;
            catTotalGold++;
            catLevelGold++;
            $("#cat-message").text("CELL COLLECTED");
            catUpdateHud();
        }
    });

    if (catExit && catPlayer.x === catExit.x && catPlayer.y === catExit.y) {
        if (catDoor && !catDoor.unlocked) {
            $("#cat-message").text("UNLOCK THE DOOR FIRST");
            return;
        }

        let levelBonus = 150 + (catCurrentLevel * 75) + (catLevelGold * 10);
        catScore += levelBonus;
        catUpdateHud();

        if (catCurrentLevel < 4) {
            catGameLoopRunning = false;
            $("#cat-message").text("LEVEL CLEARED + " + levelBonus + " | PRESS NEXT");
            $("#cat-next").prop("disabled", false);
        } else {
            catGameLoopRunning = false;
            catGameWon = true;
            $("#cat-message").text("ALL CATACOMBS CLEARED");
        }
    }
}

function catDraw(canvas, ctx) {
    const width = catMap[0].length * catTileSize;
    const height = catMap.length * catTileSize;
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    for (let y = 0; y < catMap.length; y++) {
        for (let x = 0; x < catMap[y].length; x++) {
            const px = x * catTileSize;
            const py = y * catTileSize;

            if (catMap[y][x] === "#") {
                ctx.fillStyle = "#132000";
                ctx.fillRect(px, py, catTileSize, catTileSize);

                ctx.strokeStyle = "#6daf02";
                ctx.strokeRect(px + 1, py + 1, catTileSize - 2, catTileSize - 2);
            } else {
                ctx.fillStyle = "#000000";
                ctx.fillRect(px, py, catTileSize, catTileSize);

                ctx.strokeStyle = "rgba(179,255,0,0.05)";
                ctx.strokeRect(px, py, catTileSize, catTileSize);
            }
        }
    }

    if (catExit) {
        const px = catExit.x * catTileSize;
        const py = catExit.y * catTileSize;
        ctx.strokeStyle = "#b3ff00";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#b3ff00";
        ctx.shadowBlur = 10;
        ctx.strokeRect(px + 6, py + 6, catTileSize - 12, catTileSize - 12);
        ctx.shadowBlur = 0;
    }

    if (catDoor) {
        const px = catDoor.x * catTileSize;
        const py = catDoor.y * catTileSize;

        if (catDoor.unlocked) {
            ctx.fillStyle = "#5f8a00";
            ctx.fillRect(px + 7, py + 4, catTileSize - 14, catTileSize - 8);
            ctx.fillStyle = "#000";
            ctx.fillRect(px + 12, py + 8, catTileSize - 24, catTileSize - 16);
        } else {
            ctx.fillStyle = "#b3ff00";
            ctx.fillRect(px + 6, py + 4, catTileSize - 12, catTileSize - 8);
            ctx.fillStyle = "#000";
            ctx.beginPath();
            ctx.arc(px + catTileSize - 11, py + catTileSize / 2, 2.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    if (catKey) {
        const x = catKey.x * catTileSize + catTileSize / 2;
        const y = catKey.y * catTileSize + catTileSize / 2;
        ctx.fillStyle = "#e5ff00";
        ctx.shadowColor = "#e5ff00";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x - 4, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(x, y - 2, 10, 4);
        ctx.fillRect(x + 6, y - 6, 3, 12);
        ctx.shadowBlur = 0;
    }

    catGold.forEach(orb => {
        if (!orb.collected) {
            const x = orb.x * catTileSize + catTileSize / 2;
            const y = orb.y * catTileSize + catTileSize / 2;
            ctx.fillStyle = "#ffd700";
            ctx.shadowColor = "#ffd700";
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    });

    const playerX = catPlayer.x * catTileSize + catTileSize / 2;
    const playerY = catPlayer.y * catTileSize + catTileSize / 2;
    ctx.fillStyle = "#b3ff00";
    ctx.shadowColor = "#b3ff00";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(playerX, playerY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (catPlayer.hasKey) {
        ctx.fillStyle = "#e5ff00";
        ctx.fillRect(playerX + 6, playerY - 12, 5, 5);
    }

    /* fog of war */
    for (let y = 0; y < catMap.length; y++) {
        for (let x = 0; x < catMap[y].length; x++) {
            const px = x * catTileSize;
            const py = y * catTileSize;

            const dx = x - catPlayer.x;
            const dy = y - catPlayer.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const currentlyVisible = distance <= catVisionRadius;

            if (!catVisited[y][x]) {
                ctx.fillStyle = "rgba(0,0,0,0.96)";
                ctx.fillRect(px, py, catTileSize, catTileSize);
            } else if (!currentlyVisible) {
                ctx.fillStyle = "rgba(0,0,0,0.72)";
                ctx.fillRect(px, py, catTileSize, catTileSize);
            }
        }
    }

    /* player vision radius */
    const glowX = catPlayer.x * catTileSize + catTileSize / 2;
    const glowY = catPlayer.y * catTileSize + catTileSize / 2;

    const gradient = ctx.createRadialGradient(
        glowX, glowY, 10,
        glowX, glowY, catTileSize * (catVisionRadius + 0.7)
    );
    gradient.addColorStop(0, "rgba(179,255,0,0)");
    gradient.addColorStop(0.65, "rgba(179,255,0,0.05)");
    gradient.addColorStop(1, "rgba(0,0,0,0.35)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(glowX, glowY, catTileSize * (catVisionRadius + 0.7), 0, Math.PI * 2);
    ctx.fill();

    if (catGameWon) {
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#b3ff00";
        ctx.font = "22px Courier New";
        ctx.textAlign = "center";
        ctx.fillText("SYSTEM CLEARED", canvas.width / 2, canvas.height / 2 - 20);
        ctx.fillText("FINAL SCORE: " + catScore, canvas.width / 2, canvas.height / 2 + 20);
        ctx.fillText("TOTAL CELLS: " + catTotalGold, canvas.width / 2, canvas.height / 2 + 55);
    }
}

function catStartLevel(canvas, ctx) {
    catLoadLevel(catCurrentLevel);
    catGameLoopRunning = true;
    catRevealFog();
    $("#cat-next").prop("disabled", true);
    $("#cat-message").text("FIND THE KEY. UNLOCK THE DOOR. ESCAPE.");
    catUpdateHud();

    function loop() {
        if (catMoveCooldown > 0) catMoveCooldown--;

        if (catKeys["ArrowUp"] || catKeys["w"] || catKeys["W"]) catTryMove(0, -1);
        else if (catKeys["ArrowDown"] || catKeys["s"] || catKeys["S"]) catTryMove(0, 1);
        else if (catKeys["ArrowLeft"] || catKeys["a"] || catKeys["A"]) catTryMove(-1, 0);
        else if (catKeys["ArrowRight"] || catKeys["d"] || catKeys["D"]) catTryMove(1, 0);

        catDraw(canvas, ctx);
        catAnimationId = requestAnimationFrame(loop);
    }

    if (catAnimationId) cancelAnimationFrame(catAnimationId);
    loop();
}

function stopCatGame() {
    catGameLoopRunning = false;
    if (catAnimationId) {
        cancelAnimationFrame(catAnimationId);
        catAnimationId = null;
    }
}
/* ----------------- GAME 2 FUNCTIONS ----------------- */
function stopRicochetGame() {
    ricochetGameRunning = false;
    ricochetLaunched = false;
    ricochetJustScored = false;
    ricochetAimPoint = null;

    if (ricochetAnimationId) {
        cancelAnimationFrame(ricochetAnimationId);
        ricochetAnimationId = null;
    }

    if (ricochetCanvas && ricochetClickHandler) {
        ricochetCanvas.removeEventListener("click", ricochetClickHandler);
    }

    if (ricochetCanvas && ricochetMouseMoveHandler) {
        ricochetCanvas.removeEventListener("mousemove", ricochetMouseMoveHandler);
    }

    if (ricochetCanvas && ricochetMouseLeaveHandler) {
        ricochetCanvas.removeEventListener("mouseleave", ricochetMouseLeaveHandler);
    }

    ricochetCanvas = null;
    ricochetCtx = null;
    ricochetClickHandler = null;
    ricochetMouseMoveHandler = null;
    ricochetMouseLeaveHandler = null;
}

function loadRicochetLevel(levelIndex) {
    const level = ricochetLevels[levelIndex];

    ricochetCore = {
        x: level.core.x,
        y: level.core.y,
        radius: level.core.radius,
        vx: 0,
        vy: 0
    };

    ricochetGoal = {
        x: level.goal.x,
        y: level.goal.y,
        radius: level.goal.radius
    };

    ricochetObstacles = level.obstacles.map(obstacle => ({ ...obstacle }));
    ricochetLaunched = false;
    ricochetJustScored = false;
    ricochetAimPoint = {
        x: ricochetCore.x + 60,
        y: ricochetCore.y - 40
    };
}

function getRicochetVelocityFromTarget(targetX, targetY) {
    const dx = targetX - ricochetCore.x;
    const dy = targetY - ricochetCore.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance === 0) {
        return { vx: 0, vy: 0 };
    }

    const scale = Math.min(distance / 18, ricochetMaxVelocity);
    const nx = dx / distance;
    const ny = dy / distance;

    return {
        vx: nx * scale,
        vy: ny * scale
    };
}

function drawRicochetAimArrow(ctx) {
    if (!ricochetAimPoint || ricochetLaunched || !ricochetCore) return;

    const dx = ricochetAimPoint.x - ricochetCore.x;
    const dy = ricochetAimPoint.y - ricochetCore.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 1) return;

    const nx = dx / distance;
    const ny = dy / distance;

    const endX = ricochetCore.x + nx * ricochetArrowLength;
    const endY = ricochetCore.y + ny * ricochetArrowLength;

    ctx.save();
    ctx.strokeStyle = "#b3ff00";
    ctx.fillStyle = "#b3ff00";
    ctx.lineWidth = 3;
    ctx.shadowColor = "#b3ff00";
    ctx.shadowBlur = 8;

    ctx.beginPath();
    ctx.moveTo(ricochetCore.x, ricochetCore.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    const headLength = 12;
    const angle = Math.atan2(endY - ricochetCore.y, endX - ricochetCore.x);

    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(
        endX - headLength * Math.cos(angle - Math.PI / 6),
        endY - headLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
        endX - headLength * Math.cos(angle + Math.PI / 6),
        endY - headLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

function drawRicochetScene() {
    if (!ricochetCanvas || !ricochetCtx || !ricochetCore || !ricochetGoal) return;

    const ctx = ricochetCtx;
    const canvas = ricochetCanvas;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* goal */
    ctx.fillStyle = "#b3ff00";
    ctx.shadowColor = "#b3ff00";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(ricochetGoal.x, ricochetGoal.y, ricochetGoal.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    /* obstacles */
    ricochetObstacles.forEach(obstacle => {
        ctx.fillStyle = "#192400";
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        ctx.strokeStyle = "#b3ff00";
        ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });

    drawRicochetAimArrow(ctx);

    /* core */
    ctx.fillStyle = "#8ce201";
    ctx.shadowColor = "#8ce201";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(ricochetCore.x, ricochetCore.y, ricochetCore.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
}

function circleRectCollision(circle, rect) {
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));
    const dx = circle.x - closestX;
    const dy = circle.y - closestY;
    return (dx * dx + dy * dy) <= (circle.radius * circle.radius);
}

function handleRicochetObstacleBounce(core, obstacle) {
    const closestX = Math.max(obstacle.x, Math.min(core.x, obstacle.x + obstacle.width));
    const closestY = Math.max(obstacle.y, Math.min(core.y, obstacle.y + obstacle.height));

    const overlapX = core.x - closestX;
    const overlapY = core.y - closestY;

    if (Math.abs(overlapX) > Math.abs(overlapY)) {
        core.vx *= -1;

        if (overlapX > 0) {
            core.x = obstacle.x + obstacle.width + core.radius;
        } else {
            core.x = obstacle.x - core.radius;
        }
    } else {
        core.vy *= -1;

        if (overlapY > 0) {
            core.y = obstacle.y + obstacle.height + core.radius;
        } else {
            core.y = obstacle.y - core.radius;
        }
    }
}

function startRicochetLevel() {
    if (!ricochetCanvas || !ricochetCtx) return;

    loadRicochetLevel(ricochetCurrentLevel);
    ricochetGameRunning = true;

    $("#game2-level").text("LEVEL: " + (ricochetCurrentLevel + 1) + " / 3");
    $("#game2-info").text("Aim with the guide arrow, then click to launch the core.");

    function loop() {
        if (!ricochetGameRunning) return;

        if (ricochetLaunched) {
            ricochetCore.x += ricochetCore.vx;
            ricochetCore.y += ricochetCore.vy;

            /* bounce off walls */
            if (ricochetCore.x - ricochetCore.radius <= 0) {
                ricochetCore.x = ricochetCore.radius;
                ricochetCore.vx *= -1;
            }
            if (ricochetCore.x + ricochetCore.radius >= ricochetCanvas.width) {
                ricochetCore.x = ricochetCanvas.width - ricochetCore.radius;
                ricochetCore.vx *= -1;
            }
            if (ricochetCore.y - ricochetCore.radius <= 0) {
                ricochetCore.y = ricochetCore.radius;
                ricochetCore.vy *= -1;
            }
            if (ricochetCore.y + ricochetCore.radius >= ricochetCanvas.height) {
                ricochetCore.y = ricochetCanvas.height - ricochetCore.radius;
                ricochetCore.vy *= -1;
            }

            /* bounce off obstacles */
            ricochetObstacles.forEach(obstacle => {
                if (circleRectCollision(ricochetCore, obstacle)) {
                    handleRicochetObstacleBounce(ricochetCore, obstacle);
                }
            });

            /* goal collision */
            const dx = ricochetCore.x - ricochetGoal.x;
            const dy = ricochetCore.y - ricochetGoal.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (!ricochetJustScored && distance < ricochetCore.radius + ricochetGoal.radius) {
                ricochetJustScored = true;
                ricochetGameRunning = false;

                if (ricochetCurrentLevel < ricochetLevels.length - 1) {
                    $("#game2-info").text("Relay connected. Press NEXT LEVEL.");
                    $("#game2-next").prop("disabled", false);
                } else {
                    $("#game2-info").text("All relay nodes restored.");
                    $("#game2-next").prop("disabled", true);
                }

                drawRicochetScene();
                return;
            }
        }

        drawRicochetScene();
        ricochetAnimationId = requestAnimationFrame(loop);
    }

    drawRicochetScene();
    ricochetAnimationId = requestAnimationFrame(loop);
}

function setupRicochetCanvasHandlers() {
    if (!ricochetCanvas) return;

    if (ricochetClickHandler) {
        ricochetCanvas.removeEventListener("click", ricochetClickHandler);
    }

    if (ricochetMouseMoveHandler) {
        ricochetCanvas.removeEventListener("mousemove", ricochetMouseMoveHandler);
    }

    if (ricochetMouseLeaveHandler) {
        ricochetCanvas.removeEventListener("mouseleave", ricochetMouseLeaveHandler);
    }

    ricochetMouseMoveHandler = function (e) {
        if (!ricochetCore || ricochetLaunched) return;

        const rect = ricochetCanvas.getBoundingClientRect();
        ricochetAimPoint = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    ricochetMouseLeaveHandler = function () {
        if (!ricochetCore || ricochetLaunched) return;

        ricochetAimPoint = {
            x: ricochetCore.x + 60,
            y: ricochetCore.y - 40
        };
    };

    ricochetClickHandler = function (e) {
        if (!ricochetGameRunning || ricochetLaunched) return;

        const rect = ricochetCanvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const velocity = getRicochetVelocityFromTarget(clickX, clickY);
        ricochetCore.vx = velocity.vx;
        ricochetCore.vy = velocity.vy;
        ricochetAimPoint = { x: clickX, y: clickY };
        ricochetLaunched = true;
        $("#game2-info").text("Core in motion...");
    };

    ricochetCanvas.addEventListener("mousemove", ricochetMouseMoveHandler);
    ricochetCanvas.addEventListener("mouseleave", ricochetMouseLeaveHandler);
    ricochetCanvas.addEventListener("click", ricochetClickHandler);
}
/* menu */
$(".menu button").click(function () {
    let game = $(this).data("game");

    $(".menu").hide();
    $(".game-screen").show();
    $(".typing").html("");

    stopCatGame();
    stopRicochetGame();

    if (game == 1) {
        $(".typing").html(`
            <div id='aim-info'>Press START to begin the aim trainer.</div>
            <div class="game-actions">
                <button id='start-aim'>START</button>
                ${buildReadmeButton(1)}
            </div>
            <div id='aim-arena' style='position:relative;width:100%;height:300px;border:1px solid #b3ff00;margin-top:15px;'></div>
        `);

        attachReadmeHandler(1);

        const arena = $("#aim-arena");

        $("#start-aim").click(function () {
            $(".readme-box").remove();
            $(this).remove();

            let countdown = 3;
            $("#aim-info").text(`Get ready: ${countdown}...`);
            const countdownInterval = setInterval(() => {
                countdown--;
                if (countdown > 0) {
                    $("#aim-info").text(`Get ready: ${countdown}...`);
                } else {
                    clearInterval(countdownInterval);
                    $("#aim-info").text("Click all targets as fast as you can!");

                    let score = 0;
                    let totalTargets = 10;
                    let targetsClicked = 0;
                    let startTime = new Date();

                    function spawnTarget() {
                        if (targetsClicked >= totalTargets) {
                            const endTime = new Date();
                            const reactionTime = ((endTime - startTime) / 1000).toFixed(2);
                            arena.html(`<div style='color:#b3ff00'>Finished! Your score: ${score} / ${totalTargets}<br>Time: ${reactionTime} seconds</div>`);
                            return;
                        }

                        arena.empty();

                        const target = $("<div class='aim-target'></div>");
                        const arenaWidth = arena.width() - 40;
                        const arenaHeight = arena.height() - 40;
                        const x = Math.floor(Math.random() * arenaWidth);
                        const y = Math.floor(Math.random() * arenaHeight);

                        target.css({
                            position: "absolute",
                            width: "40px",
                            height: "40px",
                            background: "#b3ff00",
                            borderRadius: "50%",
                            top: y + "px",
                            left: x + "px",
                            cursor: "crosshair",
                            boxShadow: "0 0 6px #8ce201, 0 0 12px #6daf02",
                        });

                        arena.append(target);

                        target.click(function () {
                            score++;
                            targetsClicked++;
                            spawnTarget();
                        });
                    }

                    spawnTarget();
                }
            }, 1000);
        });
    }

    if (game == 2) {
        $(".typing").html(`
            <div id="game2-level">LEVEL: 1 / 3</div>
            <div id="game2-info">Press START to begin the R1c0chet physics game.</div>
            <div id="game2-buttons" class="game-actions">
                <button id="start-physics">START</button>
                <button id="game2-next" disabled>NEXT LEVEL</button>
                <button id="game2-restart">RESTART</button>
                ${buildReadmeButton(2)}
            </div>
            <canvas id="physics-arena" width="380" height="300" style="border:1px solid #b3ff00;margin-top:15px;"></canvas>
        `);

        attachReadmeHandler(2);

        ricochetCanvas = document.getElementById("physics-arena");
        ricochetCtx = ricochetCanvas.getContext("2d");
        ricochetCurrentLevel = 0;
        loadRicochetLevel(ricochetCurrentLevel);
        drawRicochetScene();
        setupRicochetCanvasHandlers();

        $("#start-physics").click(function () {
            $(".readme-box").remove();
            ricochetCurrentLevel = 0;
            $("#game2-next").prop("disabled", true);
            startRicochetLevel();
        });

        $("#game2-next").click(function () {
            $(".readme-box").remove();
            if (ricochetCurrentLevel < ricochetLevels.length - 1) {
                ricochetCurrentLevel++;
                $("#game2-next").prop("disabled", true);
                startRicochetLevel();
            }
        });

        $("#game2-restart").click(function () {
            $(".readme-box").remove();
            $("#game2-next").prop("disabled", true);
            startRicochetLevel();
        });
    }

    if (game == 3) {
        $(".typing").html(`
            <div id="cat-wrapper">
                <div id="cat-info">
                    <div id="cat-hud">
                        <span id="cat-level">LEVEL: 1 / 5</span>
                        <span id="cat-score">SCORE: 0</span>
                        <span id="cat-gold">GOLD: 0</span>
                        <span id="cat-status">KEY: NOT FOUND</span>
                    </div>
                    <div id="cat-message">ENTER THE CATACOMBS</div>
                </div>

                <div class="game-actions">
                    <button id="cat-start">START</button>
                    <button id="cat-next" disabled>NEXT LEVEL</button>
                    <button id="cat-restart">RESTART</button>
                    ${buildReadmeButton(3)}
                </div>

                <canvas id="cat-canvas"></canvas>
                <!-- MOBILE CONTROLS -->
                    <div id="cat-mobile-controls">
                    <button id="cat-up">↑</button>
                <div>
                    <button id="cat-left">←</button>
                    <button id="cat-down">↓</button>
                    <button id="cat-right">→</button>
                </div>
            </div>
                <div id="cat-controls">
                    [WASD] or [ARROWS] MOVE | COLLECT GOLD | FIND KEY | UNLOCK DOOR | REACH EXIT
                </div>
            </div>
        `);

        attachReadmeHandler(3);

        const canvas = document.getElementById("cat-canvas");
        const ctx = canvas.getContext("2d");

        catCurrentLevel = 0;
        catScore = 0;
        catTotalGold = 0;
        catGameWon = false;
        catLoadLevel(catCurrentLevel);
        catRevealFog();
        catUpdateHud();
        catDraw(canvas, ctx);
        $("#cat-up").click(() => catTryMove(0, -1));
        $("#cat-left").click(() => catTryMove(-1, 0));
        $("#cat-down").click(() => catTryMove(0, 1));
        $("#cat-right").click(() => catTryMove(1, 0));

        $("#cat-start").click(function () {
            $(".readme-box").remove();
            catCurrentLevel = 0;
            catScore = 0;
            catTotalGold = 0;
            catGameWon = false;
            catStartLevel(canvas, ctx);
        });

        $("#cat-next").click(function () {
            $(".readme-box").remove();
            if (catCurrentLevel < 4) {
                catCurrentLevel++;
                catGameWon = false;
                catStartLevel(canvas, ctx);
            }
        });

        $("#cat-restart").click(function () {
            $(".readme-box").remove();
            catCurrentLevel = 0;
            catScore = 0;
            catTotalGold = 0;
            catGameWon = false;
            catStartLevel(canvas, ctx);
        });
    }
});

/* keyboard controls for catacombs */
$(document).on("keydown", function (e) {
    catKeys[e.key] = true;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
    }
});

$(document).on("keyup", function (e) {
    catKeys[e.key] = false;
});

/* back button */
$(".back").click(function () {
    stopCatGame();
    $(".game-screen").hide();
    $(".menu").css("display", "flex");
});

/* start boot */
bootSequence();