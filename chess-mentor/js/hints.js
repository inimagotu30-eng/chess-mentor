class HintsSystem {
    constructor(game, ai) {
        this.game = game;
        this.ai = ai;
        this.hintsRemaining = 3;
    }

    getHint(level) {
        if (this.hintsRemaining <= 0) return null;
        
        // Re-use AI to find the best move for hints
        let originalTurn = this.game.turn;
        
        // Find the best move for current player (temporary deep dive)
        // Depth 3 is usually good enough for hints
        let bestMove = this.ai.getBestMove(3, "advanced"); 
        
        if (!bestMove) return null;

        this.hintsRemaining--;
        
        return this.formatHint(bestMove, level);
    }

    formatHint(move, level) {
        let pieceNames = {
            p: "Пешка", n: "Конь", b: "Слон", r: "Ладья", q: "Ферзь", k: "Король"
        };
        
        let piece = pieceNames[move.piece];
        let captureText = move.captured ? ` и срубить фигуру на ${move.to}` : '';
        
        switch(level) {
            case 1:
                // Level 1: Just show which piece to move
                return {
                    squares: [move.from],
                    text: `Попробуйте походить фигурой на поле ${move.from}`
                };
            case 2:
                // Level 2: Show full move
                return {
                    squares: [move.from, move.to],
                    text: `Лучшим решением будет походить ${piece.toLowerCase()}ом ${move.from}-${move.to}${captureText}`
                };
            case 3:
                // Level 3: Show full move with explanation
                return {
                    squares: [move.from, move.to],
                    text: `Ход ${piece} ${move.from} на ${move.to}${captureText} улучшает позицию и создает давление на позицию противника.`
                };
            default:
                return { squares: [move.from, move.to], text: "Попробуйте этот ход." };
        }
    }
}
