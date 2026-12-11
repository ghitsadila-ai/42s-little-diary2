
// ==========================================
// 42 STORY 3
// MISSION 1, 2, 3 & 4
// GOOGLE SHEETS DATABASE CONNECTED
// ==========================================

const missionTitle = document.getElementById("missionTitle");
const missionDescription = document.getElementById("missionDescription");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const questionProgress = document.getElementById("questionProgress");
const nextQuestion = document.getElementById("nextQuestion");
const backToMissions = document.getElementById("backToMissions");

// ==========================================
// GET MISSION NUMBER FROM URL
// ==========================================

const missionParams = new URLSearchParams(window.location.search);

const missionNumber =
    missionParams.get("mission") ||
    localStorage.getItem("currentMission");

if (missionNumber) {
    localStorage.setItem("currentMission", missionNumber);
}

// ==========================================
// GOOGLE SHEETS DATABASE CONNECTION
// ==========================================

const DATABASE_URL = "https://script.google.com/macros/s/AKfycbzKnlc5UdLJ1jUILvzIxVVtmqT3gTnV34nj9P9Bx0ZdF1pux0hs7NhF4n_28nvZ-L8H/exec";

async function sendMissionToDatabase(data) {
    const response = await fetch(DATABASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Database connection failed. HTTP " + response.status);
    }

    return await response.json();
}

// ==========================================
// QUESTION BANK
// ==========================================

