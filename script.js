// Wait until the full HTML document is loaded before running any code
document.addEventListener("DOMContentLoaded", function () {

  // ── Select elements ──
  const colorBox       = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // ── Helper: generate a random HEX color ──
  // Math.random()        → 0.0 – 0.9999...
  // * 0xFFFFFF           → 0 – 16777214  (full 24-bit color range)
  // Math.floor()         → strips the decimal
  // .toString(16)        → converts to hexadecimal string (e.g. "a3f0c2")
  // .padStart(6, "0")    → ensures exactly 6 characters (e.g. "00a3f0")
  function getRandomColor() {
    const hex = Math.floor(Math.random() * 0xFFFFFF)
                    .toString(16)
                    .padStart(6, "0");
    return "#" + hex;
  }

  // ── Event listener: change box color on button click ──
  changeColorBtn.addEventListener("click", function () {
    const newColor = getRandomColor();

    // Apply the new color to the box's background
    colorBox.style.backgroundColor = newColor;
  });

});