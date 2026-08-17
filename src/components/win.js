import DomTool from "../utils/DOMTool.js";
import { gameHandler } from "../gameHandler.js";
import "./win.css";

export default function Win(playerName) {
    const win = DomTool.create('div', [], 'win');

    const winText = DomTool.create('p', [], 'win-txt', `Player ${playerName} win!`);

    const playAgainBtn = DomTool.create('button', ['btn'], 'play-again-btn', 'Play again?');
    playAgainBtn.addEventListener('click', (e) => {
        gameHandler.reset();
        gameHandler.render();
        const winBackground = document.querySelector('#win-background');
        DomTool.clear(winBackground);
    });

    DomTool.append(win, [winText, playAgainBtn]);

    return win;
}

