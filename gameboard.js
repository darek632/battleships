import {Ship} from "./ship.js"

export class Gameboard { 
    constructor() {
        this.homeGrid = this.gridBuilder();
        this.awayGrid = this.gridBuilder();
      

    }

    gridBuilder() { 
        return Array(10).fill(null).map(()=> Array(10).fill(""));
    }

    placeShip(xCoord,yCoord, length) { 

        let newBoat = new Ship(length);

        for(i=0; i < this.homeGrid[xCoord].length; i++) { 
            this.homeGrid[xCoord][i] = i;
        }
        // for loop to check if slicer works


        let rowCopy = [...this.homeGrid[xCoord]];
        // create a copy array using a spread operator. rather than a reference to same array.

        let placeHolder = rowCopy.slice(rowCopy[yCoord], yCoord + length);

        console.log(placeHolder);

        console.log(this.homeGrid);

        return this.homeGrid;
    }

}

