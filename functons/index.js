import { hello, helloName } from './display.js';
import { sum, subtract, multiply, divide } from './compute.js';

hello();
helloName('Reynalyn');

console.log("The sum is", sum(1, 2));

const add = sum(1, 5);
console.log(add);

const sub = subtract(10, 3);
console.log(sub);

const mul = multiply(4, 5);
console.log(mul);

const div = divide(20, 4);
console.log(div);
