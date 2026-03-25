document.addEventListener('DOMContentLoaded', () => {
    // Basic SVG Pieces
    const pieceSVGs = {
        'k': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M22.5 11.63L24 16h4.5l-3.5 3.5 1.5 5-4.5-3-4.5 3 1.5-5-3.5-3.5H20l1.5-4.37M22.5 9v3m0-1.5h-1.5m3 0h-1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="currentColor"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7z" fill="currentColor"/><path d="M11.5 30c5.5-3 15.5-3 21 0" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M11.5 33.5c5.5-3 15.5-3 21 0" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M11.5 37c5.5-3 15.5-3 21 0" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
        'q': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" fill="currentColor"/><path d="M9 26c1-2 2-3 4-4l-3-11 5 3 4-6 3.5 6 4-6 5 3-3 11c2 1 3 2 4 4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 26c1-2 2-3 4-4l-3-11 5 3 4-6 3.5 6 4-6 5 3-3 11c2 1 3 2 4 4" fill="currentColor"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c3.5-1 17.5-1 21 0" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
        'r': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" fill="currentColor"/><path d="M34 14l-3 3H14l-3-3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M31 17v12.5H14V17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 14h23" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
        'b': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" fill="currentColor"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" fill="currentColor"/><path d="M15 32c2.5 1.5 12.5 1.5 15 0" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M17.5 26h10" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
        'n': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21-8.5 2.5-8.5 5.5-8.5 5.5s-1.5-2-1.5-3c0-2.5 4-5.5 4-5.5.5-2 3-5 5-5z" fill="currentColor"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.16-1.5-1-1.5-1 0-2 4-5.5 4-5.5.5-2 3-5 5-5 5.5-.5 5.5-1 5.5-1.5z" fill="currentColor"/><path d="M24 18c0 0-2 0-5 2.5-3 2.5-5 2.5-5 2.5" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M14.5 29.5c0 0 2-1.5 4.5-1.5 2.5 0 4.5 1.5 4.5 1.5" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
        'p': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="currentColor"/><path d="M11.5 39.5c5.5-1 15.5-1 21 0" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M16 35.5c3.5-1 9.5-1 13 0" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M16 31.5c3.5-1 9.5-1 13 0" fill="none" stroke="#fff" stroke-width="1.5"/></svg>'
    };

    function getPieceColor(colorStr) {
        return colorStr === 'w' ? '#f8f8f8' : '#333333';
    }

    function getPieceStroke(colorStr) {
        return colorStr === 'w' ? '#333' : '#000';
    }

    function generatePieceSVG(type, color) {
        if (!pieceSVGs[type]) return '';
        let svg = pieceSVGs[type];
        
        let fillColor = getPieceColor(color);
        let strokeColor = getPieceStroke(color);
        
        // Adjust SVG properties basic way
        svg = svg.replace(/<svg /, `<svg width="100%" height="100%" `);
        
        // Wrap logic to style it correctly
        if (color === 'w') {
            svg = svg.replace(/currentColor/g, fillColor);
            // Add stroke to white pieces so they are visible
            svg = svg.replace(/<path /g, `<path stroke="${strokeColor}" stroke-width="1.5" stroke-linejoin="round" `);
        } else {
            svg = svg.replace(/currentColor/g, fillColor);
            svg = svg.replace(/stroke="#fff"/g, 'stroke="rgba(255,255,255,0.2)"');
        }

        return svg;
    }


    // App State
    const App = {
        gameState: 'menu', // menu, playerTurn, aiTurn, gameOver
        userColor: 'w',
        aiDifficulty: 'medium',
        selectedSquare: null,
        legalMoves: [],
        history: [], // FEN + Moves history to pass to analysis
        tg: window.Telegram.WebApp,
        
        init() {
            // Telegram Mini App Initialization
            this.tg.ready();
            this.tg.expand();
            
            this.boardEl = document.getElementById('chessboard');
            this.hintDisplay = document.getElementById('hintDisplay');
            this.moveHistoryEl = document.getElementById('move-history');
            
            this.chess = new Chess();
            this.ai = new ChessAI(this.chess);
            this.hints = new HintsSystem(this.chess, this.ai);
            this.analysis = new PostGameAnalysis([], this.ai);

            this.bindEvents();
            this.drawBoard();
            
            // Show new game modal initially
            document.getElementById('new-game-modal').classList.add('active');
        },

        bindEvents() {
            // New game settings
            document.querySelectorAll('#color-selection .toggle-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('#color-selection .toggle-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    let color = e.target.dataset.color;
                    if (color === 'random') color = Math.random() > 0.5 ? 'w' : 'b';
                    this.userColor = color;
                });
            });

            document.querySelectorAll('#difficulty-selection .toggle-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('#difficulty-selection .toggle-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    this.aiDifficulty = e.target.dataset.level;
                });
            });

            document.getElementById('start-game-btn').addEventListener('click', () => {
                document.getElementById('new-game-modal').classList.remove('active');
                this.startGame();
            });

            // Sidebar Controls
            document.getElementById('btn-new-game').addEventListener('click', () => {
                document.getElementById('new-game-modal').classList.add('active');
            });

            document.getElementById('btn-hint').addEventListener('click', () => {
                this.showHint();
            });

            document.getElementById('btn-resign').addEventListener('click', () => {
                if (this.gameState !== 'gameOver') {
                    this.endGame('resign', this.userColor === 'w' ? 'b' : 'w');
                }
            });

            // Dialogs
            document.getElementById('btn-play-again').addEventListener('click', () => {
                document.getElementById('game-over-modal').classList.remove('active');
                document.getElementById('new-game-modal').classList.add('active');
            });

            document.getElementById('btn-analyze').addEventListener('click', () => {
                document.getElementById('game-over-modal').classList.remove('active');
                this.triggerAnalysis();
            });

            document.getElementById('btn-close-analysis').addEventListener('click', () => {
                document.getElementById('analysis-modal').classList.remove('active');
            });
        },

        startGame() {
            this.chess.reset();
            this.history = [];
            this.hints.hintsRemaining = 3;
            document.getElementById('hints-count').innerText = "3";
            this.moveHistoryEl.innerHTML = '';
            
            this.selectedSquare = null;
            this.legalMoves = [];
            
            this.updateStatus();
            this.drawBoard();

            if (this.userColor === 'b') {
                this.gameState = 'aiTurn';
                this.flipBoard(true);
                setTimeout(() => this.makeAIMove(), 500);
            } else {
                this.gameState = 'playerTurn';
                this.flipBoard(false);
            }
        },

        flipBoard(isFlipped) {
            const lettersTop = document.querySelector('.coordinates.letters.top');
            const lettersBottom = document.querySelector('.coordinates.letters.bottom');
            const numbersLeft = document.querySelector('.coordinates.numbers.left');
            const numbersRight = document.querySelector('.coordinates.numbers.right');
            
            let lettersHTML = '';
            let numbersHTML = '';
            
            if (isFlipped) {
                // Black at bottom
                for (let i = 104; i >= 97; i--) lettersHTML += `<span>${String.fromCharCode(i)}</span>`;
                for (let i = 1; i <= 8; i++) numbersHTML += `<span>${i}</span>`;
            } else {
                // White at bottom
                for (let i = 97; i <= 104; i++) lettersHTML += `<span>${String.fromCharCode(i)}</span>`;
                for (let i = 8; i >= 1; i--) numbersHTML += `<span>${i}</span>`;
            }
            
            lettersTop.innerHTML = lettersHTML;
            lettersBottom.innerHTML = lettersHTML;
            numbersLeft.innerHTML = numbersHTML;
            numbersRight.innerHTML = numbersHTML;
        },

        updateStatus() {
            let msg = this.chess.turn === this.userColor ? "Ваш ход" : "Думает...";
            document.getElementById('user-status').innerText = this.chess.turn === this.userColor ? "Ваш ход" : "Ожидание";
            document.getElementById('opponent-status').innerText = this.chess.turn !== this.userColor ? "Думает..." : "Ожидание...";
            
            let diffNames = { beginner: 'Новичок', medium: 'Любитель', advanced: 'Продвинутый' };
            document.getElementById('difficulty-badge').innerText = diffNames[this.aiDifficulty];
        },

        drawBoard() {
            this.boardEl.innerHTML = '';
            let isFlipped = this.userColor === 'b';
            
            for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                    let rank = isFlipped ? r : 7 - r;
                    let file = isFlipped ? 7 - c : c;
                    
                    let squareName = String.fromCharCode(97 + file) + (rank + 1);
                    
                    let pieceObj = this.chess.getPiece(squareName);
                    
                    let isLight = (r + c) % 2 === 0;
                    
                    let div = document.createElement('div');
                    div.className = `square ${isLight ? 'light' : 'dark'}`;
                    div.id = `sq-${squareName}`;
                    div.dataset.square = squareName;

                    if (pieceObj) {
                        let inner = document.createElement('div');
                        inner.className = `chess-piece color-${pieceObj.color}`;
                        inner.innerHTML = generatePieceSVG(pieceObj.type, pieceObj.color);
                        inner.dataset.piece = pieceObj.type;
                        inner.dataset.color = pieceObj.color;
                        
                        div.appendChild(inner);
                    }

                    div.addEventListener('click', (e) => this.onSquareClick(squareName));

                    this.boardEl.appendChild(div);
                }
            }
            
            this.highlightBoard();
        },

        highlightBoard() {
            document.querySelectorAll('.square').forEach(el => {
                el.classList.remove('highlight');
                el.classList.remove('last-move');
                const dot = el.querySelector('.legal-move-dot');
                if (dot) dot.remove();
            });

            // Highlight selected
            if (this.selectedSquare) {
                document.getElementById(`sq-${this.selectedSquare}`).classList.add('highlight');
                
                // Show legal moves
                this.legalMoves.forEach(m => {
                    let target = document.getElementById(`sq-${m.to}`);
                    if (target) {
                        let dot = document.createElement('div');
                        dot.className = 'legal-move-dot';
                        target.appendChild(dot);
                    }
                });
            }

            // Highlight last move
            if (this.history.length > 0) {
                let lastMove = this.history[this.history.length - 1];
                let source = lastMove.from;
                let target = lastMove.to;
                if (document.getElementById(`sq-${source}`)) document.getElementById(`sq-${source}`).classList.add('last-move');
                if (document.getElementById(`sq-${target}`)) document.getElementById(`sq-${target}`).classList.add('last-move');
            }
        },

        onSquareClick(squareName) {
            if (this.gameState !== 'playerTurn') return;
            
            hideHint();

            // Check if clicking a legal move
            let moveObj = this.legalMoves.find(m => m.to === squareName);
            
            if (moveObj) {
                this.makeMove(moveObj);
                return;
            }

            let clickedPiece = this.chess.getPiece(squareName);

            // Selecting own piece
            if (clickedPiece && clickedPiece.color === this.userColor) {
                if (this.selectedSquare === squareName) {
                    this.selectedSquare = null;
                    this.legalMoves = [];
                } else {
                    this.selectedSquare = squareName;
                    this.legalMoves = this.chess.moves({square: squareName});
                }
                this.highlightBoard();
            } else {
                this.selectedSquare = null;
                this.legalMoves = [];
                this.highlightBoard();
            }
        },

        makeMove(moveParam) {
            let move = this.chess.makeMove(moveParam);
            if (!move) return;
            
            // Simplified SAN for history tracking
            let p = move.piece !== 'p' ? move.piece.toUpperCase() : '';
            let san = p + (move.captured ? 'x' : '') + move.to;
            if (move.flags === 'k') san = 'O-O';
            if (move.flags === 'q') san = 'O-O-O';
            
            this.history.push({
                from: move.from, 
                to: move.to, 
                san: san,
                fenBefore: '' // Add FEN if needed. Currently passing full move history to Analysis.
            });
            
            this.appendHistoryUI(san, move.color);
            this.selectedSquare = null;
            this.legalMoves = [];
            this.drawBoard();
            
            if (this.checkGameOver()) return;

            // Swap turns
            if (this.chess.turn !== this.userColor) {
                this.gameState = 'aiTurn';
                this.updateStatus();
                // Delay AI response slightly
                setTimeout(() => this.makeAIMove(), 200 + Math.random() * 500); 
            } else {
                this.gameState = 'playerTurn';
                this.updateStatus();
            }
        },

        makeAIMove() {
            if(this.gameState !== 'aiTurn') return;
            
            let bestMove = this.ai.getBestMove(undefined, this.aiDifficulty); // level uses default depths inside ai.js
            if(bestMove) {
                this.makeMove(bestMove);
            } else {
                // Should only happen in mate/draw, but checkGameOver handles that
            }
        },

        checkGameOver() {
            if (this.chess.isGameOver()) {
                this.gameState = 'gameOver';
                let reason = "Ничья";
                let winner = null;
                if (this.chess.inCheckmate()) {
                    winner = this.chess.turn === 'w' ? 'b' : 'w';
                    reason = winner === this.userColor ? "Вы победили!" : "Вы проиграли";
                } else if (this.chess.inStalemate()) {
                    reason = "Ничья (пат)";
                }
                setTimeout(() => this.endGame(reason), 500);
                return true;
            }
            return false;
        },

        endGame(reason, winnerColor = null) {
            this.gameState = 'gameOver';
            this.updateStatus();
            document.getElementById('user-status').innerText = "";
            document.getElementById('opponent-status').innerText = "";
            
            let title = document.getElementById('game-over-title');
            let desc = document.getElementById('game-over-reason');
            
            if (reason === 'resign') {
                title.innerText = "Партия завершена";
                desc.innerText = winnerColor === this.userColor ? "Противник сдался" : "Вы сдались";
            } else {
                title.innerText = reason;
                desc.innerText = "Игра окончена";
            }
            
            document.getElementById('game-over-modal').classList.add('active');
        },

        appendHistoryUI(san, color) {
            if (color === 'w') {
                let num = Math.floor(this.history.length / 2) + 1;
                let div = document.createElement('div');
                div.className = 'history-container-row';
                div.style.display = 'contents';
                
                div.innerHTML = `
                    <div class="history-turn">${num}.</div>
                    <div class="history-move active-w">${san}</div>
                    <div class="history-move"></div>
                `;
                this.moveHistoryEl.appendChild(div);
            } else {
                let rows = this.moveHistoryEl.querySelectorAll('.history-container-row');
                if(rows.length > 0) {
                    let lastRow = rows[rows.length - 1];
                    let cells = lastRow.querySelectorAll('.history-move');
                    if (cells.length > 1) {
                        cells[1].innerText = san;
                        cells[1].classList.add('active-b');
                    }
                }
            }
            this.moveHistoryEl.parentElement.scrollTop = this.moveHistoryEl.parentElement.scrollHeight;
        },

        showHint() {
            if (this.gameState !== 'playerTurn' || this.hints.hintsRemaining <= 0) return;
            
            // Disable button briefly
            let btn = document.getElementById('btn-hint');
            btn.disabled = true;
            
            let displayLevel = document.getElementById('hint-display');
            if(!displayLevel) {
                displayLevel = document.createElement('div');
                displayLevel.id = 'hint-display';
                displayLevel.className = 'hint-display';
                document.querySelector('.game-area').appendChild(displayLevel);
            }

            displayLevel.innerText = "Анализирую позицию...";
            displayLevel.classList.add('visible');

            // Slight delay so UI doesn't freeze immediately
            setTimeout(() => {
                let hintObj = this.hints.getHint(2); // Mid-tier hint
                
                if (hintObj) {
                    document.getElementById('hints-count').innerText = this.hints.hintsRemaining;
                    displayLevel.innerText = hintObj.text;
                    
                    // Highlight hint squares
                    document.querySelectorAll('.square').forEach(el => el.classList.remove('hint'));
                    hintObj.squares.forEach(sq => {
                        let div = document.getElementById(`sq-${sq}`);
                        if(div) div.classList.add('hint');
                    });

                } else {
                    displayLevel.innerText = "Подсказок больше нет.";
                }
                btn.disabled = false;
                
            }, 100);
        },

        triggerAnalysis() {
            let overlay = document.getElementById('analysis-modal');
            let details = document.getElementById('analysis-details');
            details.innerHTML = "<p style='grid-column: span 2'>Анализируем партию. Это может занять несколько секунд...</p>";
            overlay.classList.add('active');

            // Run in background timeout
            setTimeout(async () => {
                let result = await this.analysis.runAnalysis(this.history, this.userColor);
                
                document.getElementById('accuracy-val').innerText = `${result.accuracy[this.userColor]}%`;
                
                let stats = result.stats[this.userColor];
                
                let html = `
                    <div class="detail-row excellent">
                        <span>Отличное решение</span>
                        <span>${stats.excellent}</span>
                    </div>
                    <div class="detail-row good">
                        <span>Хороший ход</span>
                        <span>${stats.good}</span>
                    </div>
                    <div class="detail-row inaccuracy">
                        <span>Неточность</span>
                        <span>${stats.inaccuracy}</span>
                    </div>
                    <div class="detail-row mistake">
                        <span>Ошибка</span>
                        <span>${stats.mistake}</span>
                    </div>
                    <div class="detail-row blunder">
                        <span>Зевок</span>
                        <span>${stats.blunder}</span>
                    </div>
                `;
                
                details.innerHTML = html;
            }, 200);
        }
    };

    function hideHint() {
        let el = document.getElementById('hint-display');
        if(el) {
            el.classList.remove('visible');
            document.querySelectorAll('.square').forEach(el => el.classList.remove('hint'));
        }
    }

    App.init();
});