const missionData = {

    // MISSION 1: TWS KNOWLEDGE STATION

    "1": {
        title: "TWS Knowledge Station",
        description: "How well do you know TWS?",

        questions: [
            {
                question: "What is the official debut song of TWS?",
                options: ["plot twist", "Oh Mymy : 7s", "BFF", "Unplugged Boy"],
                answer: "plot twist"
            },
            {
                question: "How many members are there in TWS?",
                options: ["Five", "Six", "Seven", "Eight"],
                answer: "Six"
            },
            {
                question: "What does TWS stand for?",
                options: [
                    "Twenty Four Seven With Us",
                    "Together With Stars",
                    "Twenty Seven With Stars",
                    "Tomorrow With Someone"
                ],
                answer: "Twenty Four Seven With Us"
            },
            {
                question: "What is the official fandom name of TWS?",
                options: ["42", "CARAT", "MOA", "ONEDOOR"],
                answer: "42"
            },
            {
                question: "Which company manages TWS?",
                options: [
                    "PLEDIS Entertainment",
                    "JYP Entertainment",
                    "SM Entertainment",
                    "YG Entertainment"
                ],
                answer: "PLEDIS Entertainment"
            },
            {
                question: "What year did TWS make their official debut?",
                options: ["2022", "2023", "2024", "2025"],
                answer: "2024"
            },
            {
                question: "Which of these is a member of TWS?",
                options: ["Shinyu", "Soobin", "Sunghoon", "Anton"],
                answer: "Shinyu"
            },
            {
                question: "Which of these is NOT a TWS member?",
                options: ["Dohoon", "Youngjae", "Jihoon", "Yeonjun"],
                answer: "Yeonjun"
            },
            {
                question: "What is the name of TWS's debut mini album?",
                options: [
                    "Sparkling Blue",
                    "Summer Beat!",
                    "Last Bell",
                    "TRY WITH US"
                ],
                answer: "Sparkling Blue"
            },
            {
                question: "Which member is known by the name Kyungmin?",
                options: ["Kyungmin", "Hanjin", "Youngjae", "Jihoon"],
                answer: "Kyungmin"
            },
            {
                question: "Which member is the leader of TWS?",
                options: ["Shinyu", "Dohoon", "Jihoon", "Youngjae"],
                answer: "Shinyu"
            },
            {
                question: "Which member's name is Hanjin?",
                options: ["Hanjin", "Shinyu", "Dohoon", "Kyungmin"],
                answer: "Hanjin"
            },
            {
                question: "Which album contains the song 'plot twist'?",
                options: [
                    "Sparkling Blue",
                    "Summer Beat!",
                    "Last Bell",
                    "play hard"
                ],
                answer: "Sparkling Blue"
            },
            {
                question: "Which member is the youngest in TWS?",
                options: ["Kyungmin", "Hanjin", "Jihoon", "Youngjae"],
                answer: "Kyungmin"
            },
            {
                question: "What is TWS's fandom name?",
                options: ["42", "TWS Together", "Blue Stars", "Twenty Four"],
                answer: "42"
            }
        ]
    },

    // MISSION 2: MELODY TOWN

    "2": {
        title: "Melody Town",
        description: "Can you recognize TWS songs and albums?",

        questions: [
            {
                question: "Which song marked TWS's official debut?",
                options: ["BFF", "plot twist", "First Hooky", "Unplugged Boy"],
                answer: "plot twist"
            },
            {
                question: "Which song is the title track of SUMMER BEAT!?",
                options: [
                    "hey! hey!",
                    "Double Take",
                    "If I'm S, Can You Be My N?",
                    "Keep on"
                ],
                answer: "If I'm S, Can You Be My N?"
            },
            {
                question: "Which song belongs to the album Sparkling Blue?",
                options: ["BFF", "Fire Confetti", "YOU+ME=7942", "Last Festival"],
                answer: "BFF"
            },
            {
                question: "Which song was released before TWS's official debut?",
                options: ["plot twist", "Oh Mymy : 7s", "BFF", "First Hooky"],
                answer: "Oh Mymy : 7s"
            },
            {
                question: "What is the title track of Last Bell?",
                options: ["Comma,", "You, You", "Last Festival", "Double Take"],
                answer: "Last Festival"
            },
            {
                question: "Which song is included in TRY WITH US?",
                options: ["Freestyle", "BFF", "First Hooky", "Last Festival"],
                answer: "Freestyle"
            },
            {
                question: "Which song appears in SUMMER BEAT!?",
                options: ["Comma,", "Last Festival", "YOU+ME=7942", "plot twist"],
                answer: "YOU+ME=7942"
            },
            {
                question: "What is the title track of the album play hard?",
                options: ["OVERDRIVE", "Countdown!", "Last Festival", "plot twist"],
                answer: "OVERDRIVE"
            },
            {
                question: "Which song belongs to Last Bell?",
                options: ["BFF", "Comma,", "Freestyle", "Oh Mymy : 7s"],
                answer: "Comma,"
            },
            {
                question: "Which song is included in Sparkling Blue?",
                options: ["Countdown!", "First Hooky", "OVERDRIVE", "Last Festival"],
                answer: "First Hooky"
            },
            {
                question: "What is the title track of TRY WITH US?",
                options: ["Freestyle", "Countdown!", "OVERDRIVE", "Last Festival"],
                answer: "Countdown!"
            },
            {
                question: "Which song is NOT included in SUMMER BEAT!?",
                options: [
                    "If I'm S, Can You Be My N?",
                    "hey! hey!",
                    "YOU+ME=7942",
                    "Last Festival"
                ],
                answer: "Last Festival"
            },
            {
                question: "Which song is included in the single album TO US?",
                options: ["WE UP", "plot twist", "BFF", "OVERDRIVE"],
                answer: "WE UP"
            },
            {
                question: "Which of these is a TWS Japanese release?",
                options: [
                    "はじめまして (Hajimemashite)",
                    "Last Festival",
                    "Freestyle",
                    "BFF"
                ],
                answer: "はじめまして (Hajimemashite)"
            },
            {
                question: "What is the title track of NO TRAGEDY?",
                options: ["OVERDRIVE", "You, You", "Countdown!", "Last Festival"],
                answer: "You, You"
            }
        ]
    },

    // MISSION 3: MEMBER MYSTERY ISLAND

    "3": {
        title: "Member Mystery Island",
        description: "Remember those little moments from TWS:CLUB?",

        questions: [
            {
                question: "In the dorm-life episode, which member danced alone in an empty room without music?",
                options: ["Shinyu", "Dohoon", "Youngjae", "Hanjin"],
                answer: "Dohoon"
            },
            {
                question: "Which member is often seen being playful with the other members?",
                options: ["Shinyu", "Dohoon", "Youngjae", "Jihoon"],
                answer: "Dohoon"
            },
            {
                question: "Which member is known for his love of food?",
                options: ["Hanjin", "Kyungmin", "Youngjae", "Shinyu"],
                answer: "Youngjae"
            },
            {
                question: "Which member is from China?",
                options: ["Shinyu", "Hanjin", "Jihoon", "Dohoon"],
                answer: "Hanjin"
            },
            {
                question: "Which member is the youngest?",
                options: ["Jihoon", "Kyungmin", "Hanjin", "Youngjae"],
                answer: "Kyungmin"
            },
            {
                question: "Which member is known for his tall height?",
                options: ["Shinyu", "Dohoon", "Jihoon", "Hanjin"],
                answer: "Shinyu"
            },
            {
                question: "Which member has the nickname 'Shinyu'?",
                options: ["Shinyu", "Youngjae", "Dohoon", "Kyungmin"],
                answer: "Shinyu"
            },
            {
                question: "Which member is known for his bright smile?",
                options: ["Youngjae", "Shinyu", "Hanjin", "Jihoon"],
                answer: "Youngjae"
            },
            {
                question: "Which member's birthday is in January?",
                options: ["Shinyu", "Dohoon", "Hanjin", "Kyungmin"],
                answer: "Shinyu"
            },
            {
                question: "Which member is known for his energetic personality?",
                options: ["Jihoon", "Shinyu", "Hanjin", "Youngjae"],
                answer: "Jihoon"
            },
            {
                question: "Which member is known for his calm personality?",
                options: ["Shinyu", "Dohoon", "Jihoon", "Kyungmin"],
                answer: "Shinyu"
            },
            {
                question: "Which member is known for his cute expressions?",
                options: ["Kyungmin", "Shinyu", "Dohoon", "Hanjin"],
                answer: "Kyungmin"
            },
            {
                question: "Which member is known for his playful side?",
                options: ["Dohoon", "Shinyu", "Hanjin", "Jihoon"],
                answer: "Dohoon"
            },
            {
                question: "Which member is known for his gentle personality?",
                options: ["Hanjin", "Dohoon", "Jihoon", "Youngjae"],
                answer: "Hanjin"
            },
            {
                question: "Which member is known for his cheerful energy?",
                options: ["Youngjae", "Shinyu", "Kyungmin", "Hanjin"],
                answer: "Youngjae"
            }
        ]
    }
};

