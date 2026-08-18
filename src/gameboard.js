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

    getRemainShips() {
        return this.shipsAmount - this.shipsDestroy;
    }

    isSunk(row, col) {
        if (this.board[row][col].getType() == TYPE_EMPTY) {
            return false;
        } else if (this.board[row][col].getType() == TYPE_SHIP) {
            return this.board[row][col].getData().isSunk();
        } else {
            const pos = this.board[row][col].getData();
            return this.board[pos.row][pos.col].getData().isSunk();
        }
    }

    findShipPos(row, col) {
        if (!this.placeable(row, col, 0, false) || this.board[row][col].getType() == TYPE_EMPTY) {
            return {row: -1, col: -1};
        } else if (this.board[row][col].getType() == TYPE_SHIP) {
            return {row, col};
        } else {
            const pos = this.board[row][col].getData();
            return pos;
        }
    }

    markSurround(row, col) {
        const OFFSETS = [[-1,0], [1,0], [0,-1], [0,1], [-1,-1], [-1,1], [1,-1], [1,1]];
        for (const offset of OFFSETS) {
            const x = row + offset[0];
            const y = col + offset[1];
            
            if (!this.placeable(x, y, 0, false)) {
                continue;
            }

            if (this.board[x][y].getType() == TYPE_EMPTY && this.board[x][y].getStatus()) {
                this.board[x][y].hit();
            }
        }

    }

    eleminateEmpties(row, col) {
        const shipPos = this.findShipPos(row, col);
        const ship = this.board[shipPos.row][shipPos.col].getData();
        const dirDown = ship.getDirDown();
        for (let i = 0; i < ship.length; ++i) {
            if (dirDown) {
                this.markSurround(shipPos.row + i, shipPos.col);
            } else {
                this.markSurround(shipPos.row, shipPos.col + i);

            }
        }
    }

    checkAdjacent(row, col, shipX = -1, shipY = -1) {
        const OFFSETS = [[-1,0], [1,0], [0,-1], [0,1], [-1,-1], [-1,1], [1,-1], [1,1]];
        for (const offset of OFFSETS) {
            const x = row + offset[0];
            const y = col + offset[1];

            if (x < this.size && x >= 0 && y >= 0 && y < this.size) {
                if (this.board[x][y].getType() == TYPE_SHIP) {
                    if (x != shipX || y != shipY) {
                        return false;
                    }
                } else if (this.board[x][y].getType() == TYPE_SHIP_PART) {
                    const pos = this.board[x][y].getData();
                    if (pos.row != shipX || pos.col != shipY) {
                        return false;
                    }
                }
            } 
        }
        return true;
    }

    placeable(row, col, length, dirDown) {
        if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
            return false;
        }
        
        if (dirDown) {
            return (row + length < this.size);
        } else {
            return (col + length < this.size);
        }
    }

    placeShip(row, col, length, dirDown = false) {
        // console.log(this.placeable(row, col, length, dirDown))
        if (!this.placeable(row, col, length, dirDown)) {
            return false;
        }
        // console.log(row, col, this.checkAdjacent(row, col))
        if (this.board[row][col].getType() != TYPE_EMPTY || !this.checkAdjacent(row, col)) {
            return false;
        }
        const ship = new Ship(length, dirDown);
        this.board[row][col] = new TypeShip(ship);
        for (let i = 1; i < ship.length; ++i) {
            const shipPart = new TypeShipPart(row, col);
            if (dirDown && this.board[row+i][col].getType() == TYPE_EMPTY && this.checkAdjacent(row + i, col, row, col)) {
                this.board[row + i][col] = shipPart;
            } else if (!dirDown && this.board[row][col+i].getType() == TYPE_EMPTY && this.checkAdjacent(row, col + i, row, col)) {
                this.board[row][col + i] = shipPart;
            } else {
                for (let j = i - 1; j >= 1; --j) {
                    const empty = new TypeEmpty();
                    if (dirDown) {
                        this.board[row + j][col] = empty;
                    } else {
                        this.board[row][col + j] = empty;
                    }    
                }
                this.board[row][col] = new TypeEmpty();
                return false;
            }
        }
        this.shipsAmount++;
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