import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";
 
// describe("Gameboard set up", ()=> {
//     test("4 grids",()=> {
//         let testGrid = new Gameboard();

//         expect(testGrid.homeGrid.length).toBe(10);
//         expect(testGrid.awayGrid[5]).toEqual(["","","","","","","","","", ""])
//     })

// })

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

describe("receive attack", ()=> {


 let testGrid;
    let carrier;

    beforeEach(() => {
        testGrid = new Gameboard();
        carrier = new Ship(5);
        testGrid.placeShip(0, 0, carrier);
    });

    // Test 1: Most basic - does it exist?
    test("receiveAttack is a function", () => {
        expect(typeof testGrid.receiveAttack).toBe('function');
    });

    // Test 2: Hit registers on ship
    test("hit registers on ship when coordinates match", () => {
        testGrid.receiveAttack(0, 0);
        expect(carrier.hits).toBe(1);
    });

    // Test 3: Miss is recorded
    test("missed shot is recorded", () => {
        testGrid.receiveAttack(5, 5);  // Empty cell
    
        expect(testGrid.missedHits).toContainEqual([5, 5]);
    });

    // Test 4: Miss doesn't hit ship
    test("missed shot doesn't register on ship", () => {
        testGrid.receiveAttack(5, 5);  // Empty cell
        expect(carrier.hits).toBe(0);
    });

    // Test 5: Multiple hits
    test("multiple hits register correctly", () => {
        testGrid.receiveAttack(0, 0);
        testGrid.receiveAttack(0, 1);
        expect(carrier.hits).toBe(2);
    });

    // Test 6: Ship sinks after enough hits
    test("ship sinks after enough hits via receiveAttack", () => {
        testGrid.receiveAttack(0, 0);
        testGrid.receiveAttack(0, 1);
        testGrid.receiveAttack(0, 2);
        testGrid.receiveAttack(0, 3);
        testGrid.receiveAttack(0, 4);
        expect(carrier.isSunk()).toBe(true);
    });

    test("gameBoard knows when a ship has been sunk", ()=> { 
        // run isSunk after each hit
        // if true, add it to some sort of tally
        testGrid.receiveAttack(0, 0);
        testGrid.receiveAttack(0, 1);
        testGrid.receiveAttack(0, 2);
        testGrid.receiveAttack(0, 3);
        testGrid.receiveAttack(0, 4);




        expect(testGrid.sunk).toContain(carrier);
        

    })
    test("gameboard knows when ALL ships have been sunk", ()=> { 
        // create a function that:
        // checks if sunk is 5 length.
        // check if all objects.isSunk are true
        // return MESSAGE CONFIRMING GAME OVER.

        // sink all ships
         // create all ships (carrier in beforeEeach)
         let battleship = new Ship(4);
         let destroyer = new Ship(3);
         let destroyer2 = new Ship(3);
         let patrol = new Ship(2);

        // place all ships
        testGrid.placeShip(4,5,battleship);
        testGrid.placeShip(7,7,destroyer);
        testGrid.placeShip(8,1,destroyer2);
        testGrid.placeShip(9,3,patrol);

        //carrier
        testGrid.receiveAttack(0, 0);
        testGrid.receiveAttack(0, 1);
        testGrid.receiveAttack(0, 2);
        testGrid.receiveAttack(0, 3);
        testGrid.receiveAttack(0, 4);
        //battleship
        testGrid.receiveAttack(4, 5);
        testGrid.receiveAttack(4, 6);
        testGrid.receiveAttack(4, 7);
        testGrid.receiveAttack(4, 8);
        //destroyer
        testGrid.receiveAttack(7, 7);
        testGrid.receiveAttack(7, 8);
        testGrid.receiveAttack(7, 9);
        //destroyer2
        testGrid.receiveAttack(8, 1);
        testGrid.receiveAttack(8, 2);
        testGrid.receiveAttack(8, 3);
        //patrol
        testGrid.receiveAttack(9, 3);
        testGrid.receiveAttack(9, 4);

        console.log(testGrid.sunk);


        expect(testGrid.allSunk()).toEqual(true);
    })


});

