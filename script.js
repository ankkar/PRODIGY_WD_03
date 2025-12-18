let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let winningCells = [];
let playerNames = {
    'X': 'Player X',
    'O': 'Player O'
};
let wins = {
    'X': 0,
    'O': 0
};
let isAIMode = false;
let human = 'X';
let ai = 'O';
let player1Symbol = 'X';
let player2Symbol = 'O';
let shouldSwitchSymbols = false;

const welcomeScreen = document.getElementById('welcome-screen');
const gameContainer = document.getElementById('game-container');
const playButton = document.getElementById('play-btn');
const playerXInput = document.getElementById('player-x-name');
const playerOInput = document.getElementById('player-o-name');
const cells = document.querySelectorAll('.cell');
const currentPlayerElement = document.getElementById('current-player');
const gameStatusElement = document.getElementById('game-status');
const resetButton = document.getElementById('reset-btn');
const playerXDisplay = document.getElementById('player-x-display');
const playerODisplay = document.getElementById('player-o-display');
const playerXWins = document.getElementById('player-x-wins');
const playerOWins = document.getElementById('player-o-wins');
const backButton = document.getElementById('back-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalYes = document.getElementById('modal-yes');
const modalNo = document.getElementById('modal-no');
const aiButton = document.getElementById('ai-btn');
const playerOGroup = document.getElementById('player-o-group');
const aiPlayerNameInput = document.getElementById('ai-player-name');
const aiPlayerNameGroup = document.getElementById('ai-player-name-group');
const pvpSymbolSelect = document.getElementById('pvp-symbol-select');
const aiSymbolSelect = document.getElementById('ai-symbol-select');
const player1SymbolInputs = document.querySelectorAll('input[name="player1-symbol"]');
const player2SymbolInputs = document.querySelectorAll('input[name="player2-symbol"]');
const aiSymbolInputs = document.querySelectorAll('input[name="ai-symbol"]');

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function startGame() {
    isAIMode = false;
    const player1SelectedSymbol = document.querySelector('input[name="player1-symbol"]:checked').value;
    const player2SelectedSymbol = document.querySelector('input[name="player2-symbol"]:checked').value;
    
    const player1Name = playerXInput.value.trim() || 'Player 1';
    const player2Name = playerOInput.value.trim() || 'Player 2';
    
    player1Symbol = player1SelectedSymbol;
    player2Symbol = player2SelectedSymbol;
    
    playerNames[player1Symbol] = player1Name;
    playerNames[player2Symbol] = player2Name;
    
    currentPlayer = 'X';
    
    playerOGroup.style.display = 'block';
    
    updateScoreboard();
    
    welcomeScreen.style.display = 'none';
    gameContainer.style.display = 'block';
    
    initGame();
}

function startAIGame() {
    isAIMode = true;
    const selectedSymbol = document.querySelector('input[name="ai-symbol"]:checked').value;
    
    const aiPlayerName = aiPlayerNameInput.value.trim();
    const playerName = aiPlayerName || playerXInput.value.trim() || 'Player';
    
    if (selectedSymbol === 'X') {
        human = 'X';
        ai = 'O';
        playerNames['X'] = playerName;
        playerNames['O'] = 'AI';
    } else {
        human = 'O';
        ai = 'X';
        playerNames['X'] = 'AI';
        playerNames['O'] = playerName;
    }
    
    currentPlayer = 'X';
    
    playerOGroup.style.display = 'none';
    
    updateScoreboard();
    
    welcomeScreen.style.display = 'none';
    gameContainer.style.display = 'block';
    
    initGame();
    
    if (ai === 'X') {
        setTimeout(() => {
            aiMove();
        }, 300);
    }
}

function initGame() {
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    resetButton.addEventListener('click', resetGame);
    backButton.addEventListener('click', handleBackButton);
    modalYes.addEventListener('click', handleModalYes);
    modalNo.addEventListener('click', handleModalNo);
    updateDisplay();
}

function handleCellClick(index) {
    if (board[index] !== '' || !gameActive) {
        return;
    }

    if (isAIMode && currentPlayer !== human) {
        return;
    }

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());

    if (isAIMode) {
        let winner = checkWinner(board);
        if (winner === human || winner === ai) {
            gameActive = false;
            wins[winner]++;
            updateScoreboard();
            updateWinningCells(winner);
            gameStatusElement.textContent = `${playerNames[winner]} wins! 🎉`;
            highlightWinningCells();
            return;
        }

        if (winner === 'draw') {
            gameActive = false;
            gameStatusElement.textContent = "It's a draw! 🤝";
            return;
        }

        currentPlayer = ai;
        updateDisplay();
        setTimeout(() => {
            aiMove();
        }, 300);
    } else {
        if (checkWin()) {
            gameActive = false;
            wins[currentPlayer]++;
            updateScoreboard();
            gameStatusElement.textContent = `${playerNames[currentPlayer]} wins! 🎉`;
            highlightWinningCells();
            return;
        }

        if (checkDraw()) {
            gameActive = false;
            gameStatusElement.textContent = "It's a draw! 🤝";
            return;
        }

        currentPlayer = currentPlayer === player1Symbol ? player2Symbol : player1Symbol;
        updateDisplay();
    }
}

