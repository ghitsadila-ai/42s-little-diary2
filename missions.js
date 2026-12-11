
document.addEventListener("DOMContentLoaded", function () {

    // Greeting pemain
    const nickname = localStorage.getItem("playerNickname");
    const greeting = document.getElementById("playerGreeting");

    if (greeting) {
        greeting.textContent =
            `Hey, ${nickname || "little toy"}! Ready to play? ♡`;
    }

    // Buka masing-masing area permainan
    const missionButtons =
        document.querySelectorAll(".mission-button");

    missionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const missionNumber =
                button.getAttribute("data-mission");

            localStorage.setItem("currentMission", missionNumber);

            window.location.href = "mission.html";

        });

    });

    // Buka koleksi
    const collectionButton =
        document.getElementById("viewCollection");

    if (collectionButton) {
        collectionButton.addEventListener("click", function () {
            window.location.href = "stamps.html";
        });
    }

});
