const audio = document.getElementById("ambientAudio");
const button = document.getElementById("ambientButton");

if (audio && button) {
    const PLAY_LABEL = "♫ PLAY AMBIENCE";
    const PAUSE_LABEL = "♫ PAUSE AMBIENCE";

    function updateButton() {
        button.textContent = audio.paused
            ? PLAY_LABEL
            : PAUSE_LABEL;
    }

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

    updateButton();

    const savedTime = Number(
        sessionStorage.getItem("ambientTime") || 0
    );

    const shouldResume =
        sessionStorage.getItem("ambientPlaying") === "true";

    audio.addEventListener("loadedmetadata", async () => {
        if (savedTime > 0 && savedTime < audio.duration) {
            audio.currentTime = savedTime;
        }

        if (shouldResume) {
            try {
                await audio.play();
            } catch (error) {
                console.info("Click required to resume audio:", error);
            }
        }
    }, { once: true });

    window.addEventListener("pagehide", () => {
        sessionStorage.setItem("ambientTime", audio.currentTime || 0);
        sessionStorage.setItem(
            "ambientPlaying",
            String(!audio.paused)
        );
    });
}
