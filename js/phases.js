const phases = {
    1: ["memory1", "math1", "symbols1", "finalMath"],
}

function puzzleCompleted() {
    const nextBtn = document.getElementById("next-btn");

    nextBtn.disabled = false; // activar botón

    showEncouragementMessage();
}
