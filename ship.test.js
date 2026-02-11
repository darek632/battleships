import {hello, Ship} from "./ship.js"

describe("test test", ()=> { 

    test("correct set up", () => {
        expect(typeof hello()).toBe("object");
    });

})

describe("ship", ()=> {

    let testShip;

    beforeEach(()=> { 
        testShip = new Ship(5);
    })


    test("to be set up correctly", ()=> { 
        
        console.log("currently is the ship sunk?",testShip.isSunk());
        expect(testShip.isSunk()).toBe(false);
    });
    test("to have correct length", ()=> {
        expect(testShip.length).toBe(5);
    });
    test("sinks after enough hits", ()=> { 
        testShip.hit();
        testShip.hit();
        testShip.hit();
        testShip.hit();
        testShip.hit();
        expect(testShip.isSunk()).toBe(true);
    });
    test("doesn't sink early", ()=> { 
        console.log(testShip.hits);
        testShip.hit();
        testShip.hit();
        expect(testShip.isSunk()).toBe(false);
    });
    test("to be correct type", ()=> { 
        let smallerShip = new Ship(4);
        let evenSmaller = new Ship(3);

        expect(testShip.type).toEqual("carrier");
        expect(smallerShip.type).toEqual("battleship");
        expect(evenSmaller.type).toEqual("destroyer");
        



    })
})


