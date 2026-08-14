import Gameboard from "./gameboard.js";
import GameboardScreen from "./gameboardScreen.js";
import DomTool from "./utils/DOMTool.js";

class Player {
    constructor(type, size) {
        this.board = new Gameboard(size);
        this.name = 'player';
        this.type = 'player';
    }

    setName(name) {
        this.name = name;
    }

    render() {
        const gameboardScreen = GameboardScreen(this.board);
        const dom = DomTool.getContent();
        DomTool.append(dom, [gameboardScreen]);
    }

    getType() {
        return this.type;
    }
}

export default Player;