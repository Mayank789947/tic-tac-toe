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
            return;
        }

        cell.addValue(player);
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
        console.log(`${getActivePlayer().name} marker placed into row: ${row}, column: ${col}`);
        board.placeMarker(row, col, getActivePlayer().token)

        switchPlayerTurn();
        printNewRound();
    }

    printNewRound();

    return { playRound, getActivePlayer, getBoard: board.getBoard }
}

// const game = GameController();
// game.playRound(1, 2);
// game.playRound(1, 2);
// game.playRound(2, 2);

function ScreenController() {
    const game = GameController();
    const playerTurnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");

    const updateScreen = () => {
        boardDiv.textContent = "";

        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();

        playerTurnDiv.textContent = `${activePlayer.name}'s turn`;

        const getCellDisplayValue = (value) => {
           if(value === 1) return "X";
           if(value === 2) return "O";
           return "";
        }

        board.forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
                const cellButton = document.createElement("button");
                cellButton.classList.add("cell");
                cellButton.dataset.row = rowIndex;
                cellButton.dataset.column = colIndex;
                cellButton.textContent = getCellDisplayValue(cell.getValue());

                if(cell.getValue() !== 0) {
                    cellButton.disabled = true;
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

    boardDiv.addEventListener("click", clickHandlerBoard);

    updateScreen();
}


ScreenController();