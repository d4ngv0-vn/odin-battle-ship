import DomTool from "./utils/DOMTool.js";
import { TYPE_EMPTY, TYPE_SHIP_PART, TYPE_SHIP } from "./utils/gameBoardHelper.js";


function PlayerGameboard(board, player = 1, hide = false) {
    const gameboardScreen = DomTool.create('table', ['gameboard']);

    const SIZE = board.getSize();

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
            const grid = DomTool.create('td', ['grid', `player${player}-grid`], `player${player}-${i}-${j}`);
            grid.innerText = '\u00A0';
    
            if (!board.board[i][j].getStatus()) {
                grid.classList.add('hit');
            }

            if (!board.board[i][j].getStatus() && board.board[i][j].getType() != TYPE_EMPTY) {
                grid.classList.add('ship');
            }

            if (board.board[i][j].getType() != TYPE_EMPTY && !hide) {
                grid.classList.add('ship');
            }
            
        
            DomTool.append(tableRow, [grid]);
        }
        DomTool.append(tbody, [tableRow]);
        DomTool.append(gameboardScreen, [tbody]);
    }

    return gameboardScreen;
}

export default PlayerGameboard;