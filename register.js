// ======================================
// 42 STORY 3 - PLAYER REGISTRATION
// Google Sheets + Local Player Profiles
// ======================================

const API_URL = "https://script.google.com/macros/s/AKfycbzKnlc5UdLJ1jUILvzIxVVtmqT3gTnV34nj9P9Bx0ZdF1pux0hs7NhF4n_28nvZ-L8H/exec";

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

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

function showMessage(message, isError = false) {
    if (!registerMessage) {
        alert(message);
        return;
    }

    registerMessage.textContent = message;
    registerMessage.style.color = isError ? "#b43b3b" : "inherit";
}

function normalizeUsername(username) {
    return username.trim().replace(/^@+/, "").toLowerCase();
}

function getProfiles() {
    try {
        return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
    } catch (error) {
        console.error("Profile storage error:", error);
        return {};
    }
}

function saveProfiles(profiles) {
    try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
        return true;
    } catch (error) {
        console.warn("Profile storage is full. Saving without photo/signature.");

        Object.values(profiles).forEach(profile => {
            delete profile.passportPhoto;
            delete profile.passportSignature;
            delete profile.toyIdPhoto;
            delete profile.toyIdSignature;
        });

        try {
            localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
            return true;
        } catch (secondError) {
            console.error("Unable to save profiles:", secondError);
            return false;
        }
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
    saveProfiles(profiles);
}

function loadPlayer(profiles, username) {
    PLAYER_KEYS.forEach(key => {
        localStorage.removeItem(key);
    });

    const profile = profiles[username];

    if (!profile) return;

    Object.entries(profile).forEach(([key, value]) => {
        if (PLAYER_KEYS.includes(key) && value !== null && value !== undefined) {
            localStorage.setItem(key, value);
        }
    });
}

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

    const result = await response.json();

    if (!result || typeof result !== "object") {
        throw new Error("Invalid response from database.");
    }

    return result;
}

function restoreDatabasePlayer(player) {
    if (!player) return;

    if (player.nickname) {
        localStorage.setItem("playerNickname", player.nickname);
    }

    if (player.xUsername) {
        localStorage.setItem("playerUsername", normalizeUsername(player.xUsername));
    }

    if (player.toyId) {
        localStorage.setItem("passportNumber", player.toyId);
    }

    const completed = [];
    const stamps = [];

    for (let i = 1; i <= 4; i++) {
        const status = String(player["mission" + i + "Status"] || "").toUpperCase();

        if (status === "COMPLETED") {
            completed.push(String(i));
            stamps.push(String(i));
        }
    }

    localStorage.setItem("completedMissions", JSON.stringify(completed));
    localStorage.setItem("collectedStamps", JSON.stringify(stamps));

    const nextMission = completed.length >= 4
        ? 4
        : Math.min(completed.length + 1, 4);

    localStorage.setItem("currentMission", String(nextMission));

    if (player.twsLetter) {
        localStorage.setItem("twsLetter", player.twsLetter);
    }
}

function ensurePlayerDefaults(username, nickname) {
    localStorage.setItem("playerUsername", username);

    if (nickname) {
        localStorage.setItem("playerNickname", nickname);
    }

    if (!localStorage.getItem("passportNumber")) {
        localStorage.setItem(
            "passportNumber",
            "42-" + Math.floor(100000 + Math.random() * 900000)
        );
    }

    if (!localStorage.getItem("completedMissions")) {
        localStorage.setItem("completedMissions", JSON.stringify([]));
    }

    if (!localStorage.getItem("collectedStamps")) {
        localStorage.setItem("collectedStamps", JSON.stringify([]));
    }

    if (!localStorage.getItem("currentMission")) {
        localStorage.setItem("currentMission", "1");
    }
}

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = registerForm.querySelector('button[type="submit"]');

        const nicknameInput = document.getElementById("nickname");
        const usernameInput = document.getElementById("username");

        const nickname = nicknameInput.value.trim();
        const username = normalizeUsername(usernameInput.value);

        if (!nickname || !username) {
            showMessage("Please fill in all fields!", true);
            return;
        }

        if (!/^[a-zA-Z0-9_]{1,15}$/.test(username)) {
            showMessage(
                "Please enter a valid X username (1–15 letters, numbers, or underscores).",
                true
            );
            return;
        }

        const profiles = getProfiles();

        const previousUsername = normalizeUsername(
            localStorage.getItem(ACTIVE_USER_KEY) ||
            localStorage.getItem("playerUsername") ||
            ""
        );

        if (previousUsername && previousUsername !== username) {
            saveCurrentPlayer(profiles, previousUsername);
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "CONNECTING TO TOY FACTORY...";
        }

        showMessage("Checking your toy identity...");

        try {
            // Check whether this X username already exists in Sheets.
            let result = await sendToDatabase({
                action: "getPlayer",
                xUsername: username
            });

            let player = null;

            if (result.success && result.player) {
                // Existing player: restore their saved progress.
                player = result.player;

                loadPlayer(profiles, username);
                restoreDatabasePlayer(player);

                if (player.nickname) {
                    localStorage.setItem("playerNickname", player.nickname);
                } else {
                    localStorage.setItem("playerNickname", nickname);
                }

            } else {
                // New player: prepare a clean profile before registration.
                loadPlayer(profiles, username);

                result = await sendToDatabase({
                    action: "register",
                    xUsername: username,
                    nickname: nickname
                });

                if (!result.success) {
                    throw new Error(result.message || "Registration failed.");
                }

                player = result.player || null;

                if (player) {
                    restoreDatabasePlayer(player);
                }

                localStorage.setItem("playerNickname", nickname);
            }

            ensurePlayerDefaults(
                username,
                localStorage.getItem("playerNickname") || nickname
            );

            if (player && player.toyId) {
                localStorage.setItem("passportNumber", player.toyId);
            }

            localStorage.setItem(ACTIVE_USER_KEY, username);

            saveCurrentPlayer(profiles, username);

            showMessage("Your Toy ID is ready! Let's go!");

            // Move to the Toy ID page.
            window.location.href = "passport.html";

        } catch (error) {
            console.error("Registration error:", error);

            showMessage(
                "Unable to connect to the 42 STORY 3 database. Please check your internet connection and try again. Details: " + error.message,
                true
            );

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "CREATE MY TOY ID →";
            }
        }
    });
}
