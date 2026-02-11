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

    afterAll(()=> { 
        console.log("\nFinal board after ALL Jest tests:\n");
         testGrid.displayBoard();
    })
    // test("return homeGrid", ()=> { 
    //     let testGrid = new Gameboard(); 

    //     expect(testGrid.placeShip()).toEqual(testGrid.homeGrid);

    // })
    test("to check if desired cells are free", ()=> { 
        let carrier = new Ship(5);
        testGrid.placeShip(2,4, carrier); 

        expect(testGrid.homeGrid[2]).toEqual(["","","","",carrier,carrier,carrier,carrier,carrier,""]);
    })
    test("ship is not placed when cells are occupied", ()=> { 
        let carrier = new Ship(5);

        let battleship = new Ship(4);
         testGrid.placeShip(2,4,carrier); 
        testGrid.placeShip(2,6, battleship);
       

        // console.log(testGrid.homeGrid)

        expect(testGrid.homeGrid[2]).toEqual(["","","","",carrier,carrier,carrier,carrier,carrier,""])
    })
    test("place multiple ships, using objects rather than strings ", ()=> { 

         let carrier = new Ship(5);
         let battleship = new Ship(4);
         let destroyer = new Ship(3);
         let destroyer2 = new Ship(3);
         let patrol = new Ship(2);

        testGrid.placeShip(0,0,carrier);
        testGrid.placeShip(4,5,battleship);
        testGrid.placeShip(7,7,destroyer);
        testGrid.placeShip(8,1,destroyer2);
        testGrid.placeShip(9,3,patrol);

       



        //  testGrid.displayBoard();
        let row5 = testGrid.getHomeGrid()[4];

        console.log(row5);
    


        expect(testGrid.getAllShips()).toHaveLength(5);
        expect(testGrid.allShipsPlaced()).toBe(true);
        expect(testGrid.getHomeGrid()[0]).toContain( carrier);

        expect(row5[5]).toBe(battleship);
        expect(row5[6]).toBe(battleship);
        expect(row5[7]).toBe(battleship);
        expect(row5[8]).toBe(battleship);
          


    })
   
    
})

