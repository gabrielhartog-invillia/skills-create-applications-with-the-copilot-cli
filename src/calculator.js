#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition        (+)  : soma dois números
 *   - subtraction     (-)  : subtrai o segundo número do primeiro
 *   - multiplication  (*)  : multiplica dois números
 *   - division        (/)  : divide o primeiro número pelo segundo
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 3   # 2
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 4    # 2.5
 */

// Addition: a + b
function add(a, b) {
  return a + b;
}

// Subtraction: a - b
function subtract(a, b) {
  return a - b;
}

// Multiplication: a * b
function multiply(a, b) {
  return a * b;
}

// Division: a / b (divisão por zero não é permitida)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply, x: multiply,
  divide, '/': divide,
};

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  const operationIsValid = fn !== undefined;
  const argumentsArePresent = rawA !== undefined && rawB !== undefined;
  const numbersAreValid = !Number.isNaN(a) && !Number.isNaN(b);

  if (!operationIsValid || !argumentsArePresent || !numbersAreValid) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
