const cells = document.querySelectorAll(".cell");
const status = document.querySelector(".status");
const board = ["","","","","","","","",""];
let gameActive = true;
let currentPlayer = "X";
const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];


function checkWinner() {
    for(let pattern of winPatterns) {
        const a = board[pattern[0]];
        const b = board[pattern[1]];
        const c = board[pattern[2]];

        if(a !== "" && a === b && b === c) {
            status.textContent = `Player ${a} Wins!`;
            gameActive = false;
            return;
        }
    }

    
    if(!board.includes("")) {
        status.textContent = "It's a Draw!";
        gameActive = false;
    }
};





cells.forEach((cell) => {
    cell.addEventListener('click', () => {
        const cellIndex = cell.dataset.index;
        if(board[cellIndex]!==""){
            return;
        }
        board[cellIndex] = currentPlayer;
        
        
        cell.textContent = currentPlayer;
        checkWinner();
        currentPlayer = currentPlayer === "X" ? "O" : "X" ;
        console.log("Cell Index: " +cellIndex);
        
    });
});