export function hello() { 
    console.log("hello you gnat");

    let result = {}

    return result;
}

export class Ship { 
    constructor(length) { 
        this.length = length;
        this.hits = 0;
        this.type = this.typeSorter();
        //always start accumulator variables at 0 or "" otherwise will be null/undefined
    }

    hit() { 
        this.hits += 1;

    }

    typeSorter() {

        const types = { 
            5: "carrier",
            4: "battleship",
            3: "destroyer",
            2: "patrol",
        }

        return types[this.length] || "unknown";
        
        // if(this.length == 5) { 
        //     return "carrier"
        // } else if(this.length == 4) { 
        //     return "battleship"
        // } else if(this.length == 3) {
        //     return "destroyer"
        // } else if(this.length == 2) { 
        //     return "patrol";
        // } else { 
        //    return null;
        // }
    }

    isSunk() { 
    //     if(this.hits >= this.length) { 
    //         return true;

    //     } else   
    //         return false;
    
     return this.hits >= this.length;
     
    }

   
}