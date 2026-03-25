class PostGameAnalysis {
    constructor(history, ai) {
        this.history = history; // Array of FEN strings + moves or sequence of moves
        this.ai = ai;
        this.evaluations = [];
        this.playerColor = 'w';
    }

    // Start background analysis
    async runAnalysis(gameHistory, playerColor) {
        this.playerColor = playerColor;
        this.evaluations = [];
        
        let tempGame = new Chess();
        
        // Initial position
        let previousEval = 0; // 0.00
        
        for (let i = 0; i < gameHistory.length; i++) {
            let move = gameHistory[i];
            
            // Check best move BEFORE making the actual move
            let bestMove = tempGame.moves().length > 0 ? this.ai.getBestMove(3, "advanced") : null;
            let evalBefore = this.ai.evaluatePosition(); // Simple static eval
            
            // Re-apply minimax to get deeper eval score for best move
            // (Skipping for performance in JS, using static for now or shallow depth)
            
            tempGame.makeMove(move);
            let evalAfter = this.ai.evaluatePosition();
            
            // Calculate diff
            let evalDiff = evalAfter - evalBefore; 
            // If white made the move, evalAfter should be larger than evalBefore for positive play
            // If black made the move, evalAfter should be smaller
            
            let quality = this.classifyMove(evalDiff, tempGame.turn === 'w' ? 'b' : 'w');
            
            this.evaluations.push({
                moveNumber: Math.floor(i / 2) + 1,
                color: tempGame.turn === 'w' ? 'b' : 'w',
                san: move.from + move.to,
                bestMove: bestMove ? bestMove.from + bestMove.to : null,
                evalDiff: evalDiff,
                quality: quality
            });
            
            previousEval = evalAfter;
        }
        
        return this.summarize();
    }

    classifyMove(diff, turnColor) {
        // Normalize diff so positive is ALWAYS good for the player who just moved
        let score = turnColor === 'w' ? diff : -diff;
        
        // These thresholds depend on the PST and material values in ai.js
        // 1 pawn = 100 points
        if (score >= 50) return "excellent"; // Found a great tactic
        if (score > -30) return "good";      // Normal move
        if (score > -100) return "inaccuracy"; // Lost some positional advantage
        if (score > -300) return "mistake";    // Lost roughly a piece/pawn
        return "blunder";                      // Lost major material
    }

    summarize() {
        let stats = {
            w: { excellent: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 },
            b: { excellent: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 }
        };

        for (let ev of this.evaluations) {
            stats[ev.color][ev.quality]++;
        }
        
        // Calculate rough accuracy percentage
        let calcAccuracy = (colorStats) => {
            let total = colorStats.excellent + colorStats.good + colorStats.inaccuracy + colorStats.mistake + colorStats.blunder;
            if (total === 0) return 100;
            let weighted = (colorStats.excellent * 1.0) + (colorStats.good * 0.9) + (colorStats.inaccuracy * 0.5) + (colorStats.mistake * 0.2) + (colorStats.blunder * 0.0);
            return Math.round((weighted / total) * 100);
        };

        return {
            moves: this.evaluations,
            stats: stats,
            accuracy: {
                w: calcAccuracy(stats.w),
                b: calcAccuracy(stats.b)
            }
        };
    }
}
