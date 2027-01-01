---
title: "Absolute and Relative Error in Numbers"
level: 2
subject: maths
unit: "A"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ten meters too far is a disaster in archery and nothing at all on a trip to the Moon. Learn to measure how wrong a number is."
---
A car that's been parked 50 cm off is a small scandal. A space probe that lands 50 cm off is a miracle. It's the same mistake, with the same number and the same unit, and still one of them gets a ticket and the other one gets a medal. So "how far off" can't be the whole story. You also have to ask: off **compared with what**?

## Two kinds of error

Nearly every number in real life is rounded, measured or estimated. Call the true value $V$ and the one you use $A$.

- The **absolute error** is how far off you are: $E = |V - A|$. It has a **unit**.
- The **relative error** compares that with the true value: $e = \dfrac{|V - A|}{|V|}$. It has no unit, and it's usually given in percent.

**Example 1.** A table is 160 cm long, and you measure 158 cm. A street is 500 m long, and you measure 498 m.

| | Table | Street |
| --- | --- | --- |
| Absolute error | 2 cm | 2 m |
| Relative error | $\frac{2}{160} = 1.25\%$ | $\frac{2}{500} = 0.4\%$ |

The street's error is a hundred times as big, and yet the street was measured better.

![Two archery targets. On the small one, an arrow is 2 units from the center and far outside the rings. On the huge one, an arrow is also 2 units from the center and well inside the rings.](/figures/errtargets.svg)

## Rounding and its greatest error

Round to a place, and you can never be off by more than **half a unit of that place**.

**Example 2.** A stadium had 48,000 spectators, rounded to the nearest thousand. Then the real number was somewhere in $[47{,}500, \; 48{,}500)$, and the error is at most 500. Relative to the whole, that's about $\frac{500}{48000} \approx 1\%$.

**Example 3.** Take $\pi \approx 3.14$. The absolute error is $3.14159\dots - 3.14 \approx 0.0016$, and the relative error is $\frac{0.0016}{3.1416} \approx 0.05\%$. That's why 3.14 is good enough for nearly everything that you'll ever build. With $\frac{22}{7}$ it's even a bit better.

## What does a number promise?

Somebody writes 2.5 m. Somebody else writes 2.50 m. Is that the same? As numbers, yes. As measurements, no. The first promises tenths of a meter, so it's somewhere between 2.45 and 2.55. The second promises centimeters, and lies between 2.495 and 2.505.

Digits that carry real information are called **significant figures**. Zeros at the front don't count, because they only push the point around: 0.0042 has two of them, and so has 4,200 if it was rounded to hundreds.

| Number | Significant figures | Greatest absolute error | Greatest relative error |
| --- | --- | --- | --- |
| 8 m | 1 | 0.5 m | about 6% |
| 8.3 m | 2 | 0.05 m | about 0.6% |
| 8.31 m | 3 | 0.005 m | about 0.06% |

Look at the last column. Each significant figure that you add makes the relative error about ten times smaller. So the number of significant figures is really a measure of the **relative** error.

## Errors grow up

When you calculate with rounded numbers, the errors go along with you.

**Example 4.** A rectangle is $4.2$ m by $3.1$ m, both rounded to tenths. What's its area? You'd say $13.02$ m². But the sides could be as small as 4.15 and 3.05, or nearly as large as 4.25 and 3.15:

$$
4.15 \cdot 3.05 = 12.66 \qquad 4.25 \cdot 3.15 = 13.39
$$

The true area's somewhere in between, so those two decimals in 13.02 are pure fantasy. Write 13 m².

A good rule for multiplying and dividing: the result gets as many significant figures as the **poorest** of the numbers that went in.

**Example 5.** Rounding too early does harm as well. Work out $\frac{2}{3} \cdot 600$. If you round first, $0.67 \cdot 600 = 402$. Without rounding, it's exactly 400. So carry the full numbers along, and round only once, at the very end.

**Example 6.** Subtracting is dangerous. Two boxes weigh 50.3 kg and 50.1 kg, each with an error of at most 0.05 kg. The difference is 0.2 kg, and its error can be as big as 0.1 kg. That's fifty percent! The absolute errors stay small, but what they're compared with has almost disappeared. So never weigh a letter by standing on the bathroom scale with it and then without it.

## How good is good enough?

That depends on what it's for. If you're buying paint, 10% is fine. A carpenter works to a millimeter in a meter, which is 0.1%. The atomic clocks behind satellite navigation mustn't be off by more than about one part in ten trillion over a day. So the next time a news report says "about 8 million", ask yourself how many of those digits somebody actually counted.

## Your turn

**You estimate 45 beans, and there are 50. What are the two errors?** The absolute error is 5 beans, and the relative error is 5/50 = 10%.

**Which one has a unit, the absolute or the relative error?** The absolute one. In the relative error, the units cancel, so it's just a number or a percentage.

**What's the greatest error when you round to the nearest ten?** Five, which is half a unit of the place you've rounded to.

**How many significant figures does 0.0306 have?** Three: 3, 0 and 6. The zeros in front don't count, but the one in the middle does.

**Why should you round only at the end?** Because every early rounding adds an error, and the following steps carry it along and can make it bigger.

## What to take away

The absolute error is the distance from the true value, the relative error is that distance divided by the true value. Rounding is off by at most half a unit of the last place. More significant figures mean a smaller relative error.
