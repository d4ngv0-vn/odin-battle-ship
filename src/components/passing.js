import { gameHandler } from "../gameHandler.js";
import DomTool from "../utils/DOMTool.js";
import "./passing.css";

export default function PassingScreen(player) {
    const pass = DomTool.create('div', [], 'passing-screen');
    
    const instruction = DomTool.create('p', [], 'passing-txt', `Pass to ${player}`);

    const doneBtn = DomTool.create('button', ['btn'], 'done-btn', 'Done!');

    doneBtn.addEventListener('click', (e) => {
        gameHandler.clearFill();
    });
    

    DomTool.append(pass, [instruction, doneBtn]);

    return pass; 
}