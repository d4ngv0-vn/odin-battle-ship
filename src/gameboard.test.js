import Gameboard from "./gameboard";
import { TYPE_EMPTY, TYPE_SHIP, TYPE_SHIP_PART } from "./utils/gameBoardHelper";

test('board with 10x10 can place board with length 2 at 0,0 in a row', () => {
    const size = 10;
    const board = new Gameboard(size);
    board.placeShip(0, 0, 2, false);
    expect(board.board[0][0].getType()).toEqual(TYPE_SHIP);
    expect(board.board[0][1].getType()).toEqual(TYPE_SHIP_PART);
    expect(board.board[0][2].getType()).toEqual(TYPE_EMPTY);
    expect(board.board[1][0].getType()).toEqual(TYPE_EMPTY);
    expect(board.board[2][0].getType()).toEqual(TYPE_EMPTY);
});

test('board with 10x10 can place ship with length 2 at 0,0 in a row if receive attack at [0,1], no ship will be sunk', () => {
    const size = 10;
    const board = new Gameboard(size);
    board.placeShip(0, 0, 2, false);
    board.receiveAttack(0, 1);
    expect(board.isAllSunk()).toEqual(false);
});

test('board with 10x10 can place ship with length 2 at 0,0 in a row if receive attack at [0,1] and [0,0], all ship will be sunk', () => {
    const size = 10;
    const board = new Gameboard(size);
    board.placeShip(0, 0, 2, false);
    board.receiveAttack(0, 1);
    board.receiveAttack(0, 0);
    expect(board.isAllSunk()).toEqual(true);
});

test('board with 10x10 can place ship with length 2 at 0,0 in a row; length 4 at [2,2] in a col; if receive attack at [0,1] and [0,0], 1 ship will be sunk', () => {
    const size = 10;
    const board = new Gameboard(size);
    board.placeShip(0, 0, 2, false);
    board.placeShip(2, 2, 4, true);

    board.receiveAttack(0, 1);
    board.receiveAttack(0, 0);
    expect(board.isAllSunk()).toEqual(false);
});

test('cannot place 2 boat at the same grid', () => {
    const size = 10;
    const board = new Gameboard(size);
    expect(board.placeShip(0, 0, 2, false)).toEqual(true);
    expect(board.placeShip(0, 1, 4, true)).toEqual(false);
    expect(board.placeShip(0, 0, 4, true)).toEqual(false);
});


test('cannot place 2 boat adjacently', () => {
    const size = 10;
    const board = new Gameboard(size);
    expect(board.placeShip(0, 0, 2, false)).toEqual(true);
    expect(board.placeShip(1, 0, 4, true)).toEqual(false);
});


test('call check adjacent to an adjacent ship should return false', () => {
    const size = 10;
    const board = new Gameboard(size);
    expect(board.placeShip(0, 0, 2, false)).toEqual(true);
    expect(board.checkAdjacent(1, 0)).toEqual(false);
});

test('call check adjacent to an adjacent ship part should return false', () => {
    const size = 10;
    const board = new Gameboard(size);
    expect(board.placeShip(0, 0, 2, false)).toEqual(true);
    expect(board.checkAdjacent(1, 2)).toEqual(false);
});