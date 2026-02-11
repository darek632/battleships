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
        
    })
    test ("grid to contain ship in desired coords", ()=> { 
        // let testGrid = new Gameboard();

        testGrid.placeShip(3,4,5);

        expect(testGrid.homeGrid[3]).toEqual([0,1,2,3,4,5,6,7,8,9])

    })
    
})

