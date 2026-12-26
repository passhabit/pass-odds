/* Pass Odds, by Pass Habit. MIT License. No dependencies.
 *
 * Works out how likely a practice score is to become a pass on the real exam.
 * It treats every exam question as a fresh draw, and it allows for the fact
 * that a short practice history says less than a long one.
 */
(function (root) {
  'use strict';

  // log of the gamma function (Lanczos), so big exams don't overflow
  var G = [76.18009172947146, -86.50532032941677, 24.01409824083091,
    -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  function logGamma(x) {
    var y = x, t = x + 5.5, s = 1.000000000190015;
    t -= (x + 0.5) * Math.log(t);
    for (var i = 0; i < 6; i++) s += G[i] / ++y;
    return -t + Math.log(2.5066282746310005 * s / x);
  }
  function logBeta(a, b) { return logGamma(a) + logGamma(b) - logGamma(a + b); }
  function logChoose(n, k) {
    return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  }

  function whole(name, v, min) {
    if (typeof v !== 'number' || !isFinite(v) || Math.floor(v) !== v || v < min) {
      throw new RangeError(name + ' must be a whole number, ' + min + ' or more');
    }
  }

  /** Right answers needed to pass, for example 105 of 150 at 70 percent. */
  function needed(questions, passPercent) {
    whole('questions', questions, 1);
    if (!(passPercent > 0 && passPercent <= 100)) {
      throw new RangeError('passPercent must be above 0 and no more than 100');
    }
    return Math.ceil(questions * passPercent / 100 - 1e-9);
  }

  /**
   * Chance of passing, from 0 to 1.
   * right, answered: your practice record on questions you had not seen before
   * questions, passPercent: the real exam
   */
  function passOdds(o) {
    whole('answered', o.answered, 1);
    whole('right', o.right, 0);
    if (o.right > o.answered) throw new RangeError('right cannot be more than answered');
    var n = o.questions, need = needed(n, o.passPercent);
    var a = o.right + 1, b = o.answered - o.right + 1, base = logBeta(a, b), sum = 0;
    for (var k = need; k <= n; k++) {
      sum += Math.exp(logChoose(n, k) + logBeta(k + a, n - k + b) - base);
    }
    return Math.min(1, Math.max(0, sum));
  }

  /** Lowest practice average (whole percent) that gives at least this chance. */
  function averageFor(chance, o) {
    for (var p = 1; p <= 100; p++) {
      var right = Math.round(o.answered * p / 100);
      if (passOdds({ right: right, answered: o.answered, questions: o.questions, passPercent: o.passPercent }) >= chance) return p;
    }
    return null;
  }

  var api = { passOdds: passOdds, needed: needed, averageFor: averageFor };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PassOdds = api;
})(this);
