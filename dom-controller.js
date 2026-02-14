

import{Gameboard } from "./gameboard.js"
import {Player } from "./player.js"
import {Ship} from "./ship.js"

const createPlayers = () => { 
    const human = new Player('human');
    const computer = new Player('computer');
    return {human, computer}
}

const generateShips = () => {
    return [
        new Ship(5),  // carrier
        new Ship(4),  // battleship
        new Ship(3),  // destroyer
        new Ship(3),  // destroyer2
        new Ship(2),  // patrol
    ];
};

//------------------ DISPLAY-------------------------------------
const renderBoard = (gameboard, element, hideShips = false) => {
    element.innerHTML = '';  // Clear board
    
    gameboard.homeGrid.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            const cellElement = document.createElement('div');
            cellElement.classList.add('cell');
            cellElement.dataset.row = rowIndex;
            cellElement.dataset.col = colIndex;
            
            // Add classes based on cell state
            if (gameboard.attackedCells[rowIndex][colIndex] && cell) {
                cellElement.classList.add('hit');
            } else if (gameboard.attackedCells[rowIndex][colIndex] && !cell) {
                cellElement.classList.add('miss');
            } else if (cell && !hideShips) {
                cellElement.classList.add('ship');
            }
            
            element.appendChild(cellElement);
        });
    });
};

// -----------------------EVENT LISTENERS----------------

const addAttackListeners = (boardElement, callback) => {
    boardElement.querySelectorAll('.cell').forEach(cell => {
        cell.addEventListener('click', () => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            callback(row, col);
        });
    });
};

// ---- GAME LOOP ----

let gameOver = false;

const handleHumanAttack = (row, col, human, computer) => {
  
    if(gameOver) return; // stop if game is over

    try {
        human.attack(computer.homeBoard, row, col);
        
        // Re-render boards
        renderBoard(human.homeBoard, document.getElementById('home-board'));
        renderBoard(computer.homeBoard, document.getElementById('away-board'), true);

        addAttackListeners(
            document.getElementById('away-board'), 
            (row, col) => handleHumanAttack(row, col, human, computer)
        );
        
        // Check game over
        if (computer.homeBoard.allSunk()) {
            displayGameOver('You win!');
            gameOver = true;
            return;
        }
        
        // Computer's turn
        computer.randomAttack(human.homeBoard);
        renderBoard(human.homeBoard, document.getElementById('home-board'));
        
        if (human.homeBoard.allSunk()) {
            displayGameOver('Computer wins!');

        }
    } catch (error) {
        console.log(error.message);  // Already attacked cell etc
    }
};

const displayGameOver = (message) => {
    const gameOver = document.getElementById('game-over');
    gameOver.textContent = message;
    gameOver.style.display = 'block';

};

const randomiseShipSetUp = (fleet, player ) => { 
    // takes each item in fleet array.
    // randomises 2 numbers, 
    // places the ship in that one. 

    fleet.forEach((ship) => { 
    let row, col;
    let placed = false;

        while(!placed) { 
            row = Math.floor(Math.random() * 10);
            col = Math.floor(Math.random() * 10);
            const isHorizontal = Math.random() < 0.5;  
            // true = horizontal
            // false = vertical

            if (isHorizontal && col + ship.length <= 10) {

                placed = player.homeBoard.placeShip(row, col, ship);
            } else if (!isHorizontal && row + ship.length <= 10) {
                placed = player.homeBoard.placeShipVertical(row, col, ship);
            }

        }
    })
}



const testInit = ()=> { 
   const { human, computer } = createPlayers();
   const humanShips = generateShips();
   const computerShips = generateShips();

   randomiseShipSetUp(humanShips,human);
    randomiseShipSetUp(computerShips, computer);

//    //sample placement of home ships
//     human.homeBoard.placeShip(0,0,humanShips[0]);
//     human.homeBoard.placeShip(4,5,humanShips[1]);
//     human.homeBoard.placeShip(7,7,humanShips[2]);
//     human.homeBoard.placeShip(8,1,humanShips[3]);
//     human.homeBoard.placeShip(9,3,humanShips[4]);

//     //sample placement of computer ships
//     computer.homeBoard.placeShip(0,5,computerShips[0]);
//     computer.homeBoard.placeShip(1,0,computerShips[1]);
//     computer.homeBoard.placeShip(2,2,computerShips[2]);
//     computer.homeBoard.placeShip(3,6,computerShips[3]);
//     computer.homeBoard.placeShip(4,4,computerShips[4]);


    // Render initial boards
    renderBoard(human.homeBoard, document.getElementById('home-board'));
    renderBoard(computer.homeBoard, document.getElementById('away-board'), true);

    // Attack listener's to computer board
    addAttackListeners(
        document.getElementById('away-board'), 
        (row, col) => handleHumanAttack(row, col, human, computer)
    );

    document.getElementById('restart-btn').addEventListener('click', () => {
        gameOver = false;  // Reset flag
        testInit();
    });

    document.getElementById('randomise-btn').addEventListener('click', () => {
        // Clear only human ships (keep computer's setup)
        human.homeBoard.resetBoard()
        computer.homeBoard.resetBoard();
        
        
        const humanShips = generateShips();
        randomiseShipSetUp(humanShips, human);
        const computerShips = generateShips();
        randomiseShipSetUp(computerShips,computer);
        
        // Re-render only human board
        renderBoard(human.homeBoard, document.getElementById('home-board'));

        // reset enemy board too
        renderBoard(computer.homeBoard, document.getElementById('away-board'), true);

        addAttackListeners(
        document.getElementById('away-board'), 
        (row, col) => handleHumanAttack(row, col, human, computer)
    );

    });

}





export { testInit, renderBoard, generateShips };
