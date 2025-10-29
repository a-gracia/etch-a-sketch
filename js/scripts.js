// Store grid size
let gridSize = 16;
initializeGrid();

// random color generator
function getRandomHexColor() {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  return `#${randomColor.padStart(6, "0")}`;
}

// initialize grid
function initializeGrid() {
  // Select container element
  const container = document.querySelector("#container");
  // Get container width
  const divWidth = container.offsetWidth;

  for (let i = 0; i < gridSize * gridSize; i++) {
    // Create cell
    const cell = document.createElement("div");
    // Set class
    cell.setAttribute("class", "cell");
    // Set cell dimensions
    cell.style.width = divWidth / gridSize + "px";
    cell.style.height = divWidth / gridSize + "px";

    // initialize cell opacity
    cell.style.opacity = 0;
    // Add event listener to cell
    cell.addEventListener("mouseenter", () => {
      // Set cell color
      cell.style.backgroundColor = getRandomHexColor();
      // Set cell opacity
      cell.style.opacity = Math.min(parseFloat(cell.style.opacity) + 0.1, 1);
    });
    // Append cell to container
    container.appendChild(cell);
  }
}

// Select set grid button
const setGrid = document.querySelector("button");
setGrid.addEventListener("click", () => {
  // Validate if grid size is valid
  let validGridSize = false;

  while (!validGridSize) {
    // Ask user for grid size
    gridSize = prompt("Set grid size (max size 64)");
    // if grid size is valid, exit loop
    if (gridSize <= 64) {
      validGridSize = true;
    }
  }
  // Select existing cells
  const cells = document.querySelectorAll(".cell");

  // Remove existing cells
  cells.forEach((cell) => {
    cell.remove();
  });

  // initialize new grid
  initializeGrid();
});
