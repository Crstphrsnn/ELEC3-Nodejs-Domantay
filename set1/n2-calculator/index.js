// Full name: Cristopherson T. Domantay
// Section: IV-BSIT-C
const path = require("node:path");
const operations = require("./operations");
const { formatResult } = require("./formatter");

const [operation, firstInput, secondInput] = process.argv.slice(2);
const firstNumber = Number(firstInput);
const secondNumber = Number(secondInput);

if (!operation || !Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
  console.log(`Usage: node ${path.basename(__filename)} <operation> <number> <number>`);
  process.exit(1);
}

if (!operations[operation]) {
  console.log(`Unknown operation: ${operation}`);
  process.exit(1);
}

try {
  const result = operations[operation](firstNumber, secondNumber);
  console.log(formatResult(operation, firstNumber, secondNumber, result));
} catch (error) {
  console.log(`Error: ${error.message}`);
}