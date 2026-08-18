import {PlayerComputer, Player} from "./player.js";
import PlayerGameboard from "./playerGameboard.js";
import ComputerGameboard from "./computerGameboard.js";
import DomTool from "./utils/DOMTool.js";
import random from "./utils/random.js";
import Win from "./components/win.js";
import { TYPE_EMPTY } from "./utils/gameBoardHelper.js";
import PassingScreen from "./components/passing.js";

class GameHandler {
    constructor(size = 10, mode = false) {
        this.mode = mode;
        this.turn = false;
        this.size = size;
        this.change = false;
        // this.player1 = new Player(10, 1);
        // this.player2 = new PlayerComputer(10);
    }

    addClickEvent() {
        const grids = document.querySelectorAll('.computer-grid');
        for (const grid of grids) {
            grid.addEventListener('click', (e) => {
                if (this.turn) {
                    const id = e.currentTarget.id;
                    const x = Number(id.split('-')[1]);
                    const y = Number(id.split('-')[2]);
                    
                    if (this.player2.board.canAttack(x, y)) {
                        this.turn = false;
                        if (this.player2.board.board[x][y].getType() != TYPE_EMPTY) {
                            this.turn = true;
                        }
                        this.player2.board.receiveAttack(x, y);
                        if (this.player2.board.isSunk(x, y)) {
                            this.player2.board.eleminateEmpties(x, y);
                        }
                        if (this.checkWinner() == 1) {
                            const win = Win(this.player1.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        } else if (this.checkWinner() == 2) {
                            const win = Win(this.player2.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        }
                        this.render();
                        while (!this.turn) {
                            this.attack();
                            this.render();
                        }
                    }


                }
            });
        }
    }

    addClickEventToBoth() {
        const grids1 = document.querySelectorAll(`.player${this.player2.player}-grid`);
        for (const grid of grids1) {
            grid.addEventListener('click', (e) => {
                if (this.turn) {
                    const id = e.currentTarget.id;
                    const x = Number(id.split('-')[1]);
                    const y = Number(id.split('-')[2]);
                    
                    if (this.player2.board.canAttack(x, y)) {
                        this.turn = false;
                        this.change = true;
                        if (this.player2.board.board[x][y].getType() != TYPE_EMPTY) {
                            this.turn = true;
                            this.change = false;

                        }
                        this.player2.board.receiveAttack(x, y);
                        if (this.player2.board.isSunk(x, y)) {
                            this.player2.board.eleminateEmpties(x, y);
                        }
                        if (this.checkWinner() == 1) {
                            const win = Win(this.player1.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        } else if (this.checkWinner() == 2) {
                            const win = Win(this.player2.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        }
                        this.render();
                    }


                }
            });
        }
        const grids2 = document.querySelectorAll(`.player${this.player1.player}-grid`);
        for (const grid of grids2) {
            grid.addEventListener('click', (e) => {
                if (!this.turn) {
                    const id = e.currentTarget.id;
                    const x = Number(id.split('-')[1]);
                    const y = Number(id.split('-')[2]);
                    

                    if (this.player1.board.canAttack(x, y)) {
                        this.turn = true;
                        this.change = true;

                        if (this.player1.board.board[x][y].getType() != TYPE_EMPTY) {
                            this.turn = false;
                            this.change = false;

                        }
                        this.player1.board.receiveAttack(x, y);
                        if (this.player1.board.isSunk(x, y)) {
                            this.player1.board.eleminateEmpties(x, y);
                        }
                        if (this.checkWinner() == 1) {
                            const win = Win(this.player1.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        } else if (this.checkWinner() == 2) {
                            const win = Win(this.player1.info.getName());
                            const dom = document.querySelector('#fill');
                            DomTool.append(dom, [win]);
                        }
                        this.render();
                    }


                }
            });
        }
    }

    attack() {
        let x = random.getRandomInRange(0, this.size-1);
        let y = random.getRandomInRange(0, this.size-1);
        // let tries = 0;
        while (!this.player1.board.canAttack(x, y)) {
            // tries++;
            x = random.getRandomInRange(0, this.size-1);
            y = random.getRandomInRange(0, this.size-1);
            // console.log(tries);
        }
        this.player1.board.receiveAttack(x, y);
        this.turn = true;
        if (this.player1.board.board[x][y].getType() != TYPE_EMPTY) {
            this.turn = false;
        }
        if (this.player1.board.isSunk(x, y)) {
            this.player1.board.eleminateEmpties(x, y);
        }
        if (this.checkWinner() == 1) {
            const win = Win(this.player1.info.getName());
            const dom = document.querySelector('#fill');
            DomTool.append(dom, [win]);
        } else if (this.checkWinner() == 2) {
            const win = Win(this.player2.info.getName());
            const dom = document.querySelector('#fill');
            DomTool.append(dom, [win]);
        }
    }

    checkWinner() {
        if (this.player1.board.isAllSunk()) {
            return 2;
        } else if (this.player2.board.isAllSunk()) {
            return 1;
        }
        return 0;
    }

    clearFill() {
        const fill = document.querySelector('#fill');
        DomTool.clear(fill);
    }

    render() {
        let hide = this.turn ? false : true;
        const gameboardScreen1 = PlayerGameboard(this.player1.board, this.player1.player, hide);
        if (!this.turn) {
            gameboardScreen1.classList.toggle('turn');
            // gameboardScreen1.classList.toggle('hide');
        }
        const dom1 = document.querySelector(`#player${this.player1.player}`);
        DomTool.clear(dom1);
        DomTool.append(dom1, [gameboardScreen1]);
        if (!this.mode) {
            const gameboardScreen2 = ComputerGameboard(this.player2.board);
            if (this.turn) {
                gameboardScreen2.classList.toggle('turn');
            }
            const dom2 = document.querySelector('#player2');
            DomTool.clear(dom2);
            DomTool.append(dom2, [gameboardScreen2]);
        } else {
            let hide = this.turn ? true : false;
            const gameboardScreen2 = PlayerGameboard(this.player2.board, this.player2.player, hide);
            if (this.turn) {
                gameboardScreen2.classList.toggle('turn');
                // gameboardScreen2.classList.toggle('hide');
            }
            const dom2 = document.querySelector(`#player${this.player2.player}`);
            DomTool.clear(dom2);
            DomTool.append(dom2, [gameboardScreen2]);    
        }

        
        const ship1Count = document.querySelector('#player1-count');
        const ship2Count = document.querySelector('#player2-count');

        ship1Count.textContent = `Ships remain: ${gameHandler.player1.board.getRemainShips()}`;
        ship2Count.textContent = `Ships remain: ${gameHandler.player2.board.getRemainShips()}`;


        if (this.mode && this.change) {
            let player = !this.turn ? this.player2.getName() : this.player1.getName();
            const passingScreen = PassingScreen(player);
            const fill = document.querySelector('#fill');
            DomTool.append(fill, [passingScreen]);
        }

        
        if (!this.mode) {
            this.addClickEvent();
        } else {
            this.addClickEventToBoth();
        }
    }

    changeGamemode() {
        this.mode = !this.mode;
        gameHandler.setup();
        // gameHandler.reset();
        gameHandler.render();
    }

    setup() {
        this.player1 = new Player(10, 1);
        if (!this.mode) {
            this.player2 = new PlayerComputer(10);
        } else {
            this.change = true;
            this.player2 = new Player(10, 2);
        }

        const player1Name = document.querySelector('#player1-name');
        const player2Name = document.querySelector('#player2-name');

        gameHandler.player1.setName(player1Name.value);
        gameHandler.player2.setName(player2Name.value);
        

        this.turn = true;
    }

    reset() {
        this.setup();
    }
}

const SIZE = 10;
let gamemode = false;
const gameHandler = new GameHandler(SIZE, gamemode);

export {gamemode, gameHandler, SIZE};