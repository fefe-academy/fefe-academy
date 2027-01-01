---
title: "Errors and Bounds in a Calculation"
level: 3
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every measured number is an interval in disguise. Find out how large the mistake can be, and how it grows when you add, multiply and divide."
---
The average distance from the Earth to the Moon is 384,400 km, give or take a kilometer at most. Your desk is 1.2 m wide, give or take a centimeter. Which of the two has been measured better? In centimeters, your desk wins by a mile. Compared with its size, it loses badly.

## Two kinds of error

If $V$ is the true value and $A$ is the approximate one, then

$$
E_a = |V - A| \qquad E_r = \frac{E_a}{|V|}
$$

The **absolute error** has a unit. The **relative error** hasn't got one, and it's usually given in percent. It tells you how good a measurement is.

**Example 1.** The Moon: $\frac{1}{384400} \approx 0.00026\%$. The desk: $\frac{1}{120} \approx 0.8\%$. So the Moon's been measured 3,000 times better.

**Example 2.** Somebody uses $\frac{22}{7}$ for $\pi$. The absolute error's 0.00126, and the relative one's 0.04%. For a flower bed, that's wonderful.

## You usually don't know the true value

If you knew it, you wouldn't have to measure. So instead of the error, you give a **bound**: a number that the error can't pass.

When somebody writes 3.7 after rounding, the real value's somewhere from 3.65 to 3.75. So the error's at most half a unit of the last decimal place, here 0.05.

![A number line from 3.6 to 3.8. The piece from 3.65 to 3.75 is colored, with 3.7 in its middle, and the distance 0.05 marked on both sides.](/figures/roundinterval.svg)

| Written | Error at most | Value lies in |
| --- | --- | --- |
| 240 (to the unit) | 0.5 | $[239.5, 240.5)$ |
| 2.4 | 0.05 | $[2.35, 2.45)$ |
| 2.40 | 0.005 | $[2.395, 2.405)$ |

Look at the last two rows. 2.4 and 2.40 are the same number, but not the same measurement. The zero at the end is a promise.

**Significant figures** are the digits that you can trust, counted from the first one that isn't zero. 0.0320 has three, and 5,006 has four. With numbers like 45,000, you can't tell. Write $4.5 \cdot 10^4$ or $4.500 \cdot 10^4$, and everybody knows.

**Example 3.** Give a bound for the relative error of a mass of 2.4 kg: $\frac{0.05}{2.4} \approx 2.1\%$. For 2.40 kg, it's 0.21%.

## How errors grow

What happens when you calculate with numbers like these? Try the worst cases: once everything as large as it can be, and once everything as small as it can be.

**Example 4.** A room's 4.2 m by 3.5 m. The true area's between $4.15 \cdot 3.45 = 14.32$ and $4.25 \cdot 3.55 = 15.09$. The calculator says 14.7. But nothing after the 4 is certain. "About 15 square meters" is honest. "14.70" isn't.

![A rectangle of 4.2 by 3.5 meters. Thin strips along two sides show how much larger or smaller the area could be.](/figures/areabounds.svg)

There are two rules of thumb that save you the work:

- When you **add or subtract**, the **absolute** errors add up.
- When you **multiply or divide**, the **relative** errors add up.

**Example 5.** In the room: $\frac{0.05}{4.2} + \frac{0.05}{3.5} = 1.2\% + 1.4\% = 2.6\%$, and 2.6% of 14.7 is 0.38. That fits the two worst cases very well.

**Example 6.** The side of a cube is measured with an error of 1%. The volume's side times side times side, so its error's about 3%. Check: $1.01^3 = 1.0303$.

## The dangerous subtraction

**Example 7.** A full truck weighs 12,350 kg and an empty one 12,310 kg, each with an error of up to 5 kg. The load's 40 kg, but the errors add up to 10 kg. That's 25%! Each weighing was excellent, with an error of less than a tenth of a percent, and the result's nearly useless. If you subtract two large numbers that are almost the same, all the good digits disappear, and the bad ones remain. Put the load on a smaller scale by itself.

**Example 8.** Somebody runs 100 m in 12.4 s, where the track's exact to 1 cm and the watch to 0.1 s. Relative errors: 0.01% and 0.8%. The speed's $8.06 \pm 0.07$ m/s. Nobody needs a better track. They need a better watch. Always work on the weakest link.

## Round at the end, and only once

**Example 9.** $\sqrt 2 \cdot 1000$. If you round $\sqrt 2$ to 1.4 first, you get 1,400. With 1.41, it's 1,410, and the true value's 1,414.2. A little mistake at the beginning was multiplied by a thousand. So keep all the digits in the calculator until the end, and then round the result to as many significant figures as the worst number you were given.

## Your turn

**What's the relative error if you measure 52 cm instead of 50 cm?** $\frac{2}{50} = 4\%$.

**What's the largest error of a value written as 7.30?** 0.005, half a unit of the last decimal place.

**How many significant figures does 0.00450 have?** Three: 4, 5 and the last 0. The zeros in front only show where the point is.

**You multiply two values with errors of 2% and 3%. How big can the error of the product be?** About 5%, because the relative errors add up.

**Why's it dangerous to subtract two nearly equal measurements?** The difference is small, but the absolute errors add up. So the relative error can become huge.

## What to take away

A rounded number stands for an interval. Absolute errors add up in sums and differences, relative errors in products and quotients, and you round only at the end.
