
// ===================================
// 42 STORY 3 - MY TOY ID
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const nickname = localStorage.getItem("playerNickname") || "YOUR NICKNAME";
    const nicknameElement = document.getElementById("passportNickname");

    if (nicknameElement) {
        nicknameElement.textContent = nickname;
    }

    // TOY ID NUMBER
    let number = localStorage.getItem("passportNumber");

    if (!number) {
        number = "42-" + Math.floor(100000 + Math.random() * 900000);
        localStorage.setItem("passportNumber", number);
    }

    const numberElement = document.getElementById("passportNumber");

    if (numberElement) {
        numberElement.textContent = number;
    }

    // MISSION 4 WISH
    const toyWish = document.getElementById("toyWish");
    const savedWish = localStorage.getItem("twsLetter");

    if (toyWish) {
        toyWish.textContent = savedWish
            ? `"${savedWish}"`
            : "Your wish will appear here ♡";
    }

    // MISSION STAMPS
    let collectedStamps = [];

    try {
        collectedStamps = JSON.parse(
            localStorage.getItem("collectedStamps") || "[]"
        ).map(String);
    } catch (error) {
        collectedStamps = [];
    }

    const stampElements = document.querySelectorAll(".mini-stamp");

    stampElements.forEach(function (stamp) {
        const stampNumber = stamp.dataset.stamp;
        const stampIcon = stamp.querySelector("span");

        if (collectedStamps.includes(stampNumber)) {
            stamp.classList.add("collected");

            if (stampIcon) {
                stampIcon.textContent = "★";
            }
        } else {
            stamp.classList.remove("collected");

            if (stampIcon) {
                stampIcon.textContent = "✦";
            }
        }
    });

    // MISSION PROGRESS
    const totalMissions = 4;
    const collectedCount = collectedStamps.length;
    const progress = document.getElementById("toyMissionProgress");

    if (progress) {
        progress.textContent =
            `${collectedCount} / ${totalMissions} MISSIONS COMPLETED`;
    }

    // TOY STATUS
    const toyStatus = document.getElementById("toyStatus");
    const goToMissions = document.getElementById("goToMissions");
    const saveToyId = document.getElementById("saveToyId");

    if (collectedCount >= totalMissions) {
        if (toyStatus) {
            toyStatus.textContent = "ADVENTURE COMPLETED ♡";
        }

        if (goToMissions) {
            goToMissions.hidden = true;
        }

        if (saveToyId) {
            saveToyId.hidden = false;
        }
    } else {
        if (toyStatus) {
            toyStatus.textContent = "READY TO PLAY ♡";
        }

        if (goToMissions) {
            goToMissions.hidden = false;
        }

        if (saveToyId) {
            saveToyId.hidden = true;
        }
    }

    // PHOTO UPLOAD
    const photoUpload = document.getElementById("toyPhotoUpload");
    const toyPhoto = document.getElementById("toyPhoto");
    const toyAvatar = document.getElementById("toyAvatar");

    // Support both old and new photo keys
    const savedPhoto =
        localStorage.getItem("toyIdPhoto") ||
        localStorage.getItem("passportPhoto");

    function displayPhoto(photoData) {
        if (!toyPhoto || !toyAvatar || !photoData) return;

        toyPhoto.src = photoData;
        toyPhoto.style.display = "block";
        toyAvatar.style.display = "none";
    }

    if (savedPhoto) {
        displayPhoto(savedPhoto);
    }

    if (photoUpload) {
        photoUpload.addEventListener("change", function (event) {
            const file = event.target.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("Please choose an image file.");
                return;
            }

            const reader = new FileReader();

            reader.onload = function (e) {
                const imageData = e.target.result;

                try {
                    localStorage.setItem("toyIdPhoto", imageData);
                    localStorage.setItem("passportPhoto", imageData);
                } catch (error) {
                    alert("The image is too large. Please choose a smaller photo.");
                    return;
                }

                displayPhoto(imageData);
            };

            reader.readAsDataURL(file);
        });
    }

    // SIGNATURE
    const canvas = document.getElementById("signatureCanvas");
    const clearSignature = document.getElementById("clearSignature");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        let drawing = false;
        let hasSignature = false;

        ctx.strokeStyle = "#26364a";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Support old and new signature keys
        const savedSignature =
            localStorage.getItem("toyIdSignature") ||
            localStorage.getItem("passportSignature");

        if (savedSignature) {
            const savedImage = new Image();

            savedImage.onload = function () {
                ctx.drawImage(savedImage, 0, 0);
                hasSignature = true;
            };

            savedImage.src = savedSignature;
        }

        function getPosition(event) {
            const rect = canvas.getBoundingClientRect();

            return {
                x: (event.clientX - rect.left) *
                    (canvas.width / rect.width),

                y: (event.clientY - rect.top) *
                    (canvas.height / rect.height)
            };
        }

        canvas.addEventListener("pointerdown", function (event) {
            event.preventDefault();

            drawing = true;

            if (canvas.setPointerCapture) {
                canvas.setPointerCapture(event.pointerId);
            }

            const position = getPosition(event);

            ctx.beginPath();
            ctx.moveTo(position.x, position.y);
        });

        canvas.addEventListener("pointermove", function (event) {
            if (!drawing) return;

            event.preventDefault();

            const position = getPosition(event);

            ctx.lineTo(position.x, position.y);
            ctx.stroke();

            hasSignature = true;
        });

        function finishDrawing() {
            if (!drawing) return;

            drawing = false;
            ctx.closePath();

            if (hasSignature) {
                const signatureData = canvas.toDataURL("image/png");

                localStorage.setItem("toyIdSignature", signatureData);
                localStorage.setItem("passportSignature", signatureData);
            }
        }

        canvas.addEventListener("pointerup", finishDrawing);
        canvas.addEventListener("pointercancel", finishDrawing);
        canvas.addEventListener("lostpointercapture", finishDrawing);

        if (clearSignature) {
            clearSignature.addEventListener("click", function () {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                hasSignature = false;

                localStorage.removeItem("toyIdSignature");
                localStorage.removeItem("passportSignature");
            });
        }
    }

    // SAVE TOY ID CARD
    if (saveToyId) {
        saveToyId.addEventListener("click", async function () {
            const card = document.getElementById("toyIdCard");

            if (!card) return;

            if (typeof html2canvas === "undefined") {
                alert("Image export is unavailable. Please check your internet connection.");
                return;
            }

            try {
                const canvasImage = await html2canvas(card, {
                    scale: 3,
                    backgroundColor: null,
                    useCORS: true
                });

                const imageBlob = await new Promise(resolve => {
                    canvasImage.toBlob(resolve, "image/png");
                });

                if (!imageBlob) {
                    throw new Error("Unable to create image.");
                }

                const imageFile = new File(
                    [imageBlob],
                    "my-toy-id-card.png",
                    { type: "image/png" }
                );

                if (
                    navigator.canShare &&
                    navigator.canShare({ files: [imageFile] })
                ) {
                    await navigator.share({
                        files: [imageFile],
                        title: "My Toy ID Card",
                        text: "My 42 STORY 3 Adventure ♡"
                    });
                } else {
                    const imageURL = URL.createObjectURL(imageBlob);
                    const downloadLink = document.createElement("a");

                    downloadLink.href = imageURL;
                    downloadLink.download = "my-toy-id-card.png";
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                    downloadLink.remove();

                    setTimeout(function () {
                        URL.revokeObjectURL(imageURL);
                    }, 1000);
                }

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(error);
                    alert("Sorry! Your Toy ID could not be saved.");
                }
            }
        });
    }

});
