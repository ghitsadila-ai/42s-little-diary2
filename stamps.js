// ======================================
// 42 STORY 3 - TOY COLLECTION
// Mission Stamp & Progress Display
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const TOTAL_TOYS = 4;

    function readArray(key) {
        try {
            const value = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(value) ? value.map(String) : [];
        } catch (error) {
            console.error("Could not read " + key, error);
            return [];
        }
    }

    // Read both progress records.
    // This helps keep stamps visible if one of the two keys is missing.
    const completedMissions = readArray("completedMissions");
    const collectedStamps = readArray("collectedStamps");

    const allCollected = [...new Set([
        ...completedMissions,
        ...collectedStamps
    ])].filter(number => {
        return ["1", "2", "3", "4"].includes(number);
    });

    // Keep both local records synchronized.
    localStorage.setItem("completedMissions", JSON.stringify(allCollected));
    localStorage.setItem("collectedStamps", JSON.stringify(allCollected));

    const collectedCount = allCollected.length;

    // Update progress text.
    const progressText = document.getElementById("stampProgressText");

    if (progressText) {
        progressText.textContent =
            `${collectedCount} / ${TOTAL_TOYS} TOYS COLLECTED`;
    }

    // Update progress bar.
    const progressBar = document.getElementById("stampProgressBar");

    if (progressBar) {
        const percentage = (collectedCount / TOTAL_TOYS) * 100;
        progressBar.style.width = percentage + "%";
    }

    // Update each collectible card.
    for (let i = 1; i <= TOTAL_TOYS; i++) {

        const card = document.getElementById("stamp" + i);

        if (!card) continue;

        const status = card.querySelector(".stamp-status");
        const isCollected = allCollected.includes(String(i));

        card.classList.toggle("collected", isCollected);

        if (status) {
            status.textContent = isCollected ? "COLLECTED ♡" : "LOCKED";
        }
    }

    // Unlock the Toy ID button only after all four missions are completed.
    const finalButton = document.getElementById("viewFinalPassport");

    if (finalButton) {
        finalButton.hidden = collectedCount < TOTAL_TOYS;
    }

});
