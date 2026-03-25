// Basic Minimax AI with Alpha-Beta Pruning and Piece-Square Tables

class ChessAI {
    constructor(game) {
        this.game = game; // Instance of Chess class
        
        // Piece values
        this.pieceValues = {
            p: 100,
            n: 320,
            b: 330,
            r: 500,
            q: 900,
            k: 20000
        };

        // Simplified Piece-Square Tables (PST) for positional evaluation
        // Values from white's perspective
        this.pst = {
            p: [
                 0,  0,  0,  0,  0,  0,  0,  0,
                50, 50, 50, 50, 50, 50, 50, 50,
                10, 10, 20, 30, 30, 20, 10, 10,
                 5,  5, 10, 25, 25, 10,  5,  5,
                 0,  0,  0, 20, 20,  0,  0,  0,
                 5, -5,-10,  0,  0,-10, -5,  5,
                 5, 10, 10,-20,-20, 10, 10,  5,
                 0,  0,  0,  0,  0,  0,  0,  0
            ],
            n: [
                -50,-40,-30,-30,-30,-30,-40,-50,
                -40,-20,  0,  0,  0,  0,-20,-40,
                -30,  0, 10, 15, 15, 10,  0,-30,
                -30,  5, 15, 20, 20, 15,  5,-30,
                -30,  0, 15, 20, 20, 15,  0,-30,
                -30,  5, 10, 15, 15, 10,  5,-30,
                -40,-20,  0,  5,  5,  0,-20,-40,
                -50,-40,-30,-30,-30,-30,-40,-50
            ],
            b: [
                -20,-10,-10,-10,-10,-10,-10,-20,
                -10,  0,  0,  0,  0,  0,  0,-10,
                -10,  0,  5, 10, 10,  5,  0,-10,
                -10,  5,  5, 10, 10,  5,  5,-10,
                -10,  0, 10, 10, 10, 10,  0,-10,
                -10, 10, 10, 10, 10, 10, 10,-10,
                -10,  5,  0,  0,  0,  0,  5,-10,
                -20,-10,-10,-10,-10,-10,-10,-20
            ],
            r: [
                  0,  0,  0,  0,  0,  0,  0,  0,
                  5, 10, 10, 10, 10, 10, 10,  5,
                 -5,  0,  0,  0,  0,  0,  0, -5,
                 -5,  0,  0,  0,  0,  0,  0, -5,
                 -5,  0,  0,  0,  0,  0,  0, -5,
                 -5,  0,  0,  0,  0,  0,  0, -5,
                 -5,  0,  0,  0,  0,  0,  0, -5,
                  0,  0,  0,  5,  5,  0,  0,  0
            ],
            q: [
                -20,-10,-10, -5, -5,-10,-10,-20,
                -10,  0,  0,  0,  0,  0,  0,-10,
                -10,  0,  5,  5,  5,  5,  0,-10,
                 -5,  0,  5,  5,  5,  5,  0, -5,
                  0,  0,  5,  5,  5,  5,  0, -5,
                -10,  5,  5,  5,  5,  5,  0,-10,
                -10,  0,  5,  0,  0,  0,  0,-10,
                -20,-10,-10, -5, -5,-10,-10,-20
            ],
            k: [
                -30,-40,-40,-50,-50,-40,-40,-30,
                -30,-40,-40,-50,-50,-40,-40,-30,
                -30,-40,-40,-50,-50,-40,-40,-30,
                -30,-40,-40,-50,-50,-40,-40,-30,
                -20,-30,-30,-40,-40,-30,-30,-20,
                -10,-20,-20,-20,-20,-20,-20,-10,
                 20, 20,  0,  0,  0,  0, 20, 20,
                 20, 30, 10,  0,  0, 10, 30, 20
            ] // Middlegame king table
        };
        
        this.nodesEvaluated = 0;
    }

