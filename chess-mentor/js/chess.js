class Chess {
    constructor(fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') {
        this.board = new Array(120);
        this.turn = 'w';
        this.castling = { w: { k: false, q: false }, b: { k: false, q: false } };
        this.epSquare = -1;
        this.halfMoves = 0;
        this.moveNumber = 1;
        this.history = [];
        this.kings = { w: -1, b: -1 };
        
        // 0x88 board representation mapping
        this.SQUARES = {
            a8: 0, b8: 1, c8: 2, d8: 3, e8: 4, f8: 5, g8: 6, h8: 7,
            a7: 16, b7: 17, c7: 18, d7: 19, e7: 20, f7: 21, g7: 22, h7: 23,
            a6: 32, b6: 33, c6: 34, d6: 35, e6: 36, f6: 37, g6: 38, h6: 39,
            a5: 48, b5: 49, c5: 50, d5: 51, e5: 52, f5: 53, g5: 54, h5: 55,
            a4: 64, b4: 65, c4: 66, d4: 67, e4: 68, f4: 69, g4: 70, h4: 71,
            a3: 80, b3: 81, c3: 82, d3: 83, e3: 84, f3: 85, g3: 86, h3: 87,
            a2: 96, b2: 97, c2: 98, d2: 99, e2: 100, f2: 101, g2: 102, h2: 103,
            a1: 112, b1: 113, c1: 114, d1: 115, e1: 116, f1: 117, g1: 118, h1: 119
        };
        
        this.PAWN_OFFSETS = { b: [16, 32, 15, 17], w: [-16, -32, -15, -17] };
        this.PIECE_OFFSETS = {
            n: [-18, -33, -31, -14,  18,  33,  31,  14],
            b: [-17, -15,  17,  15],
            r: [-16,   1,  16,  -1],
            q: [-17, -16, -15,   1,  17,  16,  15,  -1],
            k: [-17, -16, -15,   1,  17,  16,  15,  -1]
        };
        this.ATTACKS = [
            20, 0, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0, 0,20, 0,
             0,20, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0,20, 0, 0,
             0, 0,20, 0, 0, 0, 0, 24,  0, 0, 0, 0,20, 0, 0, 0,
             0, 0, 0,20, 0, 0, 0, 24,  0, 0, 0,20, 0, 0, 0, 0,
             0, 0, 0, 0,20, 0, 0, 24,  0, 0,20, 0, 0, 0, 0, 0,
             0, 0, 0, 0, 0,20, 2, 24,  2,20, 0, 0, 0, 0, 0, 0,
             0, 0, 0, 0, 0, 2,53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
            24,24,24,24,24,24,56,  0, 56,24,24,24,24,24,24, 0,
             0, 0, 0, 0, 0, 2,53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
             0, 0, 0, 0, 0,20, 2, 24,  2,20, 0, 0, 0, 0, 0, 0,
             0, 0, 0, 0,20, 0, 0, 24,  0, 0,20, 0, 0, 0, 0, 0,
             0, 0, 0,20, 0, 0, 0, 24,  0, 0, 0,20, 0, 0, 0, 0,
             0, 0,20, 0, 0, 0, 0, 24,  0, 0, 0, 0,20, 0, 0, 0,
             0,20, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0,20, 0, 0,
            20, 0, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0, 0,20
        ];
        this.RAY_OFFSETS = [
             17,  0,  0,  0,  0,  0,  0, 16,  0,  0,  0,  0,  0,  0, 15, 0,
              0, 17,  0,  0,  0,  0,  0, 16,  0,  0,  0,  0,  0, 15,  0, 0,
              0,  0, 17,  0,  0,  0,  0, 16,  0,  0,  0,  0, 15,  0,  0, 0,
              0,  0,  0, 17,  0,  0,  0, 16,  0,  0,  0, 15,  0,  0,  0, 0,
              0,  0,  0,  0, 17,  0,  0, 16,  0,  0, 15,  0,  0,  0,  0, 0,
              0,  0,  0,  0,  0, 17,  0, 16,  0, 15,  0,  0,  0,  0,  0, 0,
              0,  0,  0,  0,  0,  0, 17, 16, 15,  0,  0,  0,  0,  0,  0, 0,
              1,  1,  1,  1,  1,  1,  1,  0, -1, -1,  -1,-1, -1, -1, -1, 0,
              0,  0,  0,  0,  0,  0,-15,-16,-17,  0,  0,  0,  0,  0,  0, 0,
              0,  0,  0,  0,  0,-15,  0,-16,  0,-17,  0,  0,  0,  0,  0, 0,
              0,  0,  0,  0,-15,  0,  0,-16,  0,  0,-17,  0,  0,  0,  0, 0,
              0,  0,  0,-15,  0,  0,  0,-16,  0,  0,  0,-17,  0,  0,  0, 0,
              0,  0,-15,  0,  0,  0,  0,-16,  0,  0,  0,  0,-17,  0,  0, 0,
              0,-15,  0,  0,  0,  0,  0,-16,  0,  0,  0,  0,  0,-17,  0, 0,
            -15,  0,  0,  0,  0,  0,  0,-16,  0,  0,  0,  0,  0,  0,-17
        ];
        
        this.load(fen);
    }

    reset() {
        this.load('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    }

    load(fen) {
        let tokens = fen.split(/\s+/);
        let position = tokens[0];
        let square = 0;

        this.board = new Array(120);
        this.kings = { w: -1, b: -1 };

        for (let i = 0; i < position.length; i++) {
            let piece = position.charAt(i);
            if (piece === '/') {
                square += 8;
            } else if (/\d/.test(piece)) {
                square += parseInt(piece, 10);
            } else {
                let color = (piece < 'a') ? 'w' : 'b';
                let type = piece.toLowerCase();
                this.board[square] = { type: type, color: color };
                if (type === 'k') this.kings[color] = square;
                square++;
            }
        }

        this.turn = tokens[1];
        
        this.castling = { w: { k: false, q: false }, b: { k: false, q: false } };
        if (tokens[2].indexOf('K') > -1) this.castling.w.k = true;
        if (tokens[2].indexOf('Q') > -1) this.castling.w.q = true;
        if (tokens[2].indexOf('k') > -1) this.castling.b.k = true;
        if (tokens[2].indexOf('q') > -1) this.castling.b.q = true;

        this.epSquare = (tokens[3] === '-') ? -1 : this.algebraicToSquare(tokens[3]);
        this.halfMoves = parseInt(tokens[4], 10);
        this.moveNumber = parseInt(tokens[5], 10);
        this.history = [];
    }

    fen() {
        let empty = 0;
        let fen = '';
        for (let i = 0; i < 119; i++) {
            if (i & 0x88) {
                i += 7;
                if (empty > 0) { fen += empty; empty = 0; }
                if (i !== 127) fen += '/';
                continue;
            }
            if (this.board[i]) {
                if (empty > 0) { fen += empty; empty = 0; }
                let piece = this.board[i].type;
                fen += (this.board[i].color === 'w') ? piece.toUpperCase() : piece;
            } else {
                empty++;
            }
        }
        if (empty > 0) fen += empty;

        let castling = '';
        if (this.castling.w.k) castling += 'K';
        if (this.castling.w.q) castling += 'Q';
        if (this.castling.b.k) castling += 'k';
        if (this.castling.b.q) castling += 'q';
        if (castling === '') castling = '-';

        let ep = (this.epSquare === -1) ? '-' : this.squareToAlgebraic(this.epSquare);
        
        return [fen, this.turn, castling, ep, this.halfMoves, this.moveNumber].join(' ');
    }

    algebraicToSquare(sq) {
        if (!sq) return -1;
        return (8 - parseInt(sq[1], 10)) * 16 + (sq.charCodeAt(0) - 97);
    }
    
    squareToAlgebraic(sq) {
        let file = sq & 15;
        let rank = sq >> 4;
        return String.fromCharCode(97 + file) + (8 - rank);
    }

    getPiece(sq) {
        let square = typeof sq === 'string' ? this.algebraicToSquare(sq) : sq;
        return this.board[square] ? { ...this.board[square] } : null;
    }

    moves(options = {}) {
        let moves = [];
        let us = this.turn;
        let them = us === 'w' ? 'b' : 'w';
        let secondRank = us === 'w' ? 6 : 1;
        
        for (let i = 0; i < 120; i++) {
            if (i & 0x88) { i += 7; continue; }
            let piece = this.board[i];
            if (!piece || piece.color !== us) continue;

            if (piece.type === 'p') {
                let forward = i + this.PAWN_OFFSETS[us][0];
                if (!this.board[forward]) {
                    this.addPawnMove(moves, i, forward);
                    let forward2 = i + this.PAWN_OFFSETS[us][1];
                    if ((i >> 4) === secondRank && !this.board[forward2]) {
                        moves.push({ from: i, to: forward2, flags: 'b' }); // big pawn
                    }
                }
                for (let j = 2; j < 4; j++) {
                    let capture = i + this.PAWN_OFFSETS[us][j];
                    if (capture & 0x88) continue;
                    if (this.board[capture] && this.board[capture].color === them) {
                        this.addPawnMove(moves, i, capture, 'c');
                    } else if (capture === this.epSquare) {
                        moves.push({ from: i, to: capture, flags: 'e' }); // en passant
                    }
                }
            } else {
                for (let j = 0; j < this.PIECE_OFFSETS[piece.type].length; j++) {
                    let offset = this.PIECE_OFFSETS[piece.type][j];
                    let square = i;
                    while (true) {
                        square += offset;
                        if (square & 0x88) break;
                        
                        let target = this.board[square];
                        if (!target) {
                            moves.push({ from: i, to: square, flags: 'n' });
                        } else {
                            if (target.color === them) {
                                moves.push({ from: i, to: square, flags: 'c' });
                            }
                            break;
                        }
                        if (piece.type === 'n' || piece.type === 'k') break;
                    }
                }
            }
        }

        // Castling
        if (!this.inCheck(us)) {
            if (this.castling[us].k) {
                let castlingKingside = us === 'w' ? [117, 118] : [5, 6];
                let rookSquare = us === 'w' ? 119 : 7;
                if (!this.board[castlingKingside[0]] && !this.board[castlingKingside[1]] &&
                    !this.isAttacked(castlingKingside[0], them) && !this.isAttacked(castlingKingside[1], them)) {
                    moves.push({ from: this.kings[us], to: castlingKingside[1], flags: 'k' });
                }
            }
            if (this.castling[us].q) {
                let castlingQueenside = us === 'w' ? [113, 114, 115] : [1, 2, 3];
                let rookSquare = us === 'w' ? 112 : 0;
                if (!this.board[castlingQueenside[0]] && !this.board[castlingQueenside[1]] && !this.board[castlingQueenside[2]] &&
                    !this.isAttacked(castlingQueenside[1], them) && !this.isAttacked(castlingQueenside[2], them)) {
                    moves.push({ from: this.kings[us], to: castlingQueenside[1], flags: 'q' });
                }
            }
        }

        // Filter and format
        let legalMoves = [];
        for (let i = 0; i < moves.length; i++) {
            let m = moves[i];
            this.makeMove(m);
            if (!this.inCheck(us)) {
                legalMoves.push(this.enrichMove(m));
            }
            this.undoMove();
        }
        
        // If specified target square
        if (options.square) {
            let sq = this.algebraicToSquare(options.square);
            legalMoves = legalMoves.filter(m => m.from === sq);
        }

        return legalMoves;
    }

    addPawnMove(moves, from, to, flags = 'n') {
        let rank = to >> 4;
        if (rank === 0 || rank === 7) {
            moves.push({ from, to, flags: flags + 'p', promotion: 'q' });
            moves.push({ from, to, flags: flags + 'p', promotion: 'r' });
            moves.push({ from, to, flags: flags + 'p', promotion: 'b' });
            moves.push({ from, to, flags: flags + 'p', promotion: 'n' });
        } else {
            moves.push({ from, to, flags });
        }
    }
    
    enrichMove(m) {
        let obj = {
            color: this.turn,
            from: this.squareToAlgebraic(m.from),
            to: this.squareToAlgebraic(m.to),
            flags: m.flags,
            piece: this.board[m.from].type
        };
        if (this.board[m.to]) obj.captured = this.board[m.to].type;
        if (m.promotion) obj.promotion = m.promotion;
        return obj;
    }

    isAttacked(square, color) {
        for (let i = 0; i < 120; i++) {
            if (i & 0x88) { i += 7; continue; }
            if (i === square) continue;
            let piece = this.board[i];
            if (!piece || piece.color !== color) continue;

            let difference = i - square;
            let index = difference + 119;
            
            if (this.ATTACKS[index] & (1 << "kqrbnp".indexOf(piece.type))) {
                if (piece.type === 'p') {
                    if (difference > 0) {
                        if (piece.color === 'w') return true;
                    } else {
                        if (piece.color === 'b') return true;
                    }
                    continue;
                }
                
                if (piece.type === 'n' || piece.type === 'k') return true;
                
                let offset = this.RAY_OFFSETS[index];
                let j = i + offset;
                let blocked = false;
                while (j !== square) {
                    if (this.board[j]) { blocked = true; break; }
                    j += offset;
                }
                if (!blocked) return true;
            }
        }
        return false;
    }

    inCheck(color = this.turn) {
        return this.isAttacked(this.kings[color], color === 'w' ? 'b' : 'w');
    }
    
    inCheckmate() {
        return this.inCheck() && this.moves().length === 0;
    }
    
    inStalemate() {
        return !this.inCheck() && this.moves().length === 0;
    }

    makeMove(moveParam) {
        let move = typeof moveParam === 'string' ? this.algebraicToMoveObj(moveParam) : moveParam;
        if (!move) return null;
        
        let from = typeof move.from === 'string' ? this.algebraicToSquare(move.from) : move.from;
        let to = typeof move.to === 'string' ? this.algebraicToSquare(move.to) : move.to;
        let flags = move.flags || 'n';
        let promotion = move.promotion;
        
        let us = this.turn;
        let them = us === 'w' ? 'b' : 'w';
        
        // Push state for undo
        let state = {
            move: move,
            board: [...this.board],
            castling: { w: { ...this.castling.w }, b: { ...this.castling.b } },
            epSquare: this.epSquare,
            halfMoves: this.halfMoves,
            kings: { ...this.kings }
        };
        this.history.push(state);

        let piece = this.board[from];
        this.board[from] = null;
        
        if (flags.includes('c')) {
            this.halfMoves = 0;
        } else if (piece.type === 'p') {
            this.halfMoves = 0;
        } else {
            this.halfMoves++;
        }

        // Handle special moves
        if (flags.includes('e')) {
            this.board[us === 'w' ? to + 16 : to - 16] = null; // Remove pawn
        }
        if (flags.includes('p')) {
            piece = { type: promotion, color: us };
        }
        if (flags === 'k') {
            let castlingRookFrom = us === 'w' ? 119 : 7;
            let castlingRookTo = us === 'w' ? 117 : 5;
            this.board[castlingRookTo] = this.board[castlingRookFrom];
            this.board[castlingRookFrom] = null;
        }
        if (flags === 'q') {
            let castlingRookFrom = us === 'w' ? 112 : 0;
            let castlingRookTo = us === 'w' ? 115 : 3;
            this.board[castlingRookTo] = this.board[castlingRookFrom];
            this.board[castlingRookFrom] = null;
        }
        
        this.board[to] = piece;
        if (piece.type === 'k') this.kings[us] = to;

        // Castling rights update
        if (piece.type === 'k') {
            this.castling[us].k = false;
            this.castling[us].q = false;
        }
        
        // Rook moved / captured
        if (from === 119 || to === 119) this.castling.w.k = false;
        if (from === 112 || to === 112) this.castling.w.q = false;
        if (from === 7 || to === 7) this.castling.b.k = false;
        if (from === 0 || to === 0) this.castling.b.q = false;

        // En passant square
        if (flags === 'b') {
            this.epSquare = us === 'w' ? to + 16 : to - 16;
        } else {
            this.epSquare = -1;
        }

        if (us === 'b') this.moveNumber++;
        this.turn = them;
        
        return move;
    }

    undoMove() {
        if (this.history.length === 0) return null;
        let old = this.history.pop();
        
        this.board = old.board;
        this.castling = old.castling;
        this.epSquare = old.epSquare;
        this.halfMoves = old.halfMoves;
        this.kings = old.kings;
        
        if (this.turn === 'w') this.moveNumber--;
        this.turn = this.turn === 'w' ? 'b' : 'w';
        
        return old.move;
    }

    algebraicToMoveObj(san) {
        // Very basic SAN converter, internal move parsing
        let legalMoves = this.moves();
        for (let m of legalMoves) {
            let simpleMove = m.from + m.to + (m.promotion || '');
            if (simpleMove === san) return m;
        }
        return null;
    }
    
    ascii() {
        let s = '   +------------------------+\n';
        for (let i = 0; i < 120; i++) {
            if (i & 0x88) { i += 7; s += '|\n'; continue; }
            if ((i % 16) === 0) s += ' ' + (8 - (i >> 4)) + ' |';
            if (this.board[i]) {
                let piece = this.board[i].type;
                s += ' ' + (this.board[i].color === 'w' ? piece.toUpperCase() : piece) + ' ';
            } else {
                s += ' . ';
            }
        }
        s += '   +------------------------+\n';
        s += '     a  b  c  d  e  f  g  h';
        return s;
    }
    
    isGameOver() {
        return this.inCheckmate() || this.inStalemate() || this.halfMoves >= 100;
    }
}
