import Player from './player.js';
import DomTool from './utils/DOMTool.js';
import GameboardScreen from './gameboardScreen.js';
import './style.css';

const TYPE_PLAYER = 'player';
const TYPE_COMPUTER = 'computer';


const player1 = new Player(TYPE_PLAYER, 10);
const player2 = new Player(TYPE_COMPUTER, 10);

player1.render();
player2.render();