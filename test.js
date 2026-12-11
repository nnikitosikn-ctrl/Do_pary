const assert = require('node:assert/strict');
const departure = require('./app.js');
assert.equal(departure('10:00',45,10),'09:05');
assert.equal(departure('00:10',30,5),'23:35 (предыдущий день)');
assert.equal(departure('15:00',0,0),'15:00');
assert.throws(()=>departure('30:00',45,10));
assert.throws(()=>departure('10:00',-1,5));
assert.throws(()=>departure('10:00',45.5,10));
console.log('6 tests passed');
