function renderPuzzle(puzzleId) {

    const area = document.getElementById("puzzle-area");
    area.innerHTML = "";

    switch (puzzleId) {

        case "memory1":
            renderMemoryGame();
            break;

        case "math1":
            renderMathPuzzle();
            break;

        case "symbols1":

            area.innerHTML = `
                <div class="symbol-puzzle">

                    <h2 class="symbol-title">
                    Descifra el mensaje, mi muñequita.
                    </h2>

                    <div class="symbols">
                        🐯 🐘
                        🐝 🐒 🐻
                        🐒 🦄 🐶 🦛 🐻
                        🐒 🦎
                        🐀 🐻 🦁 🦁 🦎 🐯 🐻
                        🐬 🐘
                        🐶 🐝 🐧 🐘 🦁 🐝
                    </div>

                    <div class="symbol-input">
                        <input type="text" id="symbol-answer" placeholder="Escribe la frase completa">
                        <button id="check-symbol">Comprobar</button>
                    </div>

                </div>
            `;

            document.getElementById("check-symbol")
                .addEventListener("click", checkSymbolPuzzle);

            break;

        case "finalMath":

            area.innerHTML = `
                <div class="final-puzzle">

                    <h2>Último desafío</h2>

                    <p>
                    Suma el primer número que te di<br>
                    + el número final del puzzle de matemáticas<br>
                    - el segundo número que te di<br>
                    + mis latidos por 1 minuto 
                     </p>

                     <input type="number" id="final-answer" placeholder="Escribe el resultado">
                    <button id="check-final">Desbloquear carta</button>

                </div>
         `;

            document.getElementById("check-final")
            .addEventListener("click", checkFinalPuzzle);

            break;


        default:
            area.innerHTML = `
                <h2>Puzzle en construcción 🛠️</h2>
                <button onclick="puzzleCompleted()">Completar</button>
            `;
    }
}

function renderMemoryGame() {
    const area = document.getElementById("puzzle-area");

    area.innerHTML = `
        <div class="memory-container">
            <div class="memory-header">
                <h2>Encuentra los pares, mi princesita.</h2>
                <button id="start-memory">Empezar</button>
             </div>

            <div id="memory-board" class="memory-board"></div>
    </div>
`;

    const images = [
        "kitty", "kitty",
        "skin", "skin",
        "fecha", "fecha"
    ];

    let started = false;
    let locked = false;
    let firstCard = null;
    let matches = 0;


    const shuffled = images.sort(() => Math.random() - 0.5);

    const board = document.getElementById("memory-board");

    shuffled.forEach(name => {
        const card = document.createElement("div");
        card.classList.add("memory-card");
        card.dataset.name = name;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front" 
                    style="background-image: url('assets/${name}.png')">
                </div>
                <div class="card-back"
                    style="background-image: url('assets/carta.png')">
                </div>
            </div>
        `;

        board.appendChild(card);

        card.addEventListener("click", () => {
            if (!started || locked) return;
            if (card.classList.contains("flipped")) return;

            card.classList.add("flipped");

            if (!firstCard) {
                firstCard = card;
            } else {
                locked = true;

                if (firstCard.dataset.name === card.dataset.name) {
                    matches++;
                    firstCard = null;
                    locked = false;

                    if (matches === 3) {
                        setTimeout(() => {
                            showEncouragementMessage("Super fácil, cielito. Recuerda esto: 1412")
                            puzzleCompleted();
                        }, 800);
                    }
                } else {
                    setTimeout(() => {
                        card.classList.remove("flipped");
                        firstCard.classList.remove("flipped");
                        firstCard = null;
                        locked = false;
                    }, 800);
                }
            }
        });
    });


    document.getElementById("start-memory").addEventListener("click", () => {
        if (started) return;
        started = true;
        locked = true;

        const allCards = document.querySelectorAll(".memory-card");

       
        allCards.forEach(card => card.classList.add("flipped"));

        setTimeout(() => {
            allCards.forEach(card => card.classList.remove("flipped"));
            locked = false;
        }, 1000);
    });
}



function renderMathPuzzle() {
    const area = document.getElementById("puzzle-area");

    area.innerHTML = `
        <div class="math-container">
            <h2>Resuelve mi corazón 💖</h2>
            <p>
            Si mi corazón late 80 "te amo" por minuto,
            y cuando no estás se me rompe en mil pedazos,
            ¿cuántos te amo te diría en 2 horas,
            cuántos me quedarían si te vas,
            y cuántos tendría cuando vuelves por 42 minutos?
            </p>

            <input type="number" id="step1" placeholder="Te amo en 2 horas">
            <input type="number" id="step2" placeholder="Después de romperse">
            <input type="number" id="step3" placeholder="Cuando vuelves">

            <button id="check-math">Comprobar 💘</button>
        </div>
    `;

    document.getElementById("check-math").addEventListener("click", () => {

        const s1 = Number(document.getElementById("step1").value);
        const s2 = Number(document.getElementById("step2").value);
        const s3 = Number(document.getElementById("step3").value);

        if (s1 === 9600 && s2 === 8600 && s3 === 11960) {
            showEncouragementMessage("¡Esooo mi bebita! Recuerda esto: 11687");
            puzzleCompleted();
        } else {
            showEncouragementMessage("💔 Casi amor… intenta otra vez.", "error");
        }
    });
}

// BOTÓN COMENZAR
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", () => {

    document.getElementById("start-screen").classList.remove("active");
    document.getElementById("start-screen").classList.add("hidden");

    document.getElementById("game-container").classList.remove("hidden");
    document.getElementById("game-container").classList.add("active");

    loadPhase();
    playCurrentSong();
});


function checkSymbolPuzzle() {

    const answer = document.getElementById("symbol-answer").value
        .trim()
        .toLowerCase();

    const correct = "te amo mucho mi rollito de canela";

    if (answer === correct) {

        showEncouragementMessage(
            "Que inteligente mi bebita, te amo mucho ehh.",
            "success"
        );

        puzzleCompleted();

    } else {

        showEncouragementMessage(
            "Casi amor… intenta otra vez.",
            "error"
        );
    }
}


function checkFinalPuzzle() {

    const mathResult = 11960;

    const correct =
        1412 +
        mathResult -
        11687 +
        80;

    const userAnswer = parseInt(
        document.getElementById("final-answer").value
    );

    if (userAnswer === correct) {

        showEncouragementMessage(
            "Desbloqueaste mi corazón",
            "success"
        );

        setTimeout(() => {
            showFinalScreen();
        }, 1500);

    } else {

        showEncouragementMessage(
            "Casi amor… revisa bien, mensita",
            "error"
        );
    }
}
