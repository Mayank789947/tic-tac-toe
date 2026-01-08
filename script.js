function GameBoard() {

    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;

    const placeMarker = (row, column, player) => {
        const cell = board[row][column]

        if (cell.getValue() !== 0) {
            console.log("Cell already occupied");
            return false;
        }

        cell.addValue(player);
        return true;
    }

    const printBoard = () => {
        const newBoard = board.map((row) => row.map((cell) => cell.getValue()));
        console.log(newBoard);
    }

    return { getBoard, placeMarker, printBoard }
}


function Cell() {
    let value = 0;

    const addValue = (player) => {
        value = player;
    }

    const getValue = () => value;

    return { addValue, getValue }
}

function GameController(playerOneName = "Player One", playerTwoName = "Player Two") {

    const board = GameBoard();
    let gameOver = false;
    let winner = null;
    let draw = false;

    const players = [
        {
            name: playerOneName,
            token: 1
        },
        {
            name: playerTwoName,
            token: 2
        }
    ]

    const checkWin = (playerToken) => {
        const winningPatterns = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],
            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]],
        ];

        const boardValues = board
            .getBoard()
            .map(row => row.map(cell => cell.getValue()));

        return winningPatterns.some(pattern =>
            pattern.every(([r, c]) => boardValues[r][c] === playerToken)
        );
    };

    const checkDraw = () => {
        return board.getBoard().flat().every(cell => cell.getValue() !== 0);
    };


    let activePlayer = players[0]

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    }

    const playRound = (row, col) => {

        if (gameOver) return;

        const success = board.placeMarker(row, col, getActivePlayer().token);
        if (!success) return;

        if (checkWin(getActivePlayer().token)) {
            winner = getActivePlayer();
            // console.log(`${getActivePlayer().name} wins!`);
            gameOver = true;
            return;
        }

        if (checkDraw()) {
            draw = true;
            console.log("It's a draw!");
            gameOver = true;
            return;
        }

        switchPlayerTurn();
        printNewRound();
    }

    printNewRound();

    const isGameOver = () => gameOver;
    const getWinner = () => winner;
    const isDraw = () => draw;

    return { playRound, getActivePlayer, getBoard: board.getBoard, isGameOver, getWinner, isDraw }
}

// const game = GameController();
// game.playRound(1, 2);
// game.playRound(1, 2);
// game.playRound(2, 2);

function ScreenController() {
    let game;
    const playerOneName = document.querySelector(".player-one");
    const playerTwoName = document.querySelector(".player-two");


    const playerTurnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    const restartBtn = document.querySelector(".restart-btn");
    const startBtn = document.querySelector(".start-btn");


    const startGame = () => {
        console.log(playerOneName.value);
        console.log(playerTwoName.value);
        game = GameController(
            playerOneName.value.trim() || "Player One",
            playerTwoName.value.trim() || "Player Two"
        )
        boardDiv.classList.remove("hidden");
        updateScreen();
    }


    const updateScreen = () => {
        boardDiv.textContent = "";
        restartBtn.classList.add("hidden");

        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();

        const getCellDisplayValue = (value) => {
            if (value === 1) return "X";
            if (value === 2) return "O";
            return "";
        }

        if (game.isGameOver()) {
            restartBtn.classList.remove("hidden");
            
            if (game.isDraw()) {
                playerTurnDiv.textContent = "It's a Draw.";
            } else {
                playerTurnDiv.textContent = `${game.getWinner().name} (${getCellDisplayValue(activePlayer.token)}) Wins!`
            }
        } else {
            playerTurnDiv.textContent = `${activePlayer.name}'s Turn : ${getCellDisplayValue(activePlayer.token)}`;
        }


        board.forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
                const cellButton = document.createElement("button");
                cellButton.classList.add("cell");
                cellButton.classList.add("hover");
                cellButton.dataset.row = rowIndex;
                cellButton.dataset.column = colIndex;
                cellButton.textContent = getCellDisplayValue(cell.getValue());

                if (cell.getValue() !== 0 || game.isGameOver()) {
                    cellButton.disabled = true;
                    cellButton.classList.remove("hover");
                }

                boardDiv.appendChild(cellButton);
            });
        });

    };


    function clickHandlerBoard(e) {
        const selectedRow = e.target.dataset.row;
        const selectedColumn = e.target.dataset.column;

        if (selectedRow === undefined) return;

        game.playRound(selectedRow, selectedColumn);
        updateScreen();
    }

    const restartGame = () => {
        game = GameController(
            playerOneName.value.trim() || "Player One",
            playerTwoName.value.trim() || "Player Two"
        );
        updateScreen();
    }

    boardDiv.addEventListener("click", clickHandlerBoard);
    restartBtn.addEventListener("click", restartGame);
    startBtn.addEventListener("click", startGame);
}


ScreenController();