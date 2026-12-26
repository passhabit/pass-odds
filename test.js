// Run with: node test.js
var assert = require('assert');
var P = require('./passodds.js');

assert.strictEqual(P.needed(150, 70), 105);
assert.strictEqual(P.needed(60, 70), 42);
assert.strictEqual(P.needed(135, 70), 95);

// With 1 practice question, right, a 1-question exam is 2 in 3 (rule of succession)
assert(Math.abs(P.passOdds({ right: 1, answered: 1, questions: 1, passPercent: 100 }) - 2 / 3) < 1e-9);

// Compare with a plain simulation: draw a true skill, then sit the exam
function simulate(o, runs) {
  var need = P.needed(o.questions, o.passPercent), pass = 0;
  function gamma(k) { var s = 0; while (k-- > 0) s -= Math.log(1 - Math.random()); return s; }
  for (var r = 0; r < runs; r++) {
    var x = gamma(o.right + 1), y = gamma(o.answered - o.right + 1), skill = x / (x + y), got = 0;
    for (var q = 0; q < o.questions; q++) if (Math.random() < skill) got++;
    if (got >= need) pass++;
  }
  return pass / runs;
}
[[150, 200, 150, 70], [24, 30, 60, 70], [140, 200, 100, 75]].forEach(function (c) {
  var o = { right: c[0], answered: c[1], questions: c[2], passPercent: c[3] };
  var math = P.passOdds(o), sim = simulate(o, 20000);
  assert(Math.abs(math - sim) < 0.02, 'math ' + math + ' vs simulation ' + sim);
});
assert.throws(function () { P.passOdds({ right: 9, answered: 5, questions: 10, passPercent: 70 }); });
console.log('All checks passed');
