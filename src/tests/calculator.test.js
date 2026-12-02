const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const {
  add, subtract, multiply, divide, modulo, power, exponentiation, squareRoot,
} = require('../calculator');

const CLI = path.join(__dirname, '..', 'src', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' }); 

describe('funções', () => {
  test('add', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-2, 2), 0);
    assert.equal(add(0.5, 0.25), 0.75);
  });

  test('subtract', () => {
    assert.equal(subtract(10, 4), 6);
    assert.equal(subtract(3, 5), -2);
  });

  test('multiply', () => {
    assert.equal(multiply(45, 2), 90);
    assert.equal(multiply(7, 0), 0);
    assert.equal(multiply(-3, 3), -9);
  });

  test('divide', () => {
    assert.equal(divide(20, 5), 4);
    assert.equal(divide(10, 4), 2.5);
  });

  test('divide por zero lança erro', () => {
    assert.throws(() => divide(1, 0), /Divisão por zero/);
  });

  test('modulo', () => {
    assert.equal(modulo(10, 3), 1);
    assert.equal(modulo(-10, 3), -1);
    assert.equal(modulo(5.5, 2), 1.5);
  });

  test('modulo por zero e operandos não finitos lançam erro', () => {
    assert.throws(() => modulo(1, 0), /Módulo por zero/);
    assert.throws(() => modulo(Infinity, 2), /finitos/);
    assert.throws(() => modulo(2, NaN), /finitos/);
  });

  test('power', () => {
    assert.equal(power(2, 3), 8);
    assert.equal(power(2, -1), 0.5);
    assert.equal(power(5, 0), 1);
    assert.equal(power(9, 0.5), 3);
    assert.equal(power(-2, 3), -8);
    assert.equal(power(0, 0), 1);
  });

  test('exponentiation', () => {
    assert.equal(exponentiation(2, 3), 8);
    assert.equal(exponentiation(2, -1), 0.5);
    assert.equal(exponentiation(5, 0), 1);
    assert.equal(exponentiation(9, 0.5), 3);
  });

  test('exponentiation com resultado inválido ou operando não finito lança erro', () => {
    assert.throws(() => exponentiation(-8, 0.5), /real e finito/);
    assert.throws(() => exponentiation(0, -1), /real e finito/);
    assert.throws(() => exponentiation(10, 1000), /real e finito/);
    assert.throws(() => exponentiation(Infinity, 2), /finitos/);
  });

  test('squareRoot', () => {
    assert.equal(squareRoot(9), 3);
    assert.equal(squareRoot(0), 0);
    assert.equal(squareRoot(2.25), 1.5);
  });

  test('squareRoot de negativo ou não finito lança erro', () => {
    assert.throws(() => squareRoot(-1), /negativo/);
    assert.throws(() => squareRoot(-0.0001), /negativo/);
    assert.throws(() => squareRoot(-Number.MAX_VALUE), /negativo/);
    assert.throws(() => squareRoot(-Infinity), /finito/);
    assert.throws(() => squareRoot(Infinity), /finito/);
    assert.throws(() => squareRoot(NaN), /finito/);
  });

  test('casos extremos', () => {
    assert.equal(squareRoot(Number.MAX_VALUE), Math.sqrt(Number.MAX_VALUE));
    assert.equal(squareRoot(Number.MIN_VALUE), Math.sqrt(Number.MIN_VALUE));
    assert.equal(squareRoot(1e300), 1e150);
    assert.ok(squareRoot(-0) === 0); // -0 === 0; sqrt(-0) é -0 por definição
    assert.throws(() => divide(5, -0), /Divisão por zero/);
    assert.throws(() => modulo(5, -0), /Módulo por zero/);
    assert.equal(modulo(0, 5), 0);
    assert.equal(exponentiation(0, 0), 1);
    assert.equal(exponentiation(-2, 3), -8);
    assert.throws(() => exponentiation(Number.MAX_VALUE, 2), /real e finito/);
    assert.equal(add(Number.MAX_SAFE_INTEGER, 1), 2 ** 53);
  });
});

describe('CLI', () => {
  test('operações por nome', () => {
    assert.equal(run('add', '2', '3').stdout.trim(), '5');
    assert.equal(run('subtract', '10', '4').stdout.trim(), '6');
    assert.equal(run('multiply', '45', '2').stdout.trim(), '90');
    assert.equal(run('divide', '20', '5').stdout.trim(), '4');
  });

  test('operações por símbolo', () => {
    assert.equal(run('+', '2', '3').stdout.trim(), '5');
    assert.equal(run('-', '10', '4').stdout.trim(), '6');
    assert.equal(run('*', '45', '2').stdout.trim(), '90');
    assert.equal(run('x', '45', '2').stdout.trim(), '90');
    assert.equal(run('/', '20', '5').stdout.trim(), '4');
  });

  test('novas operações por nome e símbolo', () => {
    assert.equal(run('modulo', '10', '3').stdout.trim(), '1');
    assert.equal(run('%', '10', '3').stdout.trim(), '1');
    assert.equal(run('exponentiation', '2', '3').stdout.trim(), '8');
    assert.equal(run('**', '2', '3').stdout.trim(), '8');
    assert.equal(run('^', '2', '3').stdout.trim(), '8');
    assert.equal(run('sqrt', '9').stdout.trim(), '3');
    assert.equal(run('squareRoot', '9').stdout.trim(), '3');
  });

  test('power por nome e símbolo', () => {
    assert.equal(run('power', '2', '3').stdout.trim(), '8');
    assert.equal(run('**', '2', '3').stdout.trim(), '8');
    assert.equal(run('^', '2', '3').stdout.trim(), '8');
  });

  test('erros de operação retornam código 1 e mensagem', () => {
    const cases = [
      [['divide', '1', '0'], /Divisão por zero/],
      [['modulo', '1', '0'], /Módulo por zero/],
      [['sqrt', '-4'], /negativo/],
      [['exponentiation', '-8', '0.5'], /real e finito/],
    ];
    for (const [args, message] of cases) {
      const r = run(...args);
      assert.equal(r.status, 1);
      assert.match(r.stderr, message);
    }
  });

  test('entradas inválidas mostram uso e retornam erro', () => {
    const invalid = [
      ['foo', '1', '2'], ['add', '2'], ['add', 'a', '1'], ['add', 'Infinity', '1'],
      ['sqrt'], ['sqrt', 'abc'], ['toString', '1', '2'], [],
    ];
    for (const args of invalid) {
      const r = run(...args);
      assert.equal(r.status, 1);
      assert.match(r.stderr, /Uso:/);
    }
  });
});
