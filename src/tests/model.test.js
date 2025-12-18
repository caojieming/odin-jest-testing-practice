import { caesarCipher, Calculator, capitalize, reverseString } from '../models/model.js';



test(`capitalizes "duck" into "Duck"`, () => {
    expect(capitalize("duck")).toBe("Duck");
});

test(`capitalizes "d" into "D"`, () => {
    expect(capitalize("d")).toBe("D");
});

test(`capitalizes "" into ""`, () => {
    expect(capitalize("")).toBe("");
});



test(`reverses "duck" into "kcud"`, () => {
    expect(reverseString("duck")).toBe("kcud");
});

test(`reverses "d" into "d"`, () => {
    expect(reverseString("d")).toBe("d");
});

test(`reverses "" into ""`, () => {
    expect(reverseString("")).toBe("");
});



test(`add 10 and 5 into 15`, () => {
    const calc = new Calculator();
    expect(calc.add(10, 5)).toBe(15);
});

test(`subtract 10 and 5 into 5`, () => {
    const calc = new Calculator();
    expect(calc.subtract(10, 5)).toBe(5);
});

test(`multiply 10 and 5 into 50`, () => {
    const calc = new Calculator();
    expect(calc.multiply(10, 5)).toBe(50);
});

test(`divide 10 and 5 into 2`, () => {
    const calc = new Calculator();
    expect(calc.divide(10, 5)).toBe(2);
});



test(`shift "xYz" 3 times, to "aBc"`, () => {
    expect(caesarCipher('xYz', 3)).toBe('aBc');
});

test(`shift "HeLLo" 3 times, to "KhOOr"`, () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test(`shift "Hello, World!" 3 times, to "Khoor, Zruog!"`, () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test(`shift "" 3 times, to ""`, () => {
    expect(caesarCipher('', 3)).toBe('');
});