// ==========================================
// GAME VARIABLES
// ==========================================

let questions = [];
let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let playerAnswers = [];

const gameKey = "mission" + missionNumber + "GameState";
const completedKey = "completedMissions";
const stampsKey = "collectedStamps";

// ==========================================
// SHUFFLE FUNCTION
// ==========================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// ==========================================
// START MISSION
// ==========================================

function startMission() {

    const data = missionData[missionNumber];

    missionTitle.textContent = data.title;
    missionDescription.textContent = data.description;

    const completed = JSON.parse(
        localStorage.getItem(completedKey) || "[]"
    ).map(String);

    if (completed.includes(String(missionNumber))) {
        showAlreadyCompleted();
        return;
    }

    const savedGame = localStorage.getItem(gameKey);

    if (savedGame) {
        const game = JSON.parse(savedGame);

        questions = game.questions;
        currentQuestion = game.currentQuestion;
        score = game.score;
        playerAnswers = game.playerAnswers || [];

        showQuestion();
        return;
    }

    // Choose 5 random questions from 15
    const selectedQuestions = shuffleArray(data.questions).slice(0, 5);

    // Shuffle answer options
    questions = selectedQuestions.map(function(question) {
        return {
            question: question.question,
            options: shuffleArray(question.options),
            answer: question.answer
        };
    });

    currentQuestion = 0;
    score = 0;
    playerAnswers = [];

    saveGame();
    showQuestion();
}

