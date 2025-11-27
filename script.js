const resetButton = document.querySelector('#reset');
const sizeInput = document.querySelector('#size-input');
const grid = document.querySelector('#sketch-grid');
const changeGridButton = document.querySelector('#grid-size-enter')
let gridDims = 10;

createGrid(grid,gridDims);
/* Pseudocode
1) Capture grid size from user
2) Create grid
3) On mousedown, change grid background from white to black
4) on click of reset button, reset grid to default size and clear all backgrounds
*/

//----- Event listeners -----
changeGridButton.addEventListener('click', () => {
    clearGrid(grid);
    gridDims = sizeInput.value;
    createGrid(grid,gridDims);
});

resetButton.addEventListener('click', () => {
    clearGrid(grid);
});

square.addEventListener('mousedown',draw);

//---- helper functions ----
function draw(event) {
    let currentSquare = event.target
     if (currentSquare.matches("#sketch-grid .square")) {
        currentSquare.style.backgroundColor = "black"
     }
}

function clearGrid(){
    const squares = document.querySelectorAll('#sketch-grid .square');
    squares.forEach((element) => {
        element.style.backgroundColor = "white";
    })
}

function createGrid(grid, dims) {
    const totalSquares = dims ** 2;
    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        grid.appendChild(square);
        square.style.flex = `0 0 calc(100%/${dims})`;
    }
}