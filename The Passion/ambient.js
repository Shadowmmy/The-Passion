
const audio = document.getElementById("ambientAudio");
const button = document.getElementById("ambientButton");

if (audio && button) {

    // Update button text
    function updateButton() {
        button.textContent = audio.paused
            ? "♫ PLAY AMBIENCE"
            : "♫ PAUSE AMBIENCE";
    }

    // Play and pause
    button.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                sessionStorage.setItem("ambientPlaying", "true");
            } catch (error) {
                console.error("Audio playback failed:", error);
                alert("Unable to play ambience. Check the audio file path.");
            }
        } else {
            audio.pause();
            sessionStorage.setItem("ambientPlaying", "false");
        }

        updateButton();
    });

    audio.addEventListener("play", updateButton);
    audio.addEventListener("pause", updateButton);

    // Remember playback position
    const savedTime = sessionStorage.getItem("ambientTime");

    if (savedTime) {
        audio.addEventListener("loadedmetadata", () => {
            audio.currentTime = Number(savedTime);
        }, { once: true });
    }

    window.addEventListener("beforeunload", () => {
        sessionStorage.setItem("ambientTime", audio.currentTime);
    });
}
