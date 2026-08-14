import Ship from "./ship.js";
import { 
    TYPE_EMPTY, 
    TYPE_SHIP, 
    TYPE_SHIP_PART, 
    TypeEmpty, 
    TypeShip, 
    TypeShipPart 
} from "./utils/gameBoardHelper.js";

class Gameboard {
    constructor(size = 10) {
        this.size = size;
        this.board = [];
        this.shipsAmount  = 0;
        this.shipsDestroy = 0;
        this.missAttack   = 0;
        this.init();
    }

    getSize() {
        return this.size;
    }

    init() {
        this.board = [];
        for (let i = 0; i < this.size; ++i) {
            const line = [];
            for (let j = 0; j < this.size; ++j) {
                const data = new TypeEmpty();
                line.push(data);
            }
            this.board.push(line);
        }
    }

    placeShip(row, col, length, dirDown = false) {
        if (this.board[row][col].getType() != TYPE_EMPTY) {
            return false;
        }
        const ship = new Ship(length);
        this.board[row][col] = new TypeShip(ship);
        this.shipsAmount++;
        for (let i = 1; i < ship.length; ++i) {
            if (this.board[row][col].getType() != TYPE_EMPTY) {
                const ship_part = new TypeShipPart(row, col);
                if (dirDown) {
                    this.board[row + i][col] = ship_part;
                } else {
                    this.board[row][col + i] = ship_part;
                }
            } else {
                for (let j = i - 1; j >= 1; --j) {
                    const empty = new TypeEmpty();
                    if (dirDown) {
                        this.board[row + i][col] = empty;
                    } else {
                        this.board[row][col + i] = empty;
                    }    
                }
                return false;
            }
        }
        return true;
    }

    canAttack(row, col) {
        return this.board[row][col].getStatus();
    }

    receiveAttack(row, col) {
        if (this.board[row][col].getStatus()) {
            this.board[row][col].hit();
            if (this.board[row][col].getType() == TYPE_SHIP) {
                this.board[row][col].getData().hit();

                if (this.board[row][col].getData().isSunk()) {
                    this.shipsDestroy++;
                }
            } else if (this.board[row][col].getType() == TYPE_SHIP_PART) {
                const pos = this.board[row][col].getData();
                this.board[pos.row][pos.col].getData().hit();

                if (this.board[pos.row][pos.col].getData().isSunk()) {
                    this.shipsDestroy++;
                }
            } else {
                this.missAttack++;
            }
        }
    }

    isAllSunk() {
        return this.shipsAmount <= this.shipsDestroy;
    }
}

export default Gameboard;