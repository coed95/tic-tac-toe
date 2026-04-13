
function Player(name, marker) {
    return { name, marker };
}

const Gameboard = (function() {
    const board = ["", "", "", "", "", "", "", "", ""];

    function getBoard() {
        return [...board];
    }

    function resetBoard() {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    }

    function placeMark(index, marker) {
        if (board[index] !== "") {
            return false;
        }

        board[index] = marker;

        return true;
    }

    return { 
        getBoard,
        placeMark,
        resetBoard
    };
})();

const GameController = (function() {
    let player1 = Player("Player 1", "X");
    let player2 = Player("Player 2", "O");
    let currentPlayer = player1;
    let gameOver = false;
    let gameStarted = false;

    function getCurrentPlayer() {
        return currentPlayer;
    }

    function switchPlayerTurn() {
        if (currentPlayer === player1) {
            currentPlayer = player2;
        }
        else {
            currentPlayer = player1;
        }
    }

    function playRound(index) {
        if (gameOver || !gameStarted) {
            return;
        }

        const success = Gameboard.placeMark(index, currentPlayer.marker);

        if (!success) {
            DisplayController.updateStatus("Invalid move. Try another spot.");
            return;
        }

        DisplayController.renderBoard();

        if (checkWin()) {
            DisplayController.updateStatus(`${currentPlayer.name} wins!`);
            gameOver = true;

            return;
        }

        if (checkTie()) {
            DisplayController.updateStatus("It's a tie!");
            gameOver = true;

            return;
        }

        switchPlayerTurn();

        DisplayController.updateStatus(`${currentPlayer.name}'s turn`);
    }

    function checkWin() {
        const board = Gameboard.getBoard();

        const winningCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        return winningCombos.some(combo => {
            return combo.every(index => board[index] === currentPlayer.marker);
        });
    }

    function checkTie() {
        const board = Gameboard.getBoard();

        return board.every(cell => cell !== "");
    }

    function restartGame(player1Name, player2Name) {
        player1 = Player(player1Name || "Player 1", "X");
        player2 = Player(player2Name || "Player 2", "O");

        currentPlayer = player1;
        gameOver = false;
        gameStarted = true;

        Gameboard.resetBoard();
        DisplayController.renderBoard();
        DisplayController.updateStatus(`${currentPlayer.name}'s turn`);
    }

    return {
        getCurrentPlayer,
        switchPlayerTurn,
        playRound,
        checkWin,
        checkTie,
        restartGame
    }
})();

const DisplayController = (function() {
    const cells = document.querySelectorAll(".cell");
    const startButton = document.querySelector("#start-btn");

    const player1Input = document.querySelector("#player1");
    const player2Input = document.querySelector("#player2");

    const statusDisplay = document.querySelector("#status");

    function renderBoard() {
        const board = Gameboard.getBoard();

        cells.forEach((cell, index) => {
            cell.textContent = board[index];
        });
    }

    function updateStatus(message) {
        statusDisplay.textContent = message;
    }

    function bindEvents() {
        cells.forEach(cell => {
            cell.addEventListener("click", () => {
                const index = cell.dataset.index;
                GameController.playRound(Number(index));
            });
        });

        startButton.addEventListener("click", () => {
            GameController.restartGame(
                player1Input.value,
                player2Input.value
            );
        });
    }

    return {
        renderBoard,
        bindEvents,
        updateStatus
    }
})();

DisplayController.bindEvents();
DisplayController.renderBoard();
DisplayController.updateStatus("Press Start to begin");