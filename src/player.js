import ComputerGameboard from "./computerGameboard.js";
import Gameboard from "./gameboard.js";
import PlayerGameboard from "./playerGameboard.js";
import DomTool from "./utils/DOMTool.js";
import "./player.css";
import random from "./utils/random.js";

class Info {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }

    setName(name) {
        this.name = name;
    }
}

// class PlayerRenderer {
//     render(board, player) {
//         const gameboardScreen = PlayerGameboard(board);
//         const dom = document.querySelector(`#player${player}`);
//         DomTool.clear(dom);
//         DomTool.append(dom, [gameboardScreen]);
//     }
// }

// class ComputerRenderer {
//     render(board) {
//         const gameboardScreen = ComputerGameboard(board);
//         const dom = document.querySelector('#player2');
//         DomTool.clear(dom);
//         DomTool.append(dom, [gameboardScreen]);
//     }
// }

class Player {
    constructor(size, player = 1) {
        this.board = new Gameboard(size);
        this.info = new Info("name");
        this.player = player;
        this.placeShip();
        // this.render();
        this.turn = false;
    }

    placeShip() {
        const size = this.board.getSize();
        const position = [];
    
        for (let i = 4; i >= 1; --i) {
            for (let j = i; j <= 4; ++j) {
                let x = random.getRandomInRange(0, size-1);
                let y = random.getRandomInRange(0, size-1);
                let dir = random.getRandomInRange(0, 1);
                let tries = 0;

                while (!(this.board.placeShip(x, y, i, dir) || this.board.placeShip(x, y, i, !dir)) && tries < 100) {
                    x = random.getRandomInRange(0, size-1);
                    y = random.getRandomInRange(0, size-1);
                    dir = random.getRandomInRange(0, 1);
                    tries++;
                }
            }
        }
        // console.log(this.board.shipsAmount,this.board.board)
    }

    getName() {
        return this.info.getName();
    }

    setName(name) {
        this.info.setName(name);
    }

    hasTurn() {
        return this.turn;
    }

    giveTurn() {
        this.turn = true;
    }
}

class PlayerComputer {
    constructor(size) {
        this.board = new Gameboard(size);
        this.info = new Info("Computer");
        this.placeShip();
        this.turn = false;
    }

    placeShip() {
        const size = this.board.getSize();
        const position = [];
    
        for (let i = 4; i >= 1; --i) {
            for (let j = i; j <= 4; ++j) {
                let x = random.getRandomInRange(0, size-1);
                let y = random.getRandomInRange(0, size-1);
                let dir = random.getRandomInRange(0, 1);
                let tries = 0;

                while (!(this.board.placeShip(x, y, i, dir) || this.board.placeShip(x, y, i, !dir)) && tries < 100) {
                    x = random.getRandomInRange(0, size-1);
                    y = random.getRandomInRange(0, size-1);
                    dir = random.getRandomInRange(0, 1);
                    tries++;
                }
            }
        }
    }

    hasTurn() {
        return this.turn;
    }
    
    getName() {
        return this.info.getName();
    }

    setName(name) {
        this.info.setName(name);
    }

    giveTurn() {
        this.turn = true;
    }
}

export {Player, PlayerComputer};