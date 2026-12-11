
// =====================================
// 42'S LITTLE DIARY
// MAIN JAVASCRIPT
// =====================================


// 1. LANDING PAGE
const startButton = document.getElementById("startButton");

if (startButton) {
    startButton.addEventListener("click", function () {
        window.location.href = "register.html";
    });
}


// 2. REGISTRATION PAGE
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nickname = document
            .getElementById("nickname")
            .value.trim();

        const username = document
            .getElementById("username")
            .value.trim();

        if (!nickname || !username) {
            alert("Please complete all fields!");
            return;
        }

        // Save player information temporarily
        localStorage.setItem("playerNickname", nickname);
        localStorage.setItem("playerUsername", username);

        // Go to passport page
        window.location.href = "passport.html";

    });

}


// 3. PASSPORT PAGE
const passportNickname = document.getElementById("passportNickname");

if (passportNickname) {

    const nickname =
        localStorage.getItem("playerNickname") || "42";

    passportNickname.textContent = nickname;

    // Generate passport number once per browser session
    let passportNumber =
        localStorage.getItem("passportNumber");

    if (!passportNumber) {

        passportNumber =
            "42-" + Math.floor(100000 + Math.random() * 900000);

        localStorage.setItem(
            "passportNumber",
            passportNumber
        );

    }

    document.getElementById("passportNumber").textContent =
        passportNumber;

}


// 4. PASSPORT TO MISSION BOARD
const goToMissions = document.getElementById("goToMissions");

if (goToMissions) {

    goToMissions.addEventListener("click", function () {

        window.location.href = "missions.html";

    });

}


// 5. MISSION BOARD
const playerGreeting = document.getElementById("playerGreeting");

if (playerGreeting) {

    const nickname =
        localStorage.getItem("playerNickname") || "42";

    playerGreeting.textContent = "Hello, " + nickname + "! ♡";

}


// 6. MISSION BUTTONS (TEMPORARY)
const missionButtons =
    document.querySelectorAll(".mission-button");

missionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const missionNumber = button.dataset.mission;

        alert(
            "Mission " + missionNumber +
            " is coming soon! ♡"
        );

    });

});

// =====================================
// STAMP COLLECTION SYSTEM
// =====================================

const stampPage = document.querySelector(".stamp-page");

if (stampPage) {

    // Read collected stamps
    let collectedStamps = JSON.parse(
        localStorage.getItem("collectedStamps") || "[]"
    );

    function updateStampDisplay() {

        let count = 0;

        for (let i = 1; i <= 5; i++) {

            const stamp = document.getElementById("stamp" + i);

            if (collectedStamps.includes(i)) {

                stamp.classList.add("collected");

                stamp.querySelector(".stamp-status").textContent =
                    "✦ COLLECTED ✦";

                count++;

            }

        }

        document.getElementById("stampCount").textContent = count;

        document.getElementById("progressFill").style.width =
            (count / 5 * 100) + "%";

    }

    updateStampDisplay();

}


// Back to passport
const backToPassport = document.getElementById("backToPassport");

if (backToPassport) {

    backToPassport.addEventListener("click", function () {

        window.location.href = "passport.html";

    });

}