// ==========================================
// SAVE GAME PROGRESS LOCALLY
// ==========================================

function saveGame() {

    const game = {
        questions: questions,
        currentQuestion: currentQuestion,
        score: score,
        playerAnswers: playerAnswers
    };

    localStorage.setItem(gameKey, JSON.stringify(game));
}

// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    if (currentQuestion >= questions.length) {
        finishMission();
        return;
    }

    selectedAnswer = playerAnswers[currentQuestion] || null;

    const question = questions[currentQuestion];

    questionText.textContent = question.question;

    questionProgress.textContent =
        "QUESTION " + (currentQuestion + 1) +
        " OF " + questions.length;

    answerOptions.innerHTML = "";

    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "answer-option";
        button.type = "button";

        button.style.display = "block";
        button.style.width = "100%";
        button.style.padding = "15px";
        button.style.margin = "10px 0";
        button.style.cursor = "pointer";

        if (selectedAnswer === option) {
            button.style.background = "#dcecf5";
            button.style.borderColor = "#527b9b";
        }

        button.addEventListener("click", function() {
            chooseAnswer(option);
        });

        answerOptions.appendChild(button);
    });

    nextQuestion.disabled = !selectedAnswer;

    nextQuestion.textContent =
        currentQuestion === questions.length - 1
        ? "FINISH MISSION ♡"
        : "NEXT QUESTION →";
}

// ==========================================
// CHOOSE ANSWER
// ==========================================

function chooseAnswer(option) {

    selectedAnswer = option;
    playerAnswers[currentQuestion] = option;

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(function(button) {

        button.style.background = "#ffffff";
        button.style.borderColor = "#d6e5ee";

        if (button.textContent === option) {
            button.style.background = "#dcecf5";
            button.style.borderColor = "#527b9b";
        }
    });

    nextQuestion.disabled = false;

    saveGame();
}

// ==========================================
// NEXT QUESTION
// ==========================================

nextQuestion.addEventListener("click", function() {

    if (missionNumber === "4") return;

    if (currentQuestion >= questions.length) return;

    if (!selectedAnswer) {
        alert("Please choose your answer first!");
        return;
    }

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score += 20;
    }

    currentQuestion++;
    selectedAnswer = null;

    saveGame();

    if (currentQuestion >= questions.length) {
        finishMission();
    } else {
        showQuestion();
    }
});

// ==========================================
// FINISH QUIZ MISSION
// SAVE SCORE TO GOOGLE SHEETS
// ==========================================

let finishingMission = false;

async function finishMission() {

    if (finishingMission) return;

    const username = localStorage.getItem("playerUsername");

    if (!username) {
        alert("Player username not found. Please register again.");
        return;
    }

    finishingMission = true;
    nextQuestion.disabled = true;
    nextQuestion.textContent = "SAVING YOUR SCORE...";

    try {

        const result = await sendMissionToDatabase({
            action: "completeMission",
            xUsername: username,
            mission: Number(missionNumber),
            score: score
        });

        if (!result.success) {

            if (result.alreadyCompleted) {
                localStorage.removeItem(gameKey);
                showAlreadyCompleted();
                return;
            }

            throw new Error(
                result.message || "Could not save your mission score."
            );
        }

        // Database confirmed: now update local progress
        localStorage.removeItem(gameKey);

        const completed = JSON.parse(
            localStorage.getItem(completedKey) || "[]"
        ).map(String);

        if (!completed.includes(String(missionNumber))) {
            completed.push(String(missionNumber));
        }

        localStorage.setItem(
            completedKey,
            JSON.stringify(completed)
        );

        const stamps = JSON.parse(
            localStorage.getItem(stampsKey) || "[]"
        ).map(String);

        if (!stamps.includes(String(missionNumber))) {
            stamps.push(String(missionNumber));
        }

        localStorage.setItem(
            stampsKey,
            JSON.stringify(stamps)
        );

        questionText.textContent = "MISSION COMPLETED! ♡";

        answerOptions.innerHTML = `
            <h2>${score} / 100</h2>
            <p>You did it! Your journey continues.</p>
            <p>One new stamp has been added to your passport!</p>
            <div style="font-size:50px; margin:20px;">✦</div>
        `;

        questionProgress.textContent =
            "MISSION " + missionNumber + " COMPLETED";

        nextQuestion.style.display = "none";

        backToMissions.textContent =
            "BACK TO DESTINATIONS →";

    } catch (error) {

        console.error("Mission database error:", error);

        alert(
            "Your score could not be saved to the database.\n\n" +
            error.message +
            "\n\nYour answers are still saved. Please try finishing again."
        );

        nextQuestion.style.display = "none";

        const retryButton = document.createElement("button");

        retryButton.type = "button";
        retryButton.textContent = "RETRY SAVING SCORE ♡";
        retryButton.className = "answer-option";

        retryButton.style.cssText =
            "display:block;width:100%;padding:15px;margin:10px 0;cursor:pointer;";

        retryButton.addEventListener("click", function() {
            retryButton.remove();
            nextQuestion.style.display = "inline-block";
            finishMission();
        });

        answerOptions.appendChild(retryButton);

    } finally {
        finishingMission = false;
    }
}

