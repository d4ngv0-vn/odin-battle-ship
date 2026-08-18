import DomTool from './utils/DOMTool.js';
import './style.css';
import {gameHandler} from './gameHandler.js'

const playAgainBtn = document.querySelector('#restart');
const changeModeBtn = document.querySelector('#gamemode');

const player1Name = document.querySelector('#player1-name');
const player2Name = document.querySelector('#player2-name');


player1Name.addEventListener('input', (e) => {
    gameHandler.player1.setName(e.currentTarget.value);
});

player2Name.addEventListener('input', (e) => {
    gameHandler.player2.setName(e.currentTarget.value);
});

playAgainBtn.addEventListener('click', (e) => {
    gameHandler.reset();
    gameHandler.render();

});

changeModeBtn.addEventListener('click', (e) => {
    gameHandler.changeGamemode();
    changeModeBtn.textContent = !gameHandler.mode ? 'Play with human' : 'Play with computer';
});

gameHandler.reset();
gameHandler.render();
