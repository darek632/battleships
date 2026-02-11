import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";
 
describe("Gameboard set up", ()=> {
    test("4 grids",()=> {
        let testGrid = new Gameboard();

        expect(testGrid.homeGrid.length).toBe(10);
        expect(testGrid.awayGrid[5]).toEqual(["","","","","","","","","", ""])
    })

})

describe("ship placer", ()=> { 

    let testGrid;

    beforeEach(()=> { 
        testGrid = new Gameboard();
    })
    // test("return homeGrid", ()=> { 
    //     let testGrid = new Gameboard(); 

    //     expect(testGrid.placeShip()).toEqual(testGrid.homeGrid);

    // })
    test("to check if desired cells are free", ()=> { 
        testGrid.placeShip(2,4, 5); 

        expect(testGrid.homeGrid[2]).toEqual(["","","","","carrier","carrier","carrier","carrier","carrier",""]);
    })
    test("ship is not placed when cells are occupied", ()=> { 
         testGrid.placeShip(2,4, 5); 
        testGrid.placeShip(2,6, 4);

        expect(testGrid.homeGrid[2]).toEqual(["","","","","carrier","carrier","battleship","battleship","battleship","battleship"])
    })
   
    
})

