
// Types vs Interfaces
interface User {
    id: number;
    name: string;
}

type ID = number | string;

// Generic Identity
const identity = <T>(arg: T): T => {
    return arg;
};

// Type Guards
function isString(value: unknown): value is string {
    return typeof value === "string";
}

const example = (input: unknown) => {
    if (isString(input)) {
        console.log(input.toUpperCase()); // TS knows 'input' is a string here
    }
};

// Discriminated Union
type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "square"; sideLength: number };

function getArea(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.sideLength ** 2;
    }
}

// Utility Types
interface Todo {
    title: string;
    description: string;
    completed: boolean;
}

type TodoPreview = Pick<Todo, "title" | "completed">;
type TodoInfo = Omit<Todo, "completed">;

console.log("Typescript Playground Ready");

const tdp: TodoPreview = {
    title: "Test",
    completed: true
};

const tdi: TodoInfo = {
    title: "Test",
    description: "Test"
};

const todo: Todo = {
    title: "Test",
    description: "Test",
    completed: true
};

const username: string = "test";
const age: number = 22;
const isLoggedIn: boolean = true;
function add(a: number, b: number): number {
    return a + b;
}

const numbers: number[] = [1, 2, 3, 4, 5];
const strings: string[] = ["a", "b", "c", "d", "e"];
const mixed: (number | string)[] = [1, "a", 2, "b", 3];

function reverseString(str: string): string {
    return str.split("").reverse().join("");
}
// console.log(reverseString("Hello"));    

function fizzBuzz(n: number): string[] {
    const result: string[] = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("FizzBuzz");
        } else if (i % 3 === 0) {
            result.push("Fizz");
        } else if (i % 5 === 0) {
            result.push("Buzz");
        } else {
            result.push(i.toString());
        }
    }
    return result;
}
// console.log(fizzBuzz(15));  
function maxInArray(arr: number[]): number {
    return Math.max(...arr);
    // let max = arr[0];
    // for (let i = 1; i < arr.length; i++) {
    //     if (arr[i] > max) {
    //         max = arr[i];
    //     }
    // }
    // return max;
}
// console.log(maxInArray([1, 2, 3, 4, 5]));   
function removeDuplicates(arr: number[]): number[] {
    return [...new Set(arr)];
}
// console.log(removeDuplicates([5, 1, 2, 2, 3, 4, 4, 5]));    
function isPalindrome(str: string): boolean {
    return str === str.split("").reverse().join("");
}
// console.log(isPalindrome("racecar"));    
function sumArray(arr: number[]): number {
    return arr.reduce((a, b) => a + b, 0);
}
// console.log(sumArray([1, 2, 3, 4, 5]));  
function countEachOccurances(arr: string[]): Record<string, number> {
    const result: Record<string, number> = {};
    for (const str of arr) {
        if (result[str]) {
            result[str]++;
        } else {
            result[str] = 1;
        }
    }
    return result;
}
// console.log(countEachOccurances(["a", "b", "c", "d", "e", "a", "b", "c", "d", "e", "a", "b", "c", "d", "e"]));  
function makeCounter(): () => number {
    let count = 0;
    return () => {
        count++;
        return count;
    };
}
const counter = makeCounter();
// console.log(counter());
// console.log(counter());
// console.log(counter());
function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}
const obj = { a: 1, b: 2, c: { d: 3 } };
const clonedObj = deepClone(obj);
clonedObj.c.d = 4;
console.log(clonedObj.c.d);
console.log(obj.c.d);