    evaluatePosition() {
        let whiteEval = 0;
        let blackEval = 0;

        for (let i = 0; i < 120; i++) {
            if (i & 0x88) { i += 7; continue; }
            let piece = this.game.board[i];
            if (!piece) continue;

            // Material
            let value = this.pieceValues[piece.type];
            
            // Positional
            let file = i & 15;
            let rank = i >> 4;
            let sq8x8 = rank * 8 + file;
            
            if (piece.color === 'w') {
                whiteEval += value + this.pst[piece.type][sq8x8];
            } else {
                // Flip index for black
                let blackSq = (7 - rank) * 8 + file;
                blackEval += value + this.pst[piece.type][blackSq];
            }
        }
        
        let evaluation = whiteEval - blackEval;
        // Positive means white advantage, negative means black
        return this.game.turn === 'w' ? evaluation : -evaluation;
    }

    // Minimax algorithm with Alpha-Beta Pruning
    minimax(depth, alpha, beta, isMaximizingPlayer) {
        this.nodesEvaluated++;
        
        if (depth === 0 || this.game.isGameOver()) {
            return this.evaluatePosition();
        }

        let moves = this.game.moves();
        
        // Basic move ordering: captures first
        moves.sort((a, b) => {
            let scoreA = a.captured ? 10 * this.pieceValues[a.captured] - this.pieceValues[a.piece] : 0;
            let scoreB = b.captured ? 10 * this.pieceValues[b.captured] - this.pieceValues[b.piece] : 0;
            return scoreB - scoreA;
        });

        if (isMaximizingPlayer) {
            let bestVal = -Infinity;
            for (let i = 0; i < moves.length; i++) {
                this.game.makeMove(moves[i]);
                let value = this.minimax(depth - 1, alpha, beta, !isMaximizingPlayer);
                this.game.undoMove();
                
                bestVal = Math.max(bestVal, value);
                alpha = Math.max(alpha, bestVal);
                if (beta <= alpha) break; // Beta cut-off
            }
            return bestVal;
        } else {
            let bestVal = Infinity;
            for (let i = 0; i < moves.length; i++) {
                this.game.makeMove(moves[i]);
                let value = this.minimax(depth - 1, alpha, beta, !isMaximizingPlayer);
                this.game.undoMove();
                
                bestVal = Math.min(bestVal, value);
                beta = Math.min(beta, bestVal);
                if (beta <= alpha) break; // Alpha cut-off
            }
            return bestVal;
        }
    }

    // Get best move
    getBestMove(depth = 3, level = "medium") {
        let moves = this.game.moves();
        if (moves.length === 0) return null;

        // Simulator errors on lower levels
        if (level === "beginner" && Math.random() < 0.4) {
            // Pick a random legal move 40% of the time
            return moves[Math.floor(Math.random() * moves.length)];
        }
        
        if (level === "beginner") depth = 1;
        if (level === "medium") depth = 2; // Fast enough for JS
        if (level === "advanced") depth = 3; // Might take a second in JS

        let bestMove = null;
        let bestValue = -Infinity;
        this.nodesEvaluated = 0;

        moves.sort((a, b) => {
            let scoreA = a.captured ? 10 * this.pieceValues[a.captured] - this.pieceValues[a.piece] : 0;
            let scoreB = b.captured ? 10 * this.pieceValues[b.captured] - this.pieceValues[b.piece] : 0;
            return scoreB - scoreA;
        });

        for (let i = 0; i < moves.length; i++) {
            let move = moves[i];
            this.game.makeMove(move);
            // We just maximized, next is minimizing (opponent's turn)
            let boardValue = -this.minimax(depth - 1, -Infinity, Infinity, false);
            this.game.undoMove();

            if (boardValue > bestValue) {
                bestValue = boardValue;
                bestMove = move;
            }
            
            // Add a tiny random factor to avoid playing same games over and over
            if (boardValue === bestValue && Math.random() > 0.5) {
                bestMove = move;
            }
        }
        
        console.log(`Evaluated ${this.nodesEvaluated} nodes. Best val: ${bestValue}`);
        return bestMove;
    }
}
