import Gameboard from "./gameboard.js";

class Player {
    constructor(size) {
        this.board = new Gameboard(size);
        this.name = 'player';
    }

    setName(name) {
        this.name = name;
    }
}