// ==========================================
// ALREADY COMPLETED
// ==========================================

function showAlreadyCompleted() {

    questionText.textContent =
        "YOU'VE ALREADY COMPLETED THIS MISSION!";

    answerOptions.innerHTML = `
        <div style="font-size:50px; margin:20px;">✦</div>
        <p>Your stamp is already in your passport.</p>
        <p>Thank you for completing this little journey!</p>
    `;

    questionProgress.textContent = "MISSION COMPLETED";

    nextQuestion.style.display = "none";

    backToMissions.textContent =
        "BACK TO DESTINATIONS →";
}

// ==========================================
// LETTER STATION: HELPER
// ==========================================

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ==========================================
// MISSION 4: LETTER STATION
// ==========================================

function startLetterMission() {

    missionTitle.textContent = "Letter Station";

    missionDescription.textContent =
        "Leave a little wish for TWS. It will appear in your passport ♡";

    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    ).map(String);

    if (completed.includes("4")) {
        showLetterCompleted();
        return;
    }

    const savedLetter = localStorage.getItem("twsLetter") || "";

    questionProgress.textContent = "YOUR LITTLE MESSAGE ♡";

    questionText.textContent =
        "What would you like TWS to know? Write your wish or little message here.";

    answerOptions.innerHTML = `
        <div class="letter-paper">
            <p class="letter-greeting">
                Dear TWS,
            </p>

            <textarea
                id="letterInput"
                maxlength="1500"
                placeholder="To TWS, thank you for making my days brighter..."
            >${escapeHTML(savedLetter)}</textarea>

            <div class="letter-footer">
                <span id="letterCount">0 / 1500</span>
                <span>With love, from 42 ♡</span>
            </div>
        </div>
    `;

    const letterInput = document.getElementById("letterInput");
    const letterCount = document.getElementById("letterCount");

    letterCount.textContent =
        letterInput.value.length + " / 1500";

    letterInput.addEventListener("input", function() {

        letterCount.textContent =
            letterInput.value.length + " / 1500";

        localStorage.setItem("twsLetter", letterInput.value);
    });

    nextQuestion.style.display = "inline-block";
    nextQuestion.disabled = false;
    nextQuestion.textContent = "SEAL MY LETTER ♡";

    nextQuestion.onclick = function() {

        const letter = letterInput.value.trim();

        if (letter.length < 20) {
            alert("Write a little more before sealing your letter! ♡");
            return;
        }

        localStorage.setItem("twsLetter", letter);

        completeLetterMission();
    };
}

// ==========================================
// COMPLETE LETTER MISSION
// SAVE LETTER + STATUS TO GOOGLE SHEETS
// ==========================================

let finishingLetter = false;

