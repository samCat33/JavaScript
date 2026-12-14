import {formatCurrency} from '../scripts/utils/money.js'

console.log("start formatCurrency test suite");

console.log("converts cents into dollars");

console.log((formatCurrency(2095) === '20.95') ? 'passed' : 'failed');


console.log("Converts 0 to 0.00");

console.log((formatCurrency(0) === '0.00') ? 'passed' : 'failed');

console.log("converts number with lots of decimals into number with two decimals after division");

console.log((formatCurrency(100.00000) === '1.00') ? 'passed' : 'failed');

console.log("Converts two digit number into cents");

console.log((formatCurrency(50) === '0.50') ? 
'passed' : 'failed'); 

console.log("Converts one-digit number into cents");

console.log((formatCurrency(1) === '0.01') ?
'passed' : 'failed');

console.log("Converts one-digit number into cents with rounding up");

console.log((formatCurrency(0.5) === '0.01') ?
'passed' : 'failed');

console.log("Rounds the cent of a value with dollars down when necessary");

console.log((formatCurrency(800.05) === '8.00') ? 'passed' : 'failed');


console.log("Rounds the cent of a value with dollars up when necessary");

console.log((formatCurrency(800.5) === '8.01') ? 'passed' : 'failed');


console.log("rounding down works with big dollar values");

console.log((formatCurrency(9000.4) === '90.00') ? 'passed' : 'failed');

console.log("rounding up works with big dollar values");
console.log((formatCurrency(9000.5) === '90.01') ? 'passed' : 'failed');

console.log("end formatCurrency test suite");




