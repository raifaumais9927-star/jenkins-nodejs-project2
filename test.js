
const assert = require('assert');
const { getMessage } = require('./app');

const result = getMessage();

assert.strictEqual(
    result,
    'Hello! My first Jenkins CI/CD application is running!'
);

console.log('TEST PASSED!');
