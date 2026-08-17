import DomTool from './utils/DOMTool.js';
import './style.css';
import {gameHandler} from './gameHandler.js'

const playAgainBtn = document.querySelector('#restart');
playAgainBtn.addEventListener('click', (e) => {
    gameHandler.reset();
    gameHandler.render();

});

gameHandler.reset();
gameHandler.render();
