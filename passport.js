
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PLAYER INFORMATION
    // =====================================

    const nickname = localStorage.getItem("playerNickname");
    const nicknameElement = document.getElementById("passportNickname");

    if (nicknameElement) {
        nicknameElement.textContent = nickname || "YOUR NICKNAME";
    }

    let number = localStorage.getItem("passportNumber");

    if (!number) {
        number = "42-" + Math.floor(100000 + Math.random() * 900000);
        localStorage.setItem("passportNumber", number);
    }

    const numberElement = document.getElementById("passportNumber");

    if (numberElement) {
        numberElement.textContent = number;
    }

    // =====================================
    // MISSION 4 WISH
    // =====================================

    const toyWish = document.getElementById("toyWish");
    const savedWish = localStorage.getItem("twsLetter");

    if (toyWish) {
        toyWish.textContent = savedWish
            ? `"${savedWish}"`
            : "Your wish will appear here ♡";
    }

    // =====================================
    // MISSION STAMPS
    // =====================================

    let collectedStamps = [];

    try {
        collectedStamps = JSON.parse(
            localStorage.getItem("collectedStamps") || "[]"
        ).map(String);
    } catch (error) {
        collectedStamps = [];
    }

    document.querySelectorAll(".mini-stamp").forEach(function (stamp) {
        const stampNumber = stamp.dataset.stamp;

        if (collectedStamps.includes(stampNumber)) {
            stamp.classList.add("collected");
            stamp.querySelector("span").textContent = "★";
        } else {
            stamp.classList.remove("collected");
            stamp.querySelector("span").textContent = "✦";
        }
    });

    // =====================================
    // MISSION PROGRESS
    // =====================================

    const collectedCount = collectedStamps.length;
    const progress = document.getElementById("toyMissionProgress");

    if (progress) {
        progress.textContent =
            `${collectedCount} / 4 MISSIONS COMPLETED`;
    }

    // =====================================
    // TOY STATUS
    // =====================================

    const toyStatus = document.getElementById("toyStatus");
    const goToMissions = document.getElementById("goToMissions");
    const saveToyId = document.getElementById("saveToyId");

    if (collectedCount >= 4) {
        if (toyStatus) {
            toyStatus.textContent = "ADVENTURE COMPLETED ♡";
        }

        if (goToMissions) goToMissions.hidden = true;
        if (saveToyId) saveToyId.hidden = false;

    } else {
        if (toyStatus) {
            toyStatus.textContent = "READY TO PLAY ♡";
        }

        if (goToMissions) goToMissions.hidden = false;
        if (saveToyId) saveToyId.hidden = true;
    }

    // =====================================
    // NAVIGATION
    // =====================================

    if (goToMissions) {
        goToMissions.addEventListener("click", function () {
            window.location.href = "missions.html";
        });
    }

    const viewStamps = document.getElementById("viewStamps");

    if (viewStamps) {
        viewStamps.addEventListener("click", function () {
            window.location.href = "stamps.html";
        });
    }

    // =====================================
    // PHOTO UPLOAD - MOBILE FRIENDLY
    // =====================================

    const photoUpload = document.getElementById("toyPhotoUpload");
    const toyPhoto = document.getElementById("toyPhoto");
    const toyAvatar = document.getElementById("toyAvatar");

    function displayPhoto(photoData) {
        if (!toyPhoto || !toyAvatar) return;

        toyPhoto.src = photoData;
        toyPhoto.style.display = "block";
        toyAvatar.style.display = "none";
    }

    const savedPhoto = localStorage.getItem("toyIdPhoto");

    if (savedPhoto) {
        displayPhoto(savedPhoto);
    }

    // Compress image before saving to localStorage
    function compressPhoto(file) {
        return new Promise(function (resolve, reject) {
            const image = new Image();
            const objectURL = URL.createObjectURL(file);

            image.onload = function () {
                URL.revokeObjectURL(objectURL);

                const maxSize = 1000;
                let width = image.width;
                let height = image.height;

                if (width > height && width > maxSize) {
                    height = Math.round(height * maxSize / width);
                    width = maxSize;
                } else if (height >= width && height > maxSize) {
                    width = Math.round(width * maxSize / height);
                    height = maxSize;
                }

                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(image, 0, 0, width, height);

                resolve(canvas.toDataURL("image/jpeg", 0.75));
            };

            image.onerror = function () {
                URL.revokeObjectURL(objectURL);
                reject(new Error("This image format could not be opened."));
            };

            image.src = objectURL;
        });
    }

    if (photoUpload) {
        photoUpload.addEventListener("change", async function (event) {
            const file = event.target.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("Please choose an image file.");
                return;
            }

            try {
                const compressedImage = await compressPhoto(file);

                try {
                    localStorage.setItem("toyIdPhoto", compressedImage);
                } catch (storageError) {
                    throw new Error(
                        "Your browser storage is full. Please clear some browser storage and try again."
                    );
                }

                displayPhoto(compressedImage);

                alert("Your toy photo has been saved! ♡");

            } catch (error) {
                console.error(error);
                alert("Photo could not be saved: " + error.message);
            }

            // Allow selecting the same photo again
            event.target.value = "";
        });
    }

    // =====================================
    // SIGNATURE - TOUCH AND MOUSE
    // =====================================

    const signatureCanvas = document.getElementById("signatureCanvas");
    const clearSignature = document.getElementById("clearSignature");

    if (signatureCanvas) {
        const ctx = signatureCanvas.getContext("2d");

        let drawing = false;
        let hasSignature = false;

        ctx.strokeStyle = "#26364a";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const savedSignature = localStorage.getItem("toyIdSignature");

        if (savedSignature) {
            const savedImage = new Image();

            savedImage.onload = function () {
                ctx.drawImage(
                    savedImage,
                    0,
                    0,
                    signatureCanvas.width,
                    signatureCanvas.height
                );

                hasSignature = true;
            };

            savedImage.src = savedSignature;
        }

        function getPosition(event) {
            const rect = signatureCanvas.getBoundingClientRect();

            return {
                x: (event.clientX - rect.left) *
                    (signatureCanvas.width / rect.width),

                y: (event.clientY - rect.top) *
                    (signatureCanvas.height / rect.height)
            };
        }

        signatureCanvas.addEventListener("pointerdown", function (event) {
            event.preventDefault();

            drawing = true;
            signatureCanvas.setPointerCapture(event.pointerId);

            const position = getPosition(event);

            ctx.beginPath();
            ctx.moveTo(position.x, position.y);
        });

        signatureCanvas.addEventListener("pointermove", function (event) {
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
                try {
                    localStorage.setItem(
                        "toyIdSignature",
                        signatureCanvas.toDataURL("image/png")
                    );
                } catch (error) {
                    alert("Signature could not be saved. Browser storage may be full.");
                }
            }
        }

        signatureCanvas.addEventListener("pointerup", finishDrawing);
        signatureCanvas.addEventListener("pointercancel", finishDrawing);
        signatureCanvas.addEventListener("lostpointercapture", finishDrawing);

        if (clearSignature) {
            clearSignature.addEventListener("click", function () {
                ctx.clearRect(
                    0,
                    0,
                    signatureCanvas.width,
                    signatureCanvas.height
                );

                hasSignature = false;
                localStorage.removeItem("toyIdSignature");
            });
        }
    }

    // =====================================
    // SAVE TOY ID CARD - MOBILE & DESKTOP
    // =====================================

    if (saveToyId) {
        saveToyId.addEventListener("click", async function () {
            const card = document.getElementById("toyIdCard");

            if (!card) return;

            if (typeof html2canvas === "undefined") {
                alert("Image export is unavailable. Please check your internet connection.");
                return;
            }

            const originalText = saveToyId.textContent;

            try {
                saveToyId.disabled = true;
                saveToyId.textContent = "PREPARING YOUR TOY ID...";

                const cardCanvas = await html2canvas(card, {
                    scale: 2,
                    backgroundColor: null,
                    useCORS: true,
                    allowTaint: false,
                    logging: false
                });

                const imageBlob = await new Promise(function (resolve) {
                    cardCanvas.toBlob(resolve, "image/png");
                });

                if (!imageBlob) {
                    throw new Error("Could not create the card image.");
                }

                const imageFile = new File(
                    [imageBlob],
                    "42-story-3-my-toy-id.png",
                    { type: "image/png" }
                );

                // Preferred: native mobile share menu
                if (
                    navigator.share &&
                    navigator.canShare &&
                    navigator.canShare({ files: [imageFile] })
                ) {
                    await navigator.share({
                        files: [imageFile],
                        title: "My Toy ID Card",
                        text: "My 42 STORY 3 Adventure ♡"
                    });

                } else {
                    // Mobile fallback: open image in a new tab
                    const imageURL = URL.createObjectURL(imageBlob);

                    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
                        const newTab = window.open(imageURL, "_blank");

                        if (!newTab) {
                            window.location.href = imageURL;
                        }

                        alert(
                            "Your Toy ID is ready! ♡\n\n" +
                            "In the opened image, press and hold the picture, " +
                            "then choose Save Image or Download Image."
                        );

                    } else {
                        // Desktop download
                        const downloadLink = document.createElement("a");

                        downloadLink.href = imageURL;
                        downloadLink.download = "42-story-3-my-toy-id.png";

                        document.body.appendChild(downloadLink);
                        downloadLink.click();
                        downloadLink.remove();

                        setTimeout(function () {
                            URL.revokeObjectURL(imageURL);
                        }, 10000);
                    }
                }

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Toy ID export error:", error);

                    alert(
                        "Sorry! Your Toy ID could not be saved.\n\n" +
                        error.message
                    );
                }

            } finally {
                saveToyId.disabled = false;
                saveToyId.textContent = originalText;
            }
        });
    }

});
