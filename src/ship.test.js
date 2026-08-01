import Ship from './ship';

test('ship with length 5 and call hit() 5 times should sunk', () => {
    const length = 5;
    const ship = new Ship(length);
    for (let i = 0; i < 5; ++i) {
        ship.hit();
    }
    expect(ship.isSunk())
        .toEqual(true);
});

test('ship with length 5 and call hit() 3 times should not sunk', () => {
    const length = 5;
    const ship = new Ship(length);
    for (let i = 0; i < 3; ++i) {
        ship.hit();
    }
    expect(ship.isSunk())
        .toEqual(false);
});