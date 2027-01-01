---
title: "The Mean Value Theorem for Integrals"
level: 5
subject: maths
unit: "G"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The average height of a function, and the proof that a continuous function really takes it somewhere. Learn to calculate it and to use it for temperatures, currents and speeds."
---
Weather apps say that yesterday's average temperature was 14 degrees. Average of what? The temperature changes all the time, and there are infinitely many moments in a day. You can't add up infinitely many numbers and divide by infinity. But you can imagine that the temperature curve is made of sand between two glass walls. Shake it a little, and the sand settles at one level height. That height's the average.

## The average of a function

$$
\bar f = \frac1{b - a}\int_a^bf(x)\,dx
$$

The rectangle with the height $\bar f$ and the width $b - a$ has exactly the same area as the one under the curve.

![A wavy surface of sand between two glass walls, and next to it the same sand leveled out. The two areas are the same.](/figures/sandlevel.svg)

**Example 1.** The average of $f(x) = x^2$ on $[0, 3]$: $\frac13\cdot9 = 3$. Notice that the average of the two ends would be 4.5. That's wrong, because the curve spends most of its time low down.

**Example 2.** A day's temperature: $T(t) = 14 + 6\sin\frac{\pi(t - 8)}{12}$. Over 24 hours, the sine averages out: 14 °C. But from 8 o'clock to 20 o'clock: $14 + \frac6{12}\int_0^{12}\sin\frac{\pi s}{12}\,ds = 14 + \frac6{12}\cdot\frac{24}\pi = 17.8$ °C. So the average during the day is almost four degrees higher.

## The theorem

**If $f$ is continuous on $[a, b]$, there's a $c$ in $[a, b]$ with**

$$
\int_a^bf(x)\,dx = f(c)\,(b - a)
$$

So the function really **takes** its average somewhere. At some moment yesterday, it was exactly 14.0 degrees.

**Why?** By Weierstrass, $f$ has a minimum $m$ and a maximum $M$. So the area lies between $m(b - a)$ and $M(b - a)$, and the average between $m$ and $M$. And by the intermediate value theorem, $f$ takes every value in between. Two old friends, and the proof's done in three lines.

**Example 3.** Where does $f(x) = x^2$ take its average on $[0, 3]$? $c^2 = 3$: $c = \sqrt3 = 1.73$. Not in the middle! For a straight line, it'd be exactly the middle.

**Example 4.** Without continuity, it's wrong: $f = 1$ on $[0, 1)$ and $f = 3$ on $[1, 2]$. The average's 2, and the function never takes this value. An average that nobody has. It happens all the time in statistics, just think of the family with 1.7 children.

## Finding c

**Example 5.** $f(x) = 3x^2 - 6x$ on $[0, 4]$: $\displaystyle\int = \left[x^3 - 3x^2\right]_0^4 = 16$, average 4. $3c^2 - 6c = 4$: $c = \frac{6 \pm \sqrt{84}}6$: $2.53$ or $-0.53$. Only the first one is in the interval.

**Example 6.** $f(x) = \sin x$ on $[0, \pi]$: average $\frac2\pi = 0.637$. $c = \arcsin\frac2\pi = 0.690$ or $\pi - 0.690 = 2.451$. Both count. The theorem says "at least one", and here there are two.

**Example 7.** $f(x) = \frac1x$ on $[1, e]$: average $\frac1{e - 1} = 0.582$, $c = e - 1 = 1.72$.

![A sine arch with a dashed horizontal line at its average height. The line cuts the arch at two marked points.](/figures/twospots.svg)

## It isn't the same as Lagrange, but nearly

The mean value theorem for **derivatives** says: $F(b) - F(a) = F'(c)(b - a)$. Put in $F' = f$, and with Barrow's rule you get the theorem for integrals. They're the same statement, one seen from above and one from below. On a trip: your average speed is the distance divided by the time, and at some moment, your speedometer showed exactly this number. That works with both of them.

**Example 8.** $v(t) = 20 + 6t - 0.6t^2$ m/s for $0 \le t \le 10$. Average: $\frac1{10}\left[20t + 3t^2 - 0.2t^3\right]_0^{10} = \frac{200 + 300 - 200}{10} = 30$ m/s. When was it exactly 30? $0.6t^2 - 6t + 10 = 0$: $t = 2.11$ s and $7.89$ s.

## Averages that aren't what they seem

**Example 9.** The effective value of an alternating voltage isn't the average (which is zero), but the **root of the average of the squares**: $\sqrt{\frac1T\int_0^TV_0^2\sin^2\omega t\,dt} = \frac{V_0}{\sqrt2}$. For a 230 V socket, the peak's at 325 V.

**Example 10.** The average velocity of a falling stone: $v = gt$, $s = \frac12gt^2$. Averaged over **time**: half of the final speed, $\frac{v_f}2$. Averaged over the **distance**: $v = \sqrt{2gs}$: $\frac1h\int_0^h\sqrt{2gs}\,ds = \frac23\sqrt{2gh} = \frac23v_f$. Different! For half of the distance, it's already fast. So always say what you're averaging over.

**Example 11.** The average of a linear function on $[a, b]$ is its value at the midpoint. And for a cubic polynomial? **Simpson's rule** says: $\bar f = \frac{f(a) + 4f(m) + f(b)}6$, and it's exact up to degree three. For $x^2$ on $[0, 3]$: $\frac{0 + 9 + 9}6 = 3$ ✓. For $e^{-x^2}$ on $[0, 1]$: $\frac{1 + 4(0.7788) + 0.3679}6 = 0.7472$, and the true value's 0.7468. Three points, and it's right to three digits.

| Question | Answer |
| --- | --- |
| average height | $\frac1{b - a}\int_a^bf$ |
| is the value taken? | yes, if $f$ is continuous |
| where? | solve $f(c) = \bar f$, and check the interval |
| how many? | at least one |

**Example 12.** The average of $f$ on $[0, 4]$ is 5, and on $[4, 10]$ it's 2. On $[0, 10]$: $\frac{4\cdot5 + 6\cdot2}{10} = 3.2$, and not 3.5. The longer interval has more weight.

## Your turn

**How do you calculate the average height of a function on $[a, b]$?** The integral divided by the width $b - a$.

**What does the theorem need?** That the function's continuous on the closed interval.

**Which two theorems are used in the proof?** Weierstrass's theorem and the intermediate value theorem.

**For which functions is $c$ always the midpoint?** For linear ones.

**What's the average of $\sin x$ over a full period?** Zero. For the effective value you average the square instead.

## What to take away

Integral divided by width is the average height, and a continuous function takes it at least once. Solve f(c) = average, and keep only the c inside the interval.
