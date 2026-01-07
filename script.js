function GameBoard() {

    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for(let j = 0; j < columns; j++) {
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;

    const placeMarker = (row, column, player) => {
        const cell = board[row][column]

        if(cell.getValue() !== 0) {
            return;
        } 

        cell.addMarker(player);
    }

    const printBoard = () => {
       const newBoard =  board.map((row) => row.map((cell) => cell.getValue()));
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