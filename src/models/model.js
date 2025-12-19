export function capitalize(str) {
    if(str.length === 0) {
        return "";
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str) {
    return str.split('').reverse().join('');
}

export class Calculator {
    constructor() {
    }
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
    multiply(a, b) {
        return a * b;
    }
    divide(a, b) {
        return a / b;
    }
}

export function caesarCipher(str, shift) {
    const alpha = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];

    // alphabet map, key: letter, val: index
    const alphaMap = new Map();
    for(let i = 0; i < alpha.length; i++) {
        const letter = alpha[i];
        alphaMap.set(letter, i);
    }

    // simplify shift if > 26
    shift = shift % 26;

    // convert str into an array
    let sList = str.split('');

    // store the indices that are uppercased
    const upperIdxs = [];
    for(let i = 0; i < sList.length; i++) {
        if(sList[i] === sList[i].toUpperCase()) {
            upperIdxs.push(i);
        }
    }

    // convert all letters to lowercase
    sList = sList.join('').toLowerCase().split('');

    // create shifted alphabet list
    const shiftedAlpha = shiftedList(alpha, shift);

    // encode sList lowercase
    const out = sList.slice();
    for(let i = 0; i < out.length; i++) {
        // convert alphabet chars
        if(out[i].match(/[a-z]/i)) {
            // get sList current letter
            const curLetter = out[i];
            // get letter index from map
            const letterIdx = alphaMap.get(curLetter);
            // get converted letter
            const convertedLetter = shiftedAlpha[letterIdx];
            // put converted letter into output
            out[i] = convertedLetter;
        }
        // non alphabet chars are ignored
    }
    // re-uppercase
    for(let i = 0; i < upperIdxs.length; i++) {
        const idx = upperIdxs[i];
        out[idx] = out[idx].toUpperCase();
    }

    return out.join('');
}
function shiftedList(arr, shift) {
    const out = arr.slice();
    // Repeat moving first item to end of list "shift" # of times
    for (let i = 0; i < shift; i++) {
        // gets and removes leftmost item
        let first = out.shift();
        // adds item to right of list
        out.push(first);
    }
    return out;
}

export function analyzeArray(arr) {
    const out = {
        average: arr.reduce((a,b) => a + b) / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length,
    };
    return out;
}
