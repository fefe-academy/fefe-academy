---
title: "Equations with Square Roots"
level: 3
subject: maths
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "To get rid of a root, put it alone on one side and square. But squaring has a price, and it is that wrong solutions can sneak in."
---
An officer comes to a street where two cars have crashed. On the asphalt, there's a skid mark of 32 m. She types something, and says: "You were driving at 80, and not at 50." On dry asphalt, the speed in km/h is about $v = \sqrt{200 \cdot s}$, where $s$ is the length of the mark in meters. To go backward, from the speed to the length, she needs to get at something that's under a root.

## Alone, square, solve, check

1. Put **one root alone** on one side.
2. **Square** both sides.
3. Solve the equation that's left.
4. **Put every solution back** into the original one.

**Example 1.** $\sqrt{3x - 2} = 5$. Square: $3x - 2 = 25$, $x = 9$. Check: $\sqrt{25} = 5$.

**Example 2.** $\sqrt{x + 7} + 5 = x$. First the root alone: $\sqrt{x + 7} = x - 5$. Square: $x + 7 = x^2 - 10x + 25$. So $x^2 - 11x + 18 = 0$, and $x = 9$ or $x = 2$.

Check 9: $\sqrt{16} + 5 = 9$. Right. Check 2: $\sqrt 9 + 5 = 8$, and that isn't 2. So only 9 is a solution.

## Where the wrong one comes from

$3 = -3$ is false. Square both sides, and you get $9 = 9$, which is true. Squaring forgets the sign. So the squared equation is also solved by everything that solves the **other** one, $-\sqrt{x + 7} = x - 5$. And there, 2 is right.

![The curve of the root of x plus 7 and the line x minus 5. They cross only at x equals 9. The mirrored lower half of the curve, drawn dashed, crosses the line at x equals 2.](/figures/rootcross.svg)

You can see it in the picture. The line meets the upper curve once. The lower half of the curve is the stranger that squaring let in.

**Example 3.** $\sqrt{x + 3} = -4$. You can see at once that there's no solution, since a square root's never negative. Don't calculate. If you do, you'll get 13, and then you'll have to throw it out.

## If you square too early

**Example 4.** What happens if you square $\sqrt{x + 7} + 5 = x$ right away? On the left, you get $x + 7 + 10\sqrt{x + 7} + 25$. The root's still there! That's why it has to stand alone first. Also remember that $(x - 5)^2$ isn't $x^2 - 25$.

**Example 5.** A number in front of the root gets squared, too: $2\sqrt{x + 1} = x - 2$. Square: $4(x + 1) = x^2 - 4x + 4$, $x^2 - 8x = 0$: $x = 0$ or $x = 8$. Check 8: $2 \cdot 3 = 6$. Right. Check 0: $2 = -2$. Wrong. So 8.

## Two roots

With two roots, you square twice.

**Example 6.** $\sqrt{2x + 1} - \sqrt{x} = 1$. Put the more complicated one alone: $\sqrt{2x + 1} = 1 + \sqrt x$. Square: $2x + 1 = 1 + 2\sqrt x + x$, so $x = 2\sqrt x$. Square again: $x^2 = 4x$: $x = 0$ or $x = 4$. Check both: $1 - 0 = 1$, and $3 - 2 = 1$. This time, both are right.

**Example 7.** $\sqrt{x + 5} + \sqrt{x - 3} = 4$. $\sqrt{x + 5} = 4 - \sqrt{x - 3}$. Square: $x + 5 = 16 - 8\sqrt{x - 3} + x - 3$, so $8\sqrt{x - 3} = 8$, $x = 4$. Check: $3 + 1 = 4$.

| Equation | Found | Right |
| --- | --- | --- |
| $\sqrt{x + 7} + 5 = x$ | 9, 2 | 9 |
| $2\sqrt{x + 1} = x - 2$ | 8, 0 | 8 |
| $\sqrt{2x + 1} - \sqrt x = 1$ | 4, 0 | both |
| $\sqrt{x + 3} = -4$ | 13 | none |

You can't tell beforehand how many of them will survive. Only the check knows.

## A substitution instead

**Example 8.** $x - 5\sqrt x + 6 = 0$. With $t = \sqrt x$: $t^2 - 5t + 6 = 0$, so $t = 2$ or 3, and $x = 4$ or 9. That's faster than squaring, and both are right, because both values of $t$ are positive.

**Example 9.** And cube roots? $\sqrt[3]{x - 1} = -2$: cube it, $x - 1 = -8$, $x = -7$. Cubing keeps the sign, so there are no strangers here. Only even powers make trouble.

**Example 10.** Back to the officer. How long's the mark at 50 km/h? $\sqrt{200s} = 50$, $s = \frac{2500}{200} = 12.5$ m. And at 100 km/h? 50 m. Twice as fast, four times as long. That's what the root's hiding.

**Example 11.** What if the unknown is under a root and a fraction at the same time? $\sqrt{x} + \frac{6}{\sqrt x} = 5$. Call the root $t$ again and multiply by it: $t^2 - 5t + 6 = 0$, so $t = 2$ or $t = 3$, and $x = 4$ or $x = 9$. Both work: $2 + 3 = 5$ and $3 + 2 = 5$.

Before you start with any of these, look at the domain. In $\sqrt{x + 5} + \sqrt{x - 3} = 4$, $x$ has to be at least 3, or the second root doesn't exist. So if you end up with $x = 1$, you can cross it out without putting it in. And if one side of the equation's a root, then the other side can't be negative. In $\sqrt{x + 7} = x - 5$, that means $x \ge 5$. With this one thought, the false solution 2 is gone right away.

## Your turn

**What do you have to do before you square?** Put a root alone on one side.

**Solve $\sqrt{x - 1} = 3$.** $x - 1 = 9$, $x = 10$.

**Why does $\sqrt{2x + 5} = -1$ have no solution?** Because a square root is never negative.

**Why can squaring bring in wrong solutions?** Because numbers with opposite signs have the same square, so the sign gets lost.

**What's $(3 - \sqrt x)^2$?** $9 - 6\sqrt x + x$. The double product keeps a root in it.

## What to take away

Isolate the root, square, solve, and always check in the original equation. Squaring loses the sign, and that's how false solutions get in.
