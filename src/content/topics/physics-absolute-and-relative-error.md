---
title: "Absolute and Relative Error"
level: 2
subject: physics
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A mistake of one centimeter is nothing on a road and a disaster in a shoe. See how to put a number on the doubt in a measurement, and how to compare two measurements fairly."
---
Two people brag about their measurements. One measured a street 200 m long and was wrong by 10 cm. The other measured a pencil 15 cm long and was wrong by 1 cm. Who did the better job? The first was off by ten times as much. But nobody would notice 10 cm in a street, while a pencil that is 1 cm off won't fit in its case. To compare them, you need more than the size of the mistake.

## What is the true value?

Nobody ever knows the exact length of anything. What you can do is measure several times and take the **mean**. The small mistakes go up some times and down other times, so in the mean they partly cancel. That mean is the best value you have, and it plays the part of the true value.

**Example.** Five people time the same swing of a pendulum: 1.42 s, 1.38 s, 1.45 s, 1.40 s and 1.35 s.

$$
\bar{t} = \frac{1.42 + 1.38 + 1.45 + 1.40 + 1.35}{5} = 1.40 \text{ s}
$$

## What is the absolute error?

The **absolute error** is the distance between a measurement and the true value, without a sign:

$$
E_a = |x - x_0|
$$

Here $x$ is what you measured and $x_0$ is the value you take as true. It has the same unit as the measurement. For the third timing, $E_a = |1.45 - 1.40| = 0.05$ s.

To describe the whole set, take the mean of the absolute errors: 0.02, 0.02, 0.05, 0.00 and 0.05 s give a mean of 0.028 s, which you round to 0.03 s.

## What is the relative error?

The **relative error** compares the mistake with the size of the thing itself:

$$
E_r = \frac{E_a}{x_0} \times 100\,\%
$$

It has no unit, so it lets you compare a street with a pencil:

- Street: $\frac{0.10}{200} \times 100 = 0.05\,\%$
- Pencil: $\frac{1}{15} \times 100 = 6.7\,\%$

The street was measured more than a hundred times as well. In a simple experiment, less than 5% is a good result. More than 10% means that something deserves a second look.

## How do you write a result with its doubt?

Scientists write the best value, then the doubt, then the unit:

$$
t = (1.40 \pm 0.03) \text{ s}
$$

It means that the time is probably between 1.37 s and 1.43 s. Two simple rules keep it tidy:

1. Round the doubt to **one** significant figure.
2. Round the value to the **same decimal place** as the doubt.

So $(12.3847 \pm 0.0712)$ cm becomes $(12.38 \pm 0.07)$ cm. Digits beyond the doubt are decoration.

And what if you measure only once? Then the doubt is at least the smallest division of the instrument. With a ruler marked in millimeters, you'd write $(8.4 \pm 0.1)$ cm.

## Why do measurements fail?

There are two families of error, and they need different cures.

| | Random errors | Systematic errors |
| --- | --- | --- |
| What they do | push the result up or down by chance | always push it the same way |
| Example | your reaction time with a stopwatch | a scale that shows 20 g when it's empty |
| Cure | repeat and take the mean | check the instrument and correct it |

Repeating a measurement a thousand times with a scale that is off by 20 g gives you a very fine value that is wrong by 20 g. That's why **precise**, with results close together, isn't the same as **accurate**, close to the truth.

**Example.** A kitchen scale reads 15 g with nothing on it. You weigh flour three times and get 515 g, 516 g and 514 g. The values agree beautifully, and their mean is 515 g. The true mass is 500 g. To cure it, press the zero button, or subtract 15 g from every reading. Before you trust an instrument, let it measure something that you already know.

## Your turn

**Which has a unit, the absolute error or the relative error?** The absolute error. The relative error is a quotient of two equal units, so it's a plain number or a percentage.

**You measure 48 mm and the true value is 50 mm. What are the two errors?** The absolute error is 2 mm. The relative error is $\frac{2}{50} = 4\,\%$.

**Why do you take the mean of several measurements?** Random errors go both ways, so they partly cancel and the mean is closer to the truth.

**What does $(25.0 \pm 0.5)$ cm mean?** The length is probably between 24.5 cm and 25.5 cm.

**Your clock runs five minutes fast. What type of error is that?** Systematic. It always pushes the same way, and you can correct it by subtracting five minutes.

## What to take away

The absolute error says how far a measurement is from the best value, in the same unit. The relative error compares it with the size of the thing, as a percentage, so you can judge which measurement is better. Write results as value ± doubt. Repeating cures random errors, but only checking the instrument cures a systematic one.
