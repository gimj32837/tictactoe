
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "🦎";
let gameRunning = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);

function cellClicked() {

    if (!gameRunning) {
        return;
    }

    if (this.textContent !== "") {
        return;
    }

    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {

    let roundWon = false;

    for (let i = 0; i < winPatterns.length; i++) {

        const pattern = winPatterns[i];

        const a = cells[pattern[0]].textContent;
        const b = cells[pattern[1]].textContent;
        const c = cells[pattern[2]].textContent;

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `${currentPlayer} 승리! 🎉`;
        gameRunning = false;
        return;
    }

    const allFilled = [...cells].every(
        cell => cell.textContent !== ""
    );

    if (allFilled) {
        statusText.textContent = "무승부!";
        gameRunning = false;
        return;
    }

    currentPlayer = currentPlayer === "🦎" ? "🦗" : "🦎";

    statusText.textContent = `현재 차례: ${currentPlayer}`;
}

function restartGame() {

    currentPlayer = "🦎";
    gameRunning = true;

    statusText.textContent = "현재 차례: 🦎";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}