import DomTool from "./utils/DOMTool.js";
import './gameboardScreen.css';
import Gameboard from "./gameboard.js";

function GameboardScreen(board) {
    // const dom = DomTool.create('div', [], 'gameboard');
    const SIZE = board.getSize();
    const gameboard = new Gameboard(SIZE);

    gameboard.init();

    const gameboardScreen = DomTool.create('table', ['gameboard'])
    const tbody = DomTool.create('tbody', ['table-body']);
    const thead = DomTool.create('thead', ['table-head']);
    const trow = DomTool.create('tr', ['row-col-head']);

    const blankHead = DomTool.create('th', ['col-head', 'head-grid']);

    blankHead.textContent = '\u00A0';
    DomTool.append(trow, [blankHead]);

    for (let i = 0; i < SIZE; ++i) {
        const th = DomTool.create('th', ['col-head', 'head-grid']);
        th.scope = 'col';
        th.textContent = String.fromCharCode(65+i);
        DomTool.append(trow, [th]);
    }

    DomTool.append(thead, [trow]);
    DomTool.append(gameboardScreen, [thead]);

    for (let i = 0; i < SIZE; ++i) {
        const tableRow = DomTool.create('tr', ['table-row']);
        const tcol = DomTool.create('th', ['row-head', 'head-grid']);
        tcol.scope = 'row';

        tcol.textContent = String(i + 1);

        DomTool.append(tableRow, [tcol]);

        for (let j = 0; j < SIZE; ++j) {
            const grid = DomTool.create('td', ['grid'], `${i}-${j}`);
            grid.innerText = '\u00A0';
            grid.addEventListener('click', (e) => {
                console.log(e.currentTarget);
            });
        
            DomTool.append(tableRow, [grid]);
        }
        DomTool.append(tbody, [tableRow]);
        DomTool.append(gameboardScreen, [tbody]);
    }

    // DomTool.append(dom, [gameboard]);

    return gameboardScreen;
}

export default GameboardScreen;