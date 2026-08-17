
class Ship {
    constructor(length, dirDown = false) {
        this.length = length;
        this.hits = 0;
        this.dirDown = dirDown;
    }

    getDirDown() {
        return this.dirDown;
    }

    hit() {
        this.hits++;
    }

    isSunk() {
        return this.length <= this.hits;
    }
}

export default Ship;