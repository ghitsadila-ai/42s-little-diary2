document.addEventListener("DOMContentLoaded", function () {

    // Ambil nickname pemain
    const nickname = localStorage.getItem("playerNickname");
    const greeting = document.getElementById("playerGreeting");

    if (greeting) {
        greeting.textContent =
            `Hey, ${nickname || "little toy"}! Ready to play? ♡`;
    }

    // Tampilkan status misi
    const completedMissions = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    document.querySelectorAll(".world-card").forEach(function (card, index) {

        const missionNumber = String(index + 1);
        const button = card.querySelector(".mission-button");

        if (!button) return;

        if (completedMissions.includes(missionNumber)) {
            button.textContent = "COMPLETED ✓";
            button.classList.add("mission-completed");
        }

    });

});
