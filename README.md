# <img src="img/odds.svg" width="40" alt=""> Pass Odds

You're averaging 75% in practice and the exam needs 70%. Are you ready?

This turns a practice score into a chance of passing. It works for any exam with a set number of questions and a percent to pass.

<img src="img/screen.png" width="760" alt="The Pass Odds page showing 150 right out of 200 practice questions, a 150-question exam that needs 70 percent, and an 86% chance of passing">

## <img src="img/table.svg" width="26" alt=""> Your Practice Average and Your Chance of Passing

| Practice Average | 60 Questions, 70% to Pass | 100 Questions, 70% to Pass | 150 Questions, 70% to Pass | 120 Questions, 75% to Pass | Chance on the 150-Question Exam |
|---:|---:|---:|---:|---:|---|
| 60% | 10% | 5% | 3% | under 1% | <img src="img/bars/avg-60.svg" width="120" alt=""> |
| 65% | 27% | 21% | 18% | 3% | <img src="img/bars/avg-65.svg" width="120" alt=""> |
| 70% | 55% | 53% | 52% | 18% | <img src="img/bars/avg-70.svg" width="120" alt=""> |
| 72% | 66% | 67% | 68% | 30% | <img src="img/bars/avg-72.svg" width="120" alt=""> |
| 75% | 81% | 84% | 86% | 53% | <img src="img/bars/avg-75.svg" width="120" alt=""> |
| 78% | 91% | 94% | 96% | 75% | <img src="img/bars/avg-78.svg" width="120" alt=""> |
| 80% | 96% | 98% | 99% | 86% | <img src="img/bars/avg-80.svg" width="120" alt=""> |
| 85% | over 99% | over 99% | over 99% | 99% | <img src="img/bars/avg-85.svg" width="120" alt=""> |
| 90% | over 99% | over 99% | over 99% | over 99% | <img src="img/bars/avg-90.svg" width="120" alt=""> |

Each row assumes 200 practice questions you hadn't seen before.

**The pattern:** sitting right on the passing mark is about even odds. The chance climbs fast over the next few points and then levels off. To reach a 90% chance, you need a practice average of about 78%, 77%, 76% and 81% on those four exams.

## <img src="img/target.svg" width="26" alt=""> Why a Short Quiz Can Fool You

Here's the same 80% average on more and more questions, for the 150-question exam:

| Practice Questions Answered | Chance of Passing | |
|---:|---:|---|
| 20 | 80% | <img src="img/bars/set-20.svg" width="120" alt=""> |
| 50 | 91% | <img src="img/bars/set-50.svg" width="120" alt=""> |
| 100 | 96% | <img src="img/bars/set-100.svg" width="120" alt=""> |
| 200 | 99% | <img src="img/bars/set-200.svg" width="120" alt=""> |
| 500 | over 99% | <img src="img/bars/set-500.svg" width="120" alt=""> |

An 80% on 20 questions might be skill or might be a lucky set. After 200 questions there's much less room for luck.

## <img src="img/play.svg" width="26" alt=""> Try It

1. Press the green **Code** button and choose **Download ZIP**.
2. Unzip it and open `index.html`.

There's nothing to install, and it works with no internet connection.

You need two facts about your exam: how many questions are scored, and the percent to pass. Both are usually in the state's candidate handbook. For real estate, we keep a list of [exams by state](https://passhabit.com/real-estate-exams-by-state/).

## <img src="img/math.svg" width="26" alt=""> How It Works It Out

1. It finds how many you need right. For 70% of 150, that's 105.
2. Your practice record gives a range of skill levels you could really have. More questions make the range narrower.
3. For every skill level in that range, it adds up the chance of getting 105 or more right.

Statisticians call this a beta-binomial model with a uniform prior. [test.js](test.js) checks the answers against 20,000 pretend exams for three different cases.

## <img src="img/files.svg" width="26" alt=""> Use It in Your Own Code

```js
const { passOdds, averageFor } = require('./passodds.js');

const exam = { questions: 150, passPercent: 70 };

passOdds({ right: 150, answered: 200, ...exam });  // about 0.86
averageFor(0.9, { answered: 200, ...exam });       // 76
```

In a web page, load `passodds.js` with a script tag and call `PassOdds.passOdds(...)`.

## <img src="img/limit.svg" width="26" alt=""> What It Can't Tell You

- **If your practice is harder or easier than the exam,** the answer will be off by that much. Only you can judge that.
- **Repeats don't count.** Use your score on questions you were seeing for the first time.
- **Adaptive exams don't work this way.** The [NCLEX](https://passhabit.com/exams/nclex-rn/) and the National Registry EMT exam choose questions as you go and have no percent to pass.
- **A scaled score isn't a percent.** If your state says "scaled score of 70", the number of right answers behind it may be different.
- **Two-part exams need two passes.** Work out each part by itself.

## <img src="img/table.svg" width="26" alt=""> Files

| File | What It Does |
|---|---|
| [passodds.js](passodds.js) | The math, with nothing else to load |
| [index.html](index.html), [page.js](page.js), [style.css](style.css) | The page you open |
| [test.js](test.js) | The checks: `node test.js` |

## <img src="img/flag.svg" width="26" alt=""> License and Mistakes

The code is under the [MIT License](LICENSE), so you can use it in your own project. If a number looks wrong, open an issue with the four numbers you typed in.

Made by [Pass Habit](https://passhabit.com/), practice for licensing exams. Every exam there has free questions, which is one way to get a practice average to type in.
