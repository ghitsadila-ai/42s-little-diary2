
// ===================================
// 42 STORY 3 - PLAYER REGISTRATION
// Google Sheets Database Connection
// ===================================

const API_URL = "https://script.google.com/macros/s/AKfycbzKnlc5UdLJ1jUILvzIxVVtmqT3gTnV34nj9P9Bx0ZdF1pux0hs7NhF4n_28nvZ-L8H/exec";

const registerForm = document.getElementById("registerForm");

const PROFILE_KEY = "42_story3_profiles";
const ACTIVE_USER_KEY = "42_story3_active_username";

const PLAYER_KEYS = [
    "playerNickname",
    "playerUsername",
    "passportNumber",
    "currentMission",
    "completedMissions",
    "collectedStamps",
    "twsLetter",
    "passportPhoto",
    "passportSignature",
    "toyIdPhoto",
    "toyIdSignature",
    "mission1GameState",
    "mission2GameState",
    "mission3GameState",
    "mission4GameState"
];

// ===================================
// SEND DATA TO GOOGLE SHEETS
// ===================================

async function sendToDatabase(data) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Could not connect to the database.");
    }

    return await response.json();
}

// ===================================
// USERNAME
// ===================================

function normalizeUsername(username) {
    return username
        .trim()
        .replace(/^@/, "")
        .toLowerCase();
}

// ===================================
// LOCAL PLAYER PROFILES
// ===================================

function getProfiles() {
    try {
        return JSON.parse(
            localStorage.getItem(PROFILE_KEY) || "{}"
        );
    } catch (error) {
        return {};
    }
}

function saveCurrentPlayer(profiles, username) {
    if (!username) return;

    const profile = {};

    PLAYER_KEYS.forEach(key => {
        const value = localStorage.getItem(key);

        if (value !== null) {
            profile[key] = value;
        }
    });

    profiles[username] = profile;

    try {
        localStorage.setItem(
            PROFILE_KEY,
            JSON.stringify(profiles)
        );
    } catch (error) {

        delete profile.passportPhoto;
        delete profile.passportSignature;
        delete profile.toyIdPhoto;
        delete profile.toyIdSignature;

        profiles[username] = profile;

        try {
            localStorage.setItem(
                PROFILE_KEY,
                JSON.stringify(profiles)
            );
        } catch (secondError) {
            console.error(
                "Could not save local profile:",
                secondError
            );
        }
    }
}

function loadPlayer(profiles, username) {

    PLAYER_KEYS.forEach(key => {
        localStorage.removeItem(key);
    });

    const profile = profiles[username];

    if (profile) {
        Object.entries(profile).forEach(([key, value]) => {
            localStorage.setItem(key, value);
        });
    }
}

// ===================================
// RESTORE PLAYER FROM DATABASE
// ===================================

function restoreDatabasePlayer(player) {
    if (!player) return;

    if (player.nickname) {
        localStorage.setItem(
            "playerNickname",
            player.nickname
        );
    }

    if (player.xUsername) {
        localStorage.setItem(
            "playerUsername",
            player.xUsername
        );
    }

    if (player.toyId) {
        localStorage.setItem(
            "passportNumber",
            player.toyId
        );
    }

    const completed = [];
    const stamps = [];

    for (let i = 1; i <= 4; i++) {

        const status = player["mission" + i + "Status"];

        if (status === "COMPLETED") {
            completed.push(String(i));
            stamps.push(String(i));
        }
    }

    localStorage.setItem(
        "completedMissions",
        JSON.stringify(completed)
    );

    localStorage.setItem(
        "collectedStamps",
        JSON.stringify(stamps)
    );

    localStorage.setItem(
        "currentMission",
        String(Math.min(completed.length + 1, 4))
    );

    if (player.twsLetter) {
        localStorage.setItem(
            "twsLetter",
            player.twsLetter
        );
    }
}

// ===================================
// REGISTRATION PROCESS
// ===================================

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = registerForm.querySelector(
            'button[type="submit"]'
        );

        const nickname = document
            .getElementById("nickname")
            .value.trim();

        const usernameInput = document
            .getElementById("username")
            .value.trim();

        if (!nickname || !usernameInput) {
            alert("Please fill in all fields!");
            return;
        }

        const username = normalizeUsername(usernameInput);

        if (!/^[a-zA-Z0-9_]{1,15}$/.test(username)) {
            alert(
                "Please enter a valid X username (maximum 15 characters)."
            );
            return;
        }

        const profiles = getProfiles();

        const previousUsername = normalizeUsername(
            localStorage.getItem(ACTIVE_USER_KEY) ||
            localStorage.getItem("playerUsername") ||
            ""
        );

        if (
            previousUsername &&
            previousUsername !== username
        ) {
            saveCurrentPlayer(profiles, previousUsername);
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent =
                "CONNECTING TO TOY FACTORY...";
        }

        try {

            // CHECK EXISTING PLAYER
            let result = await sendToDatabase({
                action: "getPlayer",
                xUsername: username
            });

            let player;

            if (result.success && result.player) {

                // EXISTING PLAYER
                player = result.player;

                loadPlayer(profiles, username);

                restoreDatabasePlayer(player);

                if (player.nickname) {
                    localStorage.setItem(
                        "playerNickname",
                        player.nickname
                    );
                }

            } else {

                // NEW PLAYER
                loadPlayer(profiles, username);

                result = await sendToDatabase({
                    action: "register",
                    xUsername: username,
                    nickname: nickname
                });

                if (!result.success) {
                    throw new Error(
                        result.message || "Registration failed."
                    );
                }

                player = result.player;

                if (player) {
                    restoreDatabasePlayer(player);
                }

                localStorage.setItem(
                    "playerNickname",
                    nickname
                );
            }

            // SAVE PLAYER IDENTITY
            localStorage.setItem(
                "playerUsername",
                username
            );

            localStorage.setItem(
                ACTIVE_USER_KEY,
                username
            );

            if (player && player.toyId) {
                localStorage.setItem(
                    "passportNumber",
                    player.toyId
                );
            }

            if (!localStorage.getItem("passportNumber")) {

                const number =
                    "42-" +
                    Math.floor(100000 + Math.random() * 900000);

                localStorage.setItem(
                    "passportNumber",
                    number
                );
            }

            saveCurrentPlayer(profiles, username);

            // GO TO TOY ID
            window.location.href = "passport.html";

        } catch (error) {

            console.error("Registration error:", error);

            alert(
                "Unable to connect to the 42 STORY 3 database.\n\n" +
                "Please check your internet connection and try again.\n\n" +
                "Details: " + error.message
            );

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent =
                    "CREATE MY TOY ID →";
            }
        }

    });

}
