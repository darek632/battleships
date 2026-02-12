import {Player } from "./player";

describe("Player", ()=> { 
    test ("to return an object", ()=> {
        let mock = new Player();
        expect(typeof mock).toBe("object");
    })
    
})