async function completeLetterMission() {

    if (finishingLetter) return;

    const username = localStorage.getItem("playerUsername");
    const letter = localStorage.getItem("twsLetter") || "";

    if (!username) {
        alert("Player username not found. Please register again.");
        return;
    }

    finishingLetter = true;
    nextQuestion.disabled = true;
    nextQuestion.textContent = "SEALING YOUR LETTER...";

    try {

        // Save letter to Google Sheets
        const letterResult = await sendMissionToDatabase({
            action: "updatePassport",
            xUsername: username,
            twsLetter: letter
        });

        if (!letterResult.success) {
            throw new Error(
                letterResult.message || "Could not save your letter."
            );
        }

        // Mark Mission 4 as completed
        const result = await sendMissionToDatabase({
            action: "completeMission",
            xUsername: username,
            mission: 4,
            score: 0
        });

        if (!result.success) {

            if (result.alreadyCompleted) {
                showLetterCompleted();
                return;
            }

            throw new Error(
                result.message || "Could not complete Mission 4."
            );
        }

        const completed = JSON.parse(
            localStorage.getItem("completedMissions") || "[]"
        ).map(String);

        if (!completed.includes("4")) {
            completed.push("4");
        }

        localStorage.setItem(
            "completedMissions",
            JSON.stringify(completed)
        );

        const stamps = JSON.parse(
            localStorage.getItem("collectedStamps") || "[]"
        ).map(String);

        if (!stamps.includes("4")) {
            stamps.push("4");
        }

        localStorage.setItem(
            "collectedStamps",
            JSON.stringify(stamps)
        );

        questionText.textContent = "YOUR LETTER HAS BEEN SEALED! ♡";

        answerOptions.innerHTML = `
            <div class="sealed-letter">
                <div class="envelope-icon">✉</div>
                <h2>Dear 42,</h2>
                <p>Your little wish has been saved for your passport.</p>
                <p>Thank you for sharing your love with TWS.</p>
                <div class="letter-stamp">✦ 42 ♡ TWS ✦</div>
                <p class="letter-signature">With love, always.</p>
            </div>
        `;

        questionProgress.textContent = "MISSION 04 COMPLETED";

        nextQuestion.style.display = "none";

        backToMissions.textContent = "BACK TO DESTINATIONS →";

        setTimeout(function() {
            window.location.href = "stamps.html";
        }, 1500);

    } catch (error) {

        console.error("Letter database error:", error);

        alert(
            "Your letter could not be saved to the database.\n\n" +
            error.message +
            "\n\nPlease try again. Your letter is still saved in this browser."
        );

        nextQuestion.disabled = false;
        nextQuestion.textContent = "TRY SEALING AGAIN ♡";

    } finally {
        finishingLetter = false;
    }
}

// ==========================================
// LETTER ALREADY COMPLETED
// ==========================================

function showLetterCompleted() {

    questionText.textContent = "YOUR LETTER IS ALREADY SEALED! ♡";

    answerOptions.innerHTML = `
        <div class="sealed-letter">
            <div class="envelope-icon">✉</div>
            <h2>Thank you, 42!</h2>
            <p>Your letter is saved in your little diary and ready for your passport.</p>
            <div class="letter-stamp">✦ 42 ♡ TWS ✦</div>
        </div>
    `;

    questionProgress.textContent = "MISSION COMPLETED";

    nextQuestion.style.display = "none";

    backToMissions.textContent = "BACK TO DESTINATIONS →";
}

// ==========================================
// BACK TO MISSIONS
// ==========================================

backToMissions.addEventListener("click", function() {
    window.location.href = "missions.html";
});

// ==========================================
// RUN GAME
// ==========================================

if (!missionNumber || (!missionData[missionNumber] && missionNumber !== "4")) {

    questionText.textContent =
        "Mission not found. Please return to destinations.";

    answerOptions.innerHTML = "";
    nextQuestion.style.display = "none";

} else if (missionNumber === "4") {

    startLetterMission();

} else {

    nextQuestion.onclick = null;
    nextQuestion.style.display = "inline-block";

    startMission();
}
