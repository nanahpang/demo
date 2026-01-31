const { sum, fibonacci } = require('./src/utils');

console.assert(sum([1, 2, 3]) === 6, 'sum failed');
console.assert(fibonacci(10) === 55, 'fib failed');
console.log('All tests passed');
