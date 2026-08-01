
const TYPE_EMPTY     = 'empty';
const TYPE_SHIP      = 'ship';
const TYPE_SHIP_PART = 'ship_part';

class TypeShip {
    constructor(data) {
        this.type = TYPE_SHIP;
        this.data = data;
        this.isRemain = true;
    }

    getData() {
        return this.data;
    }

    getStatus() {
        return this.isRemain;
    }
    
    getType() {
        return this.type;
    }

    hit() {
        this.isRemain = false;
    }
}

class TypeShipPart {
    constructor(row, col) {
        this.type = TYPE_SHIP_PART;
        this.data = {
            row,
            col,
        };
        this.isRemain = true;
    }

    getType() {
        return this.type;
    }

    hit() {
        this.isRemain = false;
    }

    getStatus() {
        return this.isRemain;
    }

    getData() {
        return this.data;
    }

}


class TypeEmpty {
    constructor() {
        this.type = TYPE_EMPTY;
        this.data = null;
        this.isRemain = true;
    }

    getData() {
        return this.data;
    }

    getType() {
        return this.type;
    }

    setStatus() {
        this.isRemain = false;
    }

    getStatus() {
        return this.isRemain;
    }
}

export {TYPE_EMPTY, TYPE_SHIP, TYPE_SHIP_PART, TypeEmpty, TypeShip, TypeShipPart};