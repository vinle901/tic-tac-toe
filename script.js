// script.js - Full working Tic Tac Toe with Restart immediately starting a new game

// Gameboard module
const Gameboard = (function() {
    const board = Array(9).fill(null);

    const setMark = (index, mark) => {
        if (board[index] === null) {
            board[index] = mark;
            return true;
        }
        return false;
    };

    const getBoard = () => board.slice();
    const reset = () => { for (let i = 0; i < board.length; i++) board[i] = null; };

    return { board, setMark, getBoard, reset };
})();

// Player factory
const Player = (name, mark) => ({ name, mark });

// Game controller module
const GameController = (function() {
    let players = [Player('Player 1', 'X'), Player('Player 2', 'O')];
    let currentPlayerIndex = 0;

    const initPlayers = (p1Name, p2Name) => {
        players[0] = Player(p1Name || 'Player 1', 'X');
        players[1] = Player(p2Name || 'Player 2', 'O');
    };

    const getCurrentPlayer = () => players[currentPlayerIndex];
    const switchPlayer = () => { currentPlayerIndex = 1 - currentPlayerIndex; };

    const checkWinner = () => {
        const b = Gameboard.getBoard();
        const winConditions = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        for (const [a,bIndex,c] of winConditions) {
            if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) return getCurrentPlayer();
        }
        if (b.every(cell => cell !== null)) return 'Tie';
        return null;
    };

    const playTurn = (index) => {
        const player = getCurrentPlayer();
        if (Gameboard.setMark(index, player.mark)) {
            const winner = checkWinner();
            if (winner) return winner;
            switchPlayer();
        } else {
            alert('Spot already taken!');
        }
        return null;
    };

    const resetGame = () => {
        Gameboard.reset();
        currentPlayerIndex = 0;
    };

    return { players, initPlayers, playTurn, resetGame, currentPlayerIndex, getCurrentPlayer };
})();

// DOM elements
const cells = document.querySelectorAll('.cell');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const winnerMessageDisplay = document.getElementById('winnerMessage');
const player1Input = document.getElementById('player1');
const player2Input = document.getElementById('player2');

let gameStarted = false;

// Start Game function
function startGame() {
    const p1Name = player1Input.value || 'Player 1';
    const p2Name = player2Input.value || 'Player 2';

    GameController.initPlayers(p1Name, p2Name);
    GameController.resetGame();
    renderDOMBoard();

    gameStarted = true;
    currentPlayerDisplay.textContent = `${GameController.getCurrentPlayer().name}'s turn (${GameController.getCurrentPlayer().mark})`;
    winnerMessageDisplay.textContent = '';
}

// Event listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', () => {
    // Use the same Start Game logic to immediately restart
    startGame();
});

// Render board
function renderDOMBoard() {
    const boardArray = Gameboard.getBoard();
    cells.forEach((cell, index) => cell.textContent = boardArray[index] || '');
}

// Handle cell clicks
cells.forEach(cell => {
    cell.addEventListener('click', () => {
        if (!gameStarted) return;
        const index = parseInt(cell.dataset.index);
        const winner = GameController.playTurn(index);
        renderDOMBoard();
        if (winner) {
            winnerMessageDisplay.textContent = winner === 'Tie' ? 'Game ended in a tie!' : `${winner.name} wins!`;
            currentPlayerDisplay.textContent = '';
            gameStarted = false;
        } else {
            const currentPlayer = GameController.getCurrentPlayer();
            currentPlayerDisplay.textContent = `${currentPlayer.name}'s turn (${currentPlayer.mark})`;
        }
    });
});