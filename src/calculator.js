#!/usr/bin/env node
'use strict';

/*
  Node.js CLI Calculator - src/calculator.js

  Supported operations (as requested):
  - addition (add)
  - subtraction (sub)
  - multiplication (mul)
  - division (div)

  Usage examples:
    node src/calculator.js add 2 3
    node src/calculator.js sub 10 4
    node src/calculator.js mul 3.5 2
    node src/calculator.js div 10 2
*/

const [,, op, aRaw, bRaw] = process.argv;

function printUsage() {
  console.log('Usage: node src/calculator.js <operation> <a> <b>');
  console.log('Operations: add | sub | mul | div');
}

if (!op || typeof aRaw === 'undefined' || typeof bRaw === 'undefined') {
  printUsage();
  process.exit(1);
}

const a = Number(aRaw);
const b = Number(bRaw);

if (!Number.isFinite(a) || !Number.isFinite(b)) {
  console.error('Error: both operands must be valid numbers');
  process.exit(1);
}

let result;

switch (op.toLowerCase()) {
  case 'add':
    // addition
    result = a + b;
    break;
  case 'sub':
    // subtraction
    result = a - b;
    break;
  case 'mul':
    // multiplication
    result = a * b;
    break;
  case 'div':
    // division - handle divide by zero
    if (b === 0) {
      console.error('Error: division by zero');
      process.exit(2);
    }
    result = a / b;
    break;
  default:
    console.error(`Error: unknown operation '${op}'.`);
    printUsage();
    process.exit(1);
}

// Print result to stdout
console.log(result);
process.exit(0);
