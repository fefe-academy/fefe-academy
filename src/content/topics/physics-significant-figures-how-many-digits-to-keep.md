---
title: "Significant Figures: How Many Digits to Keep"
level: 2
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Your calculator shows ten digits, but your ruler only gave you two. Learn which digits mean something, and how to round a result so that it tells the truth."
---
You measure a table with a ruler: 1.2 m long and 0.7 m wide. You want to share its length among seven plates, so you divide 1.2 by 7. The calculator answers 0.171428571. Nine digits! Do you really know the width of a plate's place to the billionth of a meter? Of course not. Your ruler couldn't see a grain of sand.

## What is a significant figure?

The **significant figures** of a measurement are the digits that you really know, plus one last digit that is a careful estimate. They tell the reader how finely you measured.

If you write 4.7 cm, you're saying "it isn't 4.6 or 4.8". If you write 4.70 cm, you're saying much more: "it isn't 4.69 or 4.71". The two lengths look equal, but the second one was measured ten times as finely.

## Which digits count?

| Rule | Example | Significant figures |
| --- | --- | --- |
| Every digit from 1 to 9 counts | 38.4 | 3 |
| Zeros between other digits count | 5.007 | 4 |
| Zeros at the start never count | 0.0026 | 2 |
| Zeros at the end count after a decimal point | 2.50 | 3 |
| Zeros at the end of a whole number are unclear | 4,300 | 2, 3 or 4 |

Zeros at the start only show where the decimal point is. A hair 0.08 mm wide is also 0.000 08 m wide. Changing the unit can't make your measurement better, so both have one significant figure.

The last rule has an easy cure: **scientific notation**. Write $4.3 \times 10^3$ for two figures and $4.300 \times 10^3$ for four. Nobody has to guess.

## How do you round?

Look at the first digit that you're going to drop.

- If it is 4 or less, leave the last digit as it is: 3.14159 to three figures is 3.14.
- If it is 5 or more, add one to the last digit: 2.718 to three figures is 2.72.

Round only once, at the end. If you turn 2.346 into 2.35 and then into 2.4, you've gone too far, because 2.346 is closer to 2.3.

## How many figures does a calculation keep?

A chain is as strong as its weakest link, and a result is as good as its worst measurement.

- **Multiplying and dividing:** keep as many significant figures as the measurement that has the fewest.
- **Adding and subtracting:** keep as many decimal places as the measurement that has the fewest.

**Example.** A car travels 125.0 m in 8.2 s. What is its speed?

1. Divide: $v = \frac{125.0}{8.2} = 15.2439...$ m/s.
2. The distance has four figures and the time has two.
3. Keep two: $v = 15$ m/s.

If you want a better speed, buying a better tape measure is a waste of money. The stopwatch is the weak link.

**Example.** You pour 2.5 L of water into a tank that already holds 12.34 L. The sum is 14.84 L, but the 2.5 is only known to one decimal place. The answer is 14.8 L.

## Are there numbers without any doubt?

Yes. Numbers that come from **counting** or from a **definition** are exact. Six eggs are six eggs, and there are exactly 60 seconds in a minute. They never limit your answer. If one egg has a mass of 58.3 g, six eggs have a mass of 350 g, with three figures, although "6" has only one digit.

During a long calculation, keep one or two extra digits in every step and round at the end. Otherwise the small errors of rounding pile up.

## Why does it matter outside the classroom?

Digits are a promise. When a label says 250 g, the factory promises something near 250. When it says 250.00 g, somebody will expect it to be right to the hundredth, and will complain if it isn't. An engineer who reads 12.00 mm on a drawing orders a far more expensive machine than one who reads 12 mm.

There's a story about a museum guide who told visitors that a dinosaur was 65,000,004 years old. "They told me it was 65 million when I started here," he explained, "and that was four years ago." Every digit he said was wrong to say, except the first two.

## Your turn

**How many significant figures does 0.00450 have?** Three. The zeros at the start don't count, and the last zero does because it comes after a decimal point.

**What is the difference between 7 m and 7.00 m?** The second was measured to the centimeter. The first could be anything from 6.5 m to 7.5 m.

**You multiply 3.2 m by 4.15 m. How many significant figures does the area keep?** Two, because 3.2 has only two. The area is 13 m².

**Why doesn't the 2 in "2πr" limit the answer to one figure?** It isn't a measurement. It comes from the formula and it's exact.

**How do you show that 5,000 m has three significant figures?** Write it in scientific notation: $5.00 \times 10^3$ m.

## What to take away

Significant figures are the digits you know plus one estimate. Zeros at the start don't count, and zeros at the end count after a decimal point. In a product or a quotient, keep as many figures as the poorest measurement. In a sum, keep as many decimal places as the poorest one. Round once, at the end.
