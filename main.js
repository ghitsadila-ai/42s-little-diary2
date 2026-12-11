// ===================================
// 42'S LITTLE DIARY
// MAIN JAVASCRIPT
// ===================================

// Tombol untuk membuka diary
const startButton = document.getElementById("startButton");

if (startButton) {
    startButton.addEventListener("click", function () {
        window.location.href = "register.html";
    });
}
