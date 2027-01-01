---
title: "Rational and Absolute-Value Inequalities"
level: 4
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Signs on a number line solve every inequality with fractions, and distances solve those with bars. Work through the traps one by one."
---
Solve $\dfrac{1}{x} < 2$. If you multiply by $x$ you get $1 < 2x$ and $x > \frac{1}{2}$. Now try $x = -3$. $-\frac{1}{3}$ is certainly less than 2, but $-3$ isn't greater than $\frac{1}{2}$. Half of the solutions vanished in a single harmless-looking step. This lesson is about not losing them.

## What went wrong?

Multiplying an inequality by $x$ is safe only if you know its sign. If $x$ is negative, the inequality must turn around, and you can't know which case you are in. So don't multiply. Bring everything to one side as a **single fraction**, and study its sign.

$$
\frac{1}{x} - 2 < 0 \quad \Rightarrow \quad \frac{1 - 2x}{x} < 0
$$

The top is zero at $\frac{1}{2}$ and the bottom at 0.

| | $(-\infty, 0)$ | $\left(0, \frac{1}{2}\right)$ | $\left(\frac{1}{2}, \infty\right)$ |
| --- | --- | --- | --- |
| $1 - 2x$ | $+$ | $+$ | $-$ |
| $x$ | $-$ | $+$ | $+$ |
| quotient | $-$ | $+$ | $-$ |

The solution is $(-\infty, 0) \cup \left(\frac{1}{2}, \infty\right)$.

## How do you organize a longer one?

Solve $\dfrac{x^2 - x - 6}{x^2 - 4x + 4} \geq 0$.

1. Factor: $\dfrac{(x - 3)(x + 2)}{(x - 2)^2} \geq 0$.
2. List the critical points: $-2$, 2, 3.
3. Notice that $(x - 2)^2$ is positive everywhere except at 2. It never changes the sign.
4. The sign depends only on $(x - 3)(x + 2)$, which is positive outside its roots.
5. Decide on the ends. The zeros of the top are included, because of the $\geq$. The zero of the bottom never is, but here 2 lies in the negative zone anyway.

The solution is $(-\infty, -2] \cup [3, \infty)$.

### When does the sign change at a critical point?

It changes if the factor has an **odd** exponent, and it stays if the exponent is **even**. This saves time. Find the sign at the far right, where $x$ is huge, and walk to the left, changing or keeping it at each point.

Try it with $\dfrac{(x + 1)^2(x - 4)}{x^3} \leq 0$. At the far right it is positive. At 4, an odd exponent, it becomes negative. At 0, with exponent 3, it becomes positive. At $-1$, with exponent 2, it stays positive. The negative zone is $(0, 4)$. Add the zeros of the top, 4 and also $-1$, where the fraction is exactly zero: the solution is $\{-1\} \cup (0, 4]$. That isolated point is easy to overlook.

## How do you solve an inequality with an absolute value?

The absolute value is a distance. For a positive number $k$:

$$
|A| < k \iff -k < A < k \qquad\qquad |A| > k \iff A < -k \ \text{ or } \ A > k
$$

- $|3x - 2| \leq 7$ becomes $-7 \leq 3x - 2 \leq 7$, so $-5 \leq 3x \leq 9$ and $x \in \left[-\frac{5}{3}, 3\right]$.
- $|3x - 2| > 7$ gives everything else: $\left(-\infty, -\frac{5}{3}\right) \cup (3, \infty)$.

Watch out for silly-looking cases. $|x - 5| < -1$ has no solution, since a distance can't be negative. $|x - 5| > -1$ is true for every $x$.

### What if the content is quadratic?

Solve $|x^2 - 5| < 4$. It is a double inequality: $-4 < x^2 - 5 < 4$, so $1 < x^2 < 9$. The square is between 1 and 9 when $x$ is between 1 and 3 or between $-3$ and $-1$. The solution is $(-3, -1) \cup (1, 3)$.

### What if there are two absolute values?

If each side is a single one, you can square, because both sides are positive or zero. $|x + 1| < |2x - 4|$ becomes $x^2 + 2x + 1 < 4x^2 - 16x + 16$, so $3x^2 - 18x + 15 > 0$, or $(x - 1)(x - 5) > 0$. The solution is $(-\infty, 1) \cup (5, \infty)$.

If they are added, split the line at the points where each content changes its sign, and solve in each piece.

## Can both ideas meet in one problem?

Solve $\left|\dfrac{x + 2}{x - 1}\right| \leq 3$. The denominator forces $x \neq 1$. Multiplying by $|x - 1|$ is legal, because it is positive: $|x + 2| \leq 3|x - 1|$. Square: $x^2 + 4x + 4 \leq 9x^2 - 18x + 9$, so $8x^2 - 22x + 5 \geq 0$. The roots are $\frac{22 \pm 18}{16}$, which are $\frac{5}{2}$ and $\frac{1}{4}$. The solution is $\left(-\infty, \frac{1}{4}\right] \cup \left[\frac{5}{2}, \infty\right)$. Here you can multiply because you know the sign. That was the whole point from the beginning.

## Your turn

**Why can't you multiply both sides of $\frac{3}{x - 5} > 1$ by $x - 5$?** You don't know whether $x - 5$ is positive or negative. If it is negative, the inequality has to turn around.

**Does the sign change at $x = 2$ in $(x - 2)^4(x + 1)$?** It doesn't, because the exponent is even and the factor $(x - 2)^4$ is never negative.

**What does $|x - 4| < 0.5$ mean?** It means that $x$ is less than 0.5 away from 4, so it lies between 3.5 and 4.5.

**What is the solution of $|x + 3| > -2$?** All the real numbers. An absolute value is always zero or more, so it is larger than any negative number.

**In $\frac{x - 1}{x + 6} \geq 0$, which of the two critical points is included?** Only 1, where the fraction is zero. At $-6$ the denominator is zero and the fraction doesn't exist.

## What to take away

Never multiply an inequality by something whose sign you don't know. Bring everything to one side as a single factored fraction, mark the zeros of the top and the bottom, and follow the sign, which changes only at factors with an odd exponent. Read an absolute value as a distance: smaller than $k$ gives one interval, and larger than $k$ gives two pieces.
