import { isMinor, isAdult, isSenior } from './ageChecker.js';
import { isNegative, isZero, isPositive, isOdd, isEven } from './numberChecker.js';

const num = 65;



console.log("Minor:", isMinor(num));
console.log("Adult:", isAdult(num));
console.log("Senior:", isSenior(num));

console.log("Negative:", isNegative(num));
console.log("Zero:", isZero(num));
console.log("Positive:", isPositive(num));
console.log("Odd:", isOdd(num));
console.log("Even:", isEven(num));

