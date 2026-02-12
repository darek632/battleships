import {Ship} from "./ship.js"

export class Gameboard { 
    constructor() {
        this.homeGrid = this.gridBuilder();
        // this.awayGrid = this.gridBuilder();
        this.attackedCells = Array(10).fill(null).map(() => Array(10).fill(false));
        this.ships = [];
        this.missedHits =[];
        this.successfulHits = [];
        this.sunk = []
      

    }

    resetBoard() {
    this.homeGrid = this.gridBuilder();
    this.ships = [];
    this.attackedCells = Array(10).fill(null).map(() => Array(10).fill(false));
    this.missedHits = [];
    this.successfulHits = [];
    this.sunk = [];
}

    gridBuilder() { 
        return Array(10).fill(null).map(()=> Array(10).fill(""));
    }

    getHomeGrid() { 
        return this.homeGrid;
    }

    getAllShips() { 
        return this.ships;
    }

    allShipsPlaced() { 
        return this.ships.length === 5;
    }
    populateShips() { 

        let result = [];
         let carrier = new Ship(5);
         let battleship = new Ship(4);
         let destroyer = new Ship(3);
         let destroyer2 = new Ship(3);
         let patrol = new Ship(2);

         result.push(carrier,battleship,destroyer,destroyer2,patrol);

         return result;

         
    }

    displayBoard() {

          let out = "  0 1 2 3 4 5 6 7 8 9\n";

  this.homeGrid.forEach((row, i) => {
    const rowDisplay = row.map(cell => {
      if (cell === null || cell === '') return '·';
      if (typeof cell === 'object') 
        return cell.type[0].toUpperCase();
    }).join(' ');
    out += `${i} ${rowDisplay}\n`;
  });

  // Use stdout instead of console.log to avoid Jest annotations
  process.stdout.write(out);
        
    // console.log("  0 1 2 3 4 5 6 7 8 9");
    // this.homeGrid.forEach((row, i) => {
    //     const rowDisplay = row.map(cell => {
    //         if (cell === null || cell === '') return '·';
    //         return cell[0].toUpperCase();  // First letter: C, B, D, P
    //     }).join(' ');
    //     console.log(`${i} ${rowDisplay}`);
    // });
}

    placeShip(row,col, ship) { 

        // let newBoat = new Ship(length);


        for(let i = col; i < col + ship.length; i++) { 
            if(i >= 10) { 
                console.log("out of map placement, try again");
                return false;
            } 
            if(this.homeGrid[row][i] !== "") { 
                console.log("cells occupied, try a different placement") 
                return false;
            }
        }
        // if places are free add ship to board tally
        this.ships.push(ship);
        for(let i = col; i < col + ship.length; i++) { 
            this.homeGrid[row][i] = ship;
        }

        // console.log(this.homeGrid[row])

        return true;

        // run a for loop for the chunk of array in specificed row
        // if any of them are occupied return FALSE
        // this means cannot be placed

        // if no FALSE, then proceed to:
        // using a for loop again place ship in the chunk of array specified
    }

    placeShipVertical(row,col, ship) { 
        for(let i = row; i < row + ship.length; i++) {
            if(i >= 10) { 
                console.log("out of map placement, try again");
                return false;
            } 
            if(this.homeGrid[i][col] !== "") {
                console.log("cells occupied, try a different placement") 
                return false;
            }
        }
        //if places are free add to tally

        this.ships.push(ship);

        //place in columns

        for(let i = row; i < row + ship.length; i++) { 
        this.homeGrid[i][col] = ship;
        }
        return true;
    }


    receiveAttack(row, col) { 

        // if(this.missedHits.includes([row,col]) || this.successfulHits.includes([row,col])) { 
        //     throw new Error('cell already attacked');
        // }
        // doesn't throw because of checking by reference not by value.

           if (this.attackedCells[row][col]) {
            throw new Error('cell already attacked');
        }
        
        this.attackedCells[row][col] = true;

        const cell = this.homeGrid[row][col];
        if (cell) {
            cell.hit();
            this.successfulHits.push([row, col]);
            if(cell.isSunk() && !this.sunk.includes(cell)) { 
                this.sunk.push(cell);
                if(this.sunk.length === 5) { 
                    this.allSunk();
                }
            }
        } else {
            this.missedHits.push([row, col]);
        }
    }

    allSunk() { 
        if(this.sunk.length !== 5) { 
            // still keeping in case gets called on empty array
             return false;
        } else { 
            for(let i = 0; i < this.sunk.length; i++) { 
                if(!this.sunk[i].isSunk()) { 
                    return false;
                }
            }
            console.log('ALL SHIPS SUNK, GAME OVAH');
            return true;

        }

    }
        
        
        // if(typeof this.homeGrid[row][col] == "object") { 
        //     this.homeGrid[row][col].hit();
        //     return true;
        // } else { 
        //     this.homeGrid[row][col] = 0; 
        //     this.missedHits.push([row,col]);
        //     return false;
        // }
    }

   
    

