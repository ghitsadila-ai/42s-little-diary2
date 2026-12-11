
document.addEventListener("DOMContentLoaded", function () {

    const collectedStamps = JSON.parse(
        localStorage.getItem("collectedStamps") || "[]"
    ).map(String);

    const totalToys = 4;
    const collectedCount = collectedStamps.length;

    const progressText =
        document.getElementById("stampProgressText");

    const progressBar =
        document.getElementById("stampProgressBar");

    if (progressText) {
        progressText.textContent =
            `${collectedCount} / ${totalToys} TOYS COLLECTED`;
    }

    if (progressBar) {
        progressBar.style.width =
            `${(collectedCount / totalToys) * 100}%`;
    }

    // Periksa setiap collectible
    for (let i = 1; i <= totalToys; i++) {

        const card = document.getElementById(`stamp${i}`);

        if (!card) continue;

        const status = card.querySelector(".stamp-status");

        if (collectedStamps.includes(String(i))) {

            card.classList.add("collected");

            if (status) {
                status.textContent = "COLLECTED ♡";
            }

        } else {

            card.classList.remove("collected");

            if (status) {
                status.textContent = "LOCKED";
            }

        }
    }

    // Buka kartu akhir setelah semua collectible terkumpul
    const finalButton =
        document.getElementById("viewFinalPassport");

    if (finalButton && collectedCount >= totalToys) {
        finalButton.textContent = "BACK TO MY TOY ID CARD";

        finalButton.hidden = false;

        finalButton.addEventListener("click", function () {
           window.location.href = "passport.html";
        });

    }

    // Navigasi
    const backToPassport =
        document.getElementById("backToPassport");

    const backToMissions =
        document.getElementById("backToMissions");

    if (backToPassport) {
        backToPassport.addEventListener("click", function () {
            window.location.href = "passport.html";
        });
    }

    if (backToMissions) {
        backToMissions.addEventListener("click", function () {
            window.location.href = "missions.html";
        });
    }

});
