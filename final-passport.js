
document.addEventListener("DOMContentLoaded", () => {

  // PLAYER DATA
  const nickname = localStorage.getItem("playerNickname") || "YOUR NICKNAME";
  const toyId = localStorage.getItem("passportNumber") || "42-000000";

  document.getElementById("finalNickname").textContent = nickname;
  document.getElementById("finalNumber").textContent = toyId;

  // PHOTO
  const photoInput = document.getElementById("photoUpload");
  const photo = document.getElementById("passportPhoto");
  const placeholder = document.getElementById("photoPlaceholder");

  function showPhoto(src) {
    photo.onload = () => {
      photo.style.display = "block";
      placeholder.style.display = "none";
    };

    photo.src = src;
  }

  const savedPhoto = localStorage.getItem("passportPhoto");

  if (savedPhoto) {
    showPhoto(savedPhoto);
  }

  photoInput.addEventListener("change", (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 700;

        let width = image.width;
        let height = image.height;

        if (width > height && width > maxSize) {
          height = height * maxSize / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = width * maxSize / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        canvas.getContext("2d").drawImage(
          image, 0, 0, width, height
        );

        const compressedPhoto = canvas.toDataURL("image/jpeg", 0.8);

        showPhoto(compressedPhoto);

        try {
          localStorage.setItem("passportPhoto", compressedPhoto);
        } catch (error) {
          alert("Photo is too large. Please choose a smaller image.");
        }
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });

  // DOWNLOAD CARD
  const downloadButton = document.getElementById("downloadPassport");

  downloadButton.addEventListener("click", async () => {

    if (typeof html2canvas === "undefined") {
      alert("Please check your internet connection and try again.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "PREPARING YOUR TOY ID...";

    try {
      // Wait for photo to finish loading
      if (photo.src && !photo.complete) {
        await new Promise((resolve) => {
          photo.onload = resolve;
          photo.onerror = resolve;
        });
      }

      const card = document.getElementById("finalPassport");

      const canvas = await html2canvas(card, {
        scale: 3,
        backgroundColor: "#fffef7",
        useCORS: true,
        logging: false
      });

      const blob = await new Promise(resolve => {
        canvas.toBlob(resolve, "image/png");
      });

      if (!blob) {
        throw new Error("Could not create image.");
      }

      const safeName = nickname.replace(/[^a-z0-9]/gi, "-");
      const fileName = `42-STORY-3-TOY-ID-${safeName}.png`;

      const file = new File([blob], fileName, {
        type: "image/png"
      });

      // Mobile sharing where supported
      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: "My 42 STORY 3 Toy ID Card"
        });
      } else {
        // Browser download fallback
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = fileName;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 30000);
      }

    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
        alert("Couldn't save your card. Please try again.");
      }
    } finally {
      downloadButton.disabled = false;
      downloadButton.textContent = "SAVE MY TOY ID CARD ↓";
    }
  });

  // BACK TO COLLECTION
  document.getElementById("backToStamps").addEventListener("click", () => {
    window.location.href = "stamps.html";
  });

});
