import {Gameboard} from "./gameboard.js";

export class Player {
    constructor(type){
        this.type = type; // player or computer
        this.homeBoard = new Gameboard();
    }
    attack(opponentBoard, row, col) { 
        opponentBoard.receiveAttack(row,col);
        }
    randomAttack(opponentBoard) { 
        //to be used by computer
        let row;
        let col;

        // keep generating until cell has not been hit 
        do { 
            row = Math.floor(Math.random() * 10);
            col = Math.floor(Math.random() * 10);
        } while (opponentBoard.attackedCells[row][col]);
        
        opponentBoard.receiveAttack(row, col);
    }
}


