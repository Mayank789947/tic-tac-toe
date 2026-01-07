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
            return;
        }

        cell.addMarker(player);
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

function GameController(playerOneName = "player One", playerTwoName = "Player Two") {
    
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

    const activePlayer = players[0]

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`Placing ${getActivePlayer().name}'s turn`);
    }

    const playRound = (row, col) => {
       console.log(`${getActivePlayer().name} marker placed into row: ${row}, column: ${col}`);
       board.placeMarker(row, col, getActivePlayer().token)

       switchPlayerTurn();
       printNewRound();
    }

    printNewRound();

    return { playRound, getActivePlayer }
}

