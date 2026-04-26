const container = document.querySelector("#container");
const resizeButton = document.querySelector("#resize-btn");

const CONTAINER_SIZE = 960;

function getRandomRgbColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function darkenSquare(square) {
  if (!square.dataset.color) {
    square.dataset.color = getRandomRgbColor();
    square.dataset.darkness = "0.1";
    square.style.backgroundColor = square.dataset.color;
    square.style.opacity = square.dataset.darkness;
    return;
  }

  let currentDarkness = Number(square.dataset.darkness);

  if (currentDarkness < 1) {
    currentDarkness += 0.1;
    currentDarkness = Math.min(currentDarkness, 1);
    square.dataset.darkness = currentDarkness.toFixed(1);
    square.style.backgroundColor = square.dataset.color;
    square.style.opacity = square.dataset.darkness;
  }
}

function createGrid(size) {
  container.innerHTML = "";

  const squareSize = CONTAINER_SIZE / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseenter", () => {
      darkenSquare(square);
    });

    container.appendChild(square);
  }
}

function promptForGridSize() {
  let input = prompt("Enter the number of squares per side (1-100):");

  if (input === null) {
    return;
  }

  input = Number(input);

  if (!Number.isInteger(input) || input < 1 || input > 100) {
    alert("Please enter a whole number between 1 and 100.");
    return;
  }

  createGrid(input);
}

resizeButton.addEventListener("click", promptForGridSize);

createGrid(16);