function checkWin() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winningCells = [a, b, c];
            return true;
        }
    }
    return false;
}

function updateWinningCells(winner) {
    if (!winner || winner === 'draw') return;
    
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c] && board[a] === winner) {
            winningCells = [a, b, c];
            return;
        }
    }
}

function checkDraw() {
    return board.every(cell => cell !== '') && !checkWin();
}

function highlightWinningCells() {
    winningCells.forEach(index => {
        cells[index].classList.add('winning');
    });
}

function updateDisplay() {
    currentPlayerElement.textContent = `${playerNames[currentPlayer]} (${currentPlayer})`;
    if (gameActive) {
        gameStatusElement.textContent = '';
    }
}

function updateScoreboard() {
    playerXDisplay.textContent = playerNames['X'];
    playerODisplay.textContent = playerNames['O'];
    playerXWins.textContent = wins['X'];
    playerOWins.textContent = wins['O'];
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    winningCells = [];

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winning');
    });

    if (isAIMode) {
        [human, ai] = [ai, human];
        const tempName = playerNames['X'];
        playerNames['X'] = playerNames['O'];
        playerNames['O'] = tempName;
        const tempWins = wins['X'];
        wins['X'] = wins['O'];
        wins['O'] = tempWins;
        currentPlayer = 'X';
    } else {
        [player1Symbol, player2Symbol] = [player2Symbol, player1Symbol];
        const tempName = playerNames['X'];
        playerNames['X'] = playerNames['O'];
        playerNames['O'] = tempName;
        const tempWins = wins['X'];
        wins['X'] = wins['O'];
        wins['O'] = tempWins;
        currentPlayer = 'X';
    }

    updateScoreboard();
    updateDisplay();
    
    if (isAIMode && ai === 'X') {
        setTimeout(() => {
            aiMove();
        }, 300);
    }
}

function checkWinner(b) {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    
    for (const [a, c, d] of wins) {
        if (b[a] && b[a] === b[c] && b[a] === b[d]) {
            return b[a];
        }
    }
    
    if (b.every(cell => cell !== '')) return 'draw';
    return null;
}

function findBestMove(b) {
    let bestScore = -Infinity;
    let moveIndex = null;
    
    for (let i = 0; i < 9; i++) {
        if (b[i] === '') {
            b[i] = ai;
            const score = minimax(b, 0, false);
            b[i] = '';
            
            if (score > bestScore) {
                bestScore = score;
                moveIndex = i;
            }
        }
    }
    
    return { index: moveIndex, score: bestScore };
}

function minimax(b, depth, isMaximizing) {
    const result = checkWinner(b);
    
    if (result !== null) {
        if (result === ai) return 10 - depth;
        if (result === human) return depth - 10;
        return 0;
    }
    
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] === '') {
                b[i] = ai;
                const score = minimax(b, depth + 1, false);
                b[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] === '') {
                b[i] = human;
                const score = minimax(b, depth + 1, true);
                b[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function aiMove() {
    if (!gameActive) return;
    
    const best = findBestMove(board);
    if (best.index !== null) {
        board[best.index] = ai;
        cells[best.index].textContent = ai;
        cells[best.index].classList.add(ai.toLowerCase());
        
        const winner = checkWinner(board);
        if (winner === ai || winner === human) {
            gameActive = false;
            wins[winner]++;
            updateScoreboard();
            updateWinningCells(winner);
            gameStatusElement.textContent = `${playerNames[winner]} wins! 🎉`;
            highlightWinningCells();
            return;
        }
        
        if (winner === 'draw') {
            gameActive = false;
            gameStatusElement.textContent = "It's a draw! 🤝";
            return;
        }
        
        currentPlayer = human;
        updateDisplay();
    }
}

function handleBackButton() {
    modalOverlay.classList.add('show');
}

function handleModalYes() {
    wins['X'] = 0;
    wins['O'] = 0;
    
    resetGame();
    isAIMode = false;
    
    human = 'X';
    ai = 'O';
    player1Symbol = 'X';
    player2Symbol = 'O';
    
    player1SymbolInputs[0].checked = true;
    player2SymbolInputs[1].checked = true;
    aiSymbolInputs[0].checked = true;
    
    playerXInput.value = '';
    playerOInput.value = '';
    aiPlayerNameInput.value = '';
    
    playerOGroup.style.display = 'block';
    
    modalOverlay.classList.remove('show');
    
    gameContainer.style.display = 'none';
    welcomeScreen.style.display = 'flex';
}

function handleModalNo() {
    modalOverlay.classList.remove('show');
}

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        handleModalNo();
    }
});

playButton.addEventListener('click', startGame);
aiButton.addEventListener('click', startAIGame);

playerXInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startGame();
});

playerOInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startGame();
});

aiPlayerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startAIGame();
});

player1SymbolInputs.forEach(input => {
    input.addEventListener('change', () => {
        updateSymbolOptionStyles(player1SymbolInputs, 'pvp');
        const player1Symbol = document.querySelector('input[name="player1-symbol"]:checked').value;
        const player2Symbol = document.querySelector('input[name="player2-symbol"]:checked').value;
        if (player1Symbol === player2Symbol) {
            if (player1Symbol === 'X') {
                player2SymbolInputs[1].checked = true;
            } else {
                player2SymbolInputs[0].checked = true;
            }
            updateSymbolOptionStyles(player2SymbolInputs, 'pvp');
        }
    });
});

player2SymbolInputs.forEach(input => {
    input.addEventListener('change', () => {
        updateSymbolOptionStyles(player2SymbolInputs, 'pvp');
        const player1Symbol = document.querySelector('input[name="player1-symbol"]:checked').value;
        const player2Symbol = document.querySelector('input[name="player2-symbol"]:checked').value;
        if (player1Symbol === player2Symbol) {
            if (player2Symbol === 'X') {
                player1SymbolInputs[1].checked = true;
            } else {
                player1SymbolInputs[0].checked = true;
            }
            updateSymbolOptionStyles(player1SymbolInputs, 'pvp');
        }
    });
});

aiSymbolInputs.forEach(input => {
    input.addEventListener('change', () => {
        updateSymbolOptionStyles(aiSymbolInputs, 'ai');
    });
});

function updateSymbolOptionStyles(inputs, type) {
    inputs.forEach(input => {
        const option = input.closest('.symbol-option');
        if (input.checked) {
            option.style.borderColor = type === 'ai' ? '#f59e0b' : '#667eea';
            option.style.background = type === 'ai' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(102, 126, 234, 0.1)';
        } else {
            option.style.borderColor = '#e0e0e0';
            option.style.background = 'white';
        }
    });
}

updateSymbolOptionStyles(player1SymbolInputs, 'pvp');
updateSymbolOptionStyles(player2SymbolInputs, 'pvp');
updateSymbolOptionStyles(aiSymbolInputs, 'ai');

