import fs from "node:fs";

let data: string;
// convert txt to 2d array
try {
    data = fs.readFileSync("./input.txt", "utf8");
} catch (err) {
    data = "";
    console.error(err);
}

const input = data.split(/\r?\n/);

console.log(data);


const findShortestPaternLength = (code:string) => {
    let matchingPattern:string = '';
    let found = false;
    while(matchingPattern.length < code.length) {
        const index = matchingPattern.length;

        // Add the next character to the pattern
        matchingPattern = matchingPattern.slice(0, index) + code[index] + matchingPattern.slice(index, matchingPattern.length);


        // Does it work in any shifted sets?
        for(let i = 0; i< matchingPattern.length; i++) {
            const shiftedPattern = matchingPattern.slice(i, matchingPattern.length) + matchingPattern.slice(0, i);

            if(doesPatternMatchCode(code, shiftedPattern)){
                break;
            }
        }
        
    }

    console.log('matchingPattern', matchingPattern);


    return matchingPattern.length;
}

const doesPatternMatchCode = (code:string, pattern:string) => {
    let newPattern = pattern;

    console.log('Comparing ', code, pattern)
    for (let i = 0; i<code.length; i++) {

        const patternPos = i%newPattern.length; 

        if (newPattern[patternPos] === '?' ) {
            console.log('Updating pattern')
            console.log('from', newPattern)
            newPattern = newPattern.slice(0, patternPos) + code[i] + newPattern.slice(patternPos+1, newPattern.length);
            
            console.log('to', newPattern)
        } 
        
        if(newPattern[patternPos] !== '?' && newPattern[i%newPattern.length] !== code[i]) {
            return false;
        }
    }

    console.log('newPattern', newPattern);


    return true;

}


// Iterate through each line

// Find the shortest repeatable pattern...


// Keep iterating until we find that the known ones line up?


// ?r??by = 6 rrrrby
// ??? = 1 r
// ?by? = 2 yb

console.log();
console.log(findShortestPaternLength('?r??by'));
console.log();
console.log(findShortestPaternLength('???'));
console.log();
console.log(findShortestPaternLength('?by?'));
