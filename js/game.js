let currentPuzzle = 0;
const totalPuzzles = 4;

/* =========================
   INICIO DEL JUEGO
========================= */

function loadPhase() {
    currentPuzzle = 0;
    loadPuzzle(1, currentPuzzle);
}

/* =========================
   CUANDO SE COMPLETA UN PUZZLE
========================= */

function puzzleCompleted() {
    document.getElementById("next-btn").disabled = false;
}

/* =========================
   BOTÓN SIGUIENTE
========================= */

const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", () => {

    nextBtn.disabled = true;
    currentPuzzle++;

    if (currentPuzzle >= totalPuzzles) {
        showFinalScreen();
    } else {
        loadPuzzle(1, currentPuzzle);
    }
});

/* =========================
   FINAL
========================= */

function showFinalScreen() {

    document.getElementById("game-container").classList.remove("active");
    document.getElementById("game-container").classList.add("hidden");

    const finalScreen = document.getElementById("final-screen");
    finalScreen.classList.remove("hidden");
    finalScreen.classList.add("active");

    document.getElementById("final-letter").innerHTML = `
        <h2>Para ti</h2>
        <p>
        Aquí está tu cartita…
        Gracias por jugar,
        por existir, y por hacer latir mi corazón 11960 veces más fuerte.
        </p>
        <br>
        <p>
        No creerás que te iba a dejar sin tu regalito el 14 de febrero kajskaj.
        <br>Que cosita tan inteligente que eres eh, mi bebita preciosa.
        <br>Te amo mucho mi bebé, ya tenemos un añito y 4 días y tambien se cumple un año desde la primera vez que te subí a mi IG.
        <br>Eres la cosita mas hermosa que me pasó y decidí que debía hacer algo aún más hermoso para ti, mi niña preciosa.
        <br>En una fechita tan hermosa como esta, es un honor para mi poder decir que eres mi noviecita linda, mi mejor amiguita, mi
        <br>compañera en la vida, y mi personita favorita en el mundo. Te amo con el alma, me encanta la manera en la que me subes
        <br>el ánimo y eres el solecito de mis días grises. Amo como brillan esos ojitos preciosos cuando me miras, tu hermosa
        <br>sonrisa que se ilumina cuando digo alguna bobada.
        <br>Amo ser tu payasito, el que te hace reír, el que te alegra el rato, el que hace tu vida mas ámena, amo estar ahí.
        <br>Eres todito lo que amo y voy a amar siempre, nunca dudes que eres la niña mas hermosa, cariñosa, atenta y dulce que jamás
        <br>voy a conocer, te amo con todo mi corazoncito, no lo dudes nunca mi bebita preciosa.
        <br>Espero te haya gustado mucho el pequeño jueguito que te hice, y las cancioncitas, jijiji.
        <br>No es mucho pero me costó hacerlo y ojalá que te haya parecido divertido o al menos lindo skjdksjd, te amo mi bebita, muak.
        </p>
    `;
}

/* =========================
   PUZZLE LOADER
========================= */

function loadPuzzle(phase, puzzleIndex) {

    document.getElementById("next-btn").disabled = true;

    const puzzleId = phases[phase][puzzleIndex];
    renderPuzzle(puzzleId);
}

/* =========================
   LOCKS ANIMADOS
========================= */

const locksContainer = document.getElementById("locks-container");

function spawnLocks() {
    locksContainer.innerHTML = "";
    const positions = [];
    const lockWidth = 20;
    const minSpacing = 60;

    for (let i = 0; i < 16; i++) {
        let x;
        let attempts = 0;

        do {
            x = Math.random() * (window.innerWidth - lockWidth);
            attempts++;
        } while (
            positions.some(pos => Math.abs(pos - x) < minSpacing) &&
            attempts < 100
        );

        positions.push(x);

        const lock = document.createElement("div");
        lock.classList.add("falling-lock");
        lock.style.left = x + "px";

        const duration = 8 + Math.random() * 4;
        lock.style.animationDuration = duration + "s";

        locksContainer.appendChild(lock);
    }

    setTimeout(spawnLocks, 12000);
}

window.addEventListener("load", () => {
    spawnLocks();
});

/* =========================
   MENSAJES DE ÁNIMO
========================= */

function showEncouragementMessage(text, type = "success") {

    if (!text) return;

    document.querySelectorAll(".encouragement").forEach(e => e.remove());

    const message = document.createElement("div");
    message.classList.add("encouragement");

    if (type === "error") {
        message.classList.add("error-message");
    }

    message.textContent = text;
    document.body.appendChild(message);

    setTimeout(() => {
        message.remove();
    }, 3000);
}



// ==================
//      MÚSICA 
// ==================

const songs = [
    "music/Compartir.mp3",
    "music/QuimicaMayor.mp3"
];

let currentSongIndex = 0;

const audioPlayer = document.getElementById("bg-music");
const volumeSlider = document.getElementById("volume-slider");

audioPlayer.volume = volumeSlider.value;

// Control del slider
volumeSlider.addEventListener("input", () => {
    audioPlayer.volume = volumeSlider.value;
});

// Fade In
function fadeIn(duration = 2000) {
    audioPlayer.volume = 0;
    let step = 0.05;
    let intervalTime = duration / (1 / step);

    let fade = setInterval(() => {
        if (audioPlayer.volume < volumeSlider.value) {
            audioPlayer.volume = Math.min(
                audioPlayer.volume + step,
                volumeSlider.value
            );
        } else {
            clearInterval(fade);
        }
    }, intervalTime);
}

// Fade Out
function fadeOut(duration = 2000, callback) {
    let step = 0.05;
    let intervalTime = duration / (1 / step);

    let fade = setInterval(() => {
        if (audioPlayer.volume > 0) {
            audioPlayer.volume = Math.max(audioPlayer.volume - step, 0);
        } else {
            clearInterval(fade);
            if (callback) callback();
        }
    }, intervalTime);
}

// Reproducir canción actual
function playCurrentSong() {
    audioPlayer.src = songs[currentSongIndex];
    audioPlayer.play();
    fadeIn();
}

// Cuando termina canción
audioPlayer.addEventListener("ended", () => {

    fadeOut(2000, () => {

        currentSongIndex++;

        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }

        playCurrentSong();
    });

});
