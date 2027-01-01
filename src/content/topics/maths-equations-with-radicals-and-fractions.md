---
title: "Equations with Radicals and Fractions"
level: 3
subject: maths
unit: "D"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Square both sides or clear the denominators, and the equation becomes easy. Both moves can invent false solutions, so checking is part of the method."
---
Start with something false: $3 = -3$. Square both sides and you get $9 = 9$, which is true. Squaring can turn a false statement into a true one. That is the reason why equations with roots must be checked at the end, and why the check isn't an optional extra.

## How do you solve an equation with one square root?

Leave the root alone on one side, square both sides, solve and check.

Solve $\sqrt{2x + 3} + x = 6$.

$$
\sqrt{2x + 3} = 6 - x \quad \Rightarrow \quad 2x + 3 = 36 - 12x + x^2 \quad \Rightarrow \quad x^2 - 14x + 33 = 0
$$

The candidates are $x = 3$ and $x = 11$. Now put them in the **original** equation.

- $x = 3$: $\sqrt{9} + 3 = 6$. It works.
- $x = 11$: $\sqrt{25} + 11 = 16$, which isn't 6. It is an **extraneous** solution, created by the squaring.

The only solution is 3. You could have seen the danger coming. A square root is never negative, so $6 - x$ can't be negative either, and that rules out 11.

### Why must the root be alone?

If you square $\sqrt{2x + 3} + x$ as it stands, you get $2x + 3 + 2x\sqrt{2x + 3} + x^2$. The root is still there, and everything else is worse.

## What if there are two roots?

Separate them, square, isolate the root that survives and square again.

Solve $\sqrt{x + 7} - \sqrt{x} = 1$.

$$
\sqrt{x + 7} = 1 + \sqrt{x} \quad \Rightarrow \quad x + 7 = 1 + 2\sqrt{x} + x \quad \Rightarrow \quad 2\sqrt{x} = 6 \quad \Rightarrow \quad x = 9
$$

Check: $\sqrt{16} - \sqrt{9} = 4 - 3 = 1$. It works.

When you square $1 + \sqrt{x}$, remember the middle term $2\sqrt{x}$. Writing $1 + x$ is the mistake that spoils more of these equations than any other.

## How do you solve an equation with the unknown in a denominator?

These are **rational equations**. Factor the denominators, multiply every term by their least common multiple, solve, and reject any value that makes a denominator zero.

Solve $\dfrac{2}{x - 1} + \dfrac{3}{x + 1} = \dfrac{x + 7}{x^2 - 1}$.

The common denominator is $(x - 1)(x + 1)$. Multiply by it:

$$
2(x + 1) + 3(x - 1) = x + 7 \quad \Rightarrow \quad 5x - 1 = x + 7 \quad \Rightarrow \quad x = 2
$$

The value 2 doesn't make any denominator zero, so it is valid. Check: $\frac{2}{1} + \frac{3}{3} = 3$ and $\frac{9}{3} = 3$.

### Can all the solutions be false?

Yes. In $\dfrac{x}{x - 4} = \dfrac{4}{x - 4} + 2$, multiplying by $x - 4$ gives $x = 4 + 2x - 8$, so $x = 4$. But 4 makes the denominators zero. The equation has no solution, and that is a complete answer.

## Where do such equations come from?

**Speed problems.** Time is distance divided by speed, which puts the unknown in a denominator.

A boat travels 24 km up a river and 24 km back in 5 hours. The current flows at 2 km/h. How fast does the boat move in still water?

Going up its speed is $v - 2$, and coming back it is $v + 2$:

$$
\frac{24}{v - 2} + \frac{24}{v + 2} = 5 \quad \Rightarrow \quad 48v = 5(v^2 - 4) \quad \Rightarrow \quad 5v^2 - 48v - 20 = 0
$$

$$
v = \frac{48 \pm \sqrt{2{,}304 + 400}}{10} = \frac{48 \pm 52}{10}
$$

So $v = 10$ km/h. The other value, $-0.4$, makes no sense for a boat. Check: $\frac{24}{8} + \frac{24}{12} = 3 + 2 = 5$ hours.

**Working together.** If one pump empties a pool in $x$ hours, it does $\frac{1}{x}$ of the job each hour. The fractions of two pumps are added, never their times. With pumps of 3 and 6 hours, $\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$ of the pool is emptied each hour, and together they need 2 hours.

**Distances.** The Pythagorean theorem puts the unknown under a root. If you are at a point $x$ of a straight road and a house stands 60 m from the road, the distance to the house is $\sqrt{x^2 + 3{,}600}$. Any condition on that distance becomes an equation with a radical.

## Your turn

**Why can squaring both sides create false solutions?** Two opposite numbers have the same square. After squaring, you can no longer tell whether the two sides were equal or opposite, so solutions of the opposite equation slip in.

**What is the first step in $\sqrt{x + 2} + 4 = x$?** Leave the root alone: $\sqrt{x + 2} = x - 4$. Only then should you square both sides.

**Which values must be rejected in an equation with $\frac{3}{x^2 - 5x}$?** The ones that make the denominator zero. Since $x^2 - 5x = x(x - 5)$, they are 0 and 5.

**Does $\sqrt{x + 1} = -3$ have a solution?** It has none, because a square root is never negative. Squaring would give $x = 8$, and the check shows that it is false.

**How do you square $2 + \sqrt{x}$ correctly?** Use the square of a sum: $4 + 4\sqrt{x} + x$. The middle term, twice the product, can't be left out.

## What to take away

Isolate a root before you square, and repeat if another root survives. With fractions, multiply every term by the least common multiple of the denominators. Both moves can add false solutions, so put every candidate back in the original equation. Reject those that fail and those that make a denominator zero, even if nothing is left.
