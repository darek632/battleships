import {Ship} from "./ship.js"

export class Gameboard { 
    constructor() {
        this.homeGrid = this.gridBuilder();
        this.awayGrid = this.gridBuilder();
      

    }

    gridBuilder() { 
        return Array(10).fill(null).map(()=> Array(10).fill(""));
    }

    placeShip(row,col, length) { 

        let newBoat = new Ship(length);

        // // for(i=0; i < this.homeGrid[xCoord].length; i++) { 
        // //     this.homeGrid[xCoord][i] = i;
        // // }
        // // for loop to check if slicer works

        // let rowCopy = [...this.homeGrid[xCoord]];
        // // create a copy array using a spread operator. rather than a reference to same array.

        // let placeHolder = rowCopy.slice(rowCopy[yCoord], yCoord + length);

        for(let i = col; i < col + length; i++) { 
            if(i >= 10) { 
                console.log("out of map placement, try again");
                return false;
            } 
            if(this.homeGrid[row][i] !== "") { 
                console.log("cells occupied, try a different placement") 
                return false;
            }
        }

        for(let i = col; i < col + length; i++) { 
            this.homeGrid[row][i] = newBoat.type;
        }

        console.log(this.homeGrid[row])


        // run a for loop for the chunk of array in specificed row
        // if any of them are occupied return FALSE
        // this means cannot be placed

        // if no FALSE, then proceed to:
        // using a for loop again place ship in the chunk of array specified

        // return true

        


        // return this.homeGrid;
    }

}

