(function () {
  'use strict';
  function el(id) { return document.getElementById(id); }
  function num(id) { return el(id).value === '' ? NaN : Number(el(id).value); }
  function show() {
    var o = { right: num('right'), answered: num('answered'), questions: num('questions'), passPercent: num('pass') };
    try {
      if (o.questions > 1000 || o.answered > 20000) throw new RangeError('that number is too big for this page');
      var p = window.PassOdds.passOdds(o), need = window.PassOdds.needed(o.questions, o.passPercent);
      var pct = Math.round(p * 100);
      var text = p > 0.99 ? 'More than 99%' : p < 0.01 ? 'Less than 1%' : pct + '%';
      el('big').textContent = text;
      el('bar').style.width = (p * 100).toFixed(1) + '%';
      el('say').textContent = 'chance of getting at least ' + need + ' of ' + o.questions + ' right, with a practice average of ' + Math.round(100 * o.right / o.answered) + '%.';
      var a = window.PassOdds.averageFor(0.9, o);
      el('goal').textContent = a === null ? 'With this few practice questions, no average gives a 90% chance yet. Answer more first.'
        : 'For a 90% chance, aim for an average of ' + a + '% over that many practice questions.';
    } catch (e) {
      el('big').textContent = 'Check the numbers';
      el('bar').style.width = '0';
      el('say').textContent = e.message + '.';
      el('goal').textContent = '';
    }
  }
  el('f').addEventListener('input', show);
  el('f').addEventListener('submit', function (e) { e.preventDefault(); });
  show();
})();
