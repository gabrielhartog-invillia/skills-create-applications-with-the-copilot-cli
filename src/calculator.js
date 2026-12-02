#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition        (+)  : soma dois números
 *   - subtraction     (-)  : subtrai o segundo número do primeiro
 *   - multiplication  (*)  : multiplica dois números
 *   - division        (/)  : divide o primeiro número pelo segundo
 *   - modulo          (%)  : resto da divisão (sinal do primeiro número)
 *   - exponentiation  (**) : eleva o primeiro número ao segundo
 *   - squareRoot           : raiz quadrada de um número não negativo
 *
 * Uso:
 *   node src/calculator.js <operação> <a> [b]
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 3   # 2
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 4    # 2.5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js exponentiation 2 3 # 8
 *   node src/calculator.js sqrt 9         # 3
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

// Modulo: a % b (módulo por zero não é permitido)
function modulo(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Os operandos devem ser números finitos.');
  }
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Exponentiation: a ** b (resultado deve ser real e finito)
function exponentiation(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Os operandos devem ser números finitos.');
  }
  const result = a ** b;
  if (!Number.isFinite(result)) {
    throw new Error('A potência deve resultar em um número real e finito.');
  }
  return result;
}

// Square root: √a (raiz de número negativo não é permitida)
function squareRoot(a) {
  if (!Number.isFinite(a)) {
    throw new Error('O operando deve ser um número finito.');
  }
  if (a < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(a);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply, x: multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  exponentiation, '**': exponentiation, '^': exponentiation,
  squareRoot, sqrt: squareRoot,
};

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  const operationIsValid = Object.hasOwn(operations, op);
  const isUnaryOperation = fn === squareRoot;
  const argumentsArePresent = rawA !== undefined && (isUnaryOperation || rawB !== undefined);
  const numbersAreValid = Number.isFinite(a) && (isUnaryOperation || Number.isFinite(b));

  if (!operationIsValid || !argumentsArePresent || !numbersAreValid) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|exponentiation> <a> <b> ou node src/calculator.js <sqrt|squareRoot> <a>');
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

module.exports = { add, subtract, multiply, divide, modulo, exponentiation, squareRoot };
