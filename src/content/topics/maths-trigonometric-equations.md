---
title: "Trigonometric Equations"
level: 4
subject: maths
unit: "C"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One equation, infinitely many angles. Reduce everything to a single ratio of a single angle, then collect all the solutions and none that are false."
---
Solve $\sin x = \frac{1}{2}$. If your answer is 30°, you have found one solution out of infinitely many. The sine returns to $\frac{1}{2}$ at 150°, and both repeat with every full turn. A trigonometric equation asks for a whole family of angles, and most mistakes consist of leaving part of the family out.

## How do you write all the solutions?

Let $\alpha$ be the angle your calculator gives, and $k$ any integer.

| Equation | Solutions |
| --- | --- |
| $\sin x = a$ | $x = \alpha + 360°k$ and $x = 180° - \alpha + 360°k$ |
| $\cos x = a$ | $x = \alpha + 360°k$ and $x = -\alpha + 360°k$ |
| $\tan x = a$ | $x = \alpha + 180°k$ |

For the sine, both points have the same height. For the cosine, they are above and below the same position on the x-axis. The tangent repeats every half turn, so one family is enough. In radians, write $2\pi k$ and $\pi k$.

## How do you solve an equation with a single ratio?

Isolate the ratio, and then apply the table. If the angle is $2x$ or $\frac{x}{3}$, find that angle first and divide at the very end.

Solve $2\cos 2x + \sqrt{3} = 0$ between 0° and 360°.

$$
\cos 2x = -\frac{\sqrt{3}}{2} \quad \Rightarrow \quad 2x = 150° + 360°k \ \text{ or } \ 2x = 210° + 360°k
$$

$$
x = 75° + 180°k \ \text{ or } \ x = 105° + 180°k
$$

With $k = 0$ and $k = 1$: 75°, 105°, 255° and 285°. There are four solutions. If you divide by 2 before you add the turns, you lose half of them.

## What if two ratios appear?

Use identities until only one is left. Three situations cover nearly everything.

### A square and a first power

Solve $2\sin^2 x + 3\cos x = 3$. Replace $\sin^2 x$ with $1 - \cos^2 x$:

$$
2 - 2\cos^2 x + 3\cos x - 3 = 0 \quad \Rightarrow \quad 2\cos^2 x - 3\cos x + 1 = 0
$$

It is a quadratic in $\cos x$, with solutions 1 and $\frac{1}{2}$. So $x = 360°k$, $x = 60° + 360°k$ and $x = 300° + 360°k$.

If the quadratic gives a value such as 1.7 or $-3$, discard it. No sine or cosine reaches that far.

### A double angle with a single one

Solve $\sin 2x = \cos x$. Expand and bring everything to one side:

$$
2\sin x\cos x - \cos x = 0 \quad \Rightarrow \quad \cos x(2\sin x - 1) = 0
$$

Either $\cos x = 0$, with $x = 90° + 180°k$, or $\sin x = \frac{1}{2}$, with $x = 30° + 360°k$ and $x = 150° + 360°k$. Never divide by $\cos x$. You would throw away the whole first family.

### A sine and a cosine of the same angle

Solve $\sqrt{3}\sin x + \cos x = 1$. Divide by $\sqrt{(\sqrt{3})^2 + 1^2} = 2$:

$$
\frac{\sqrt{3}}{2}\sin x + \frac{1}{2}\cos x = \frac{1}{2} \quad \Rightarrow \quad \sin(x + 30°) = \frac{1}{2}
$$

So $x + 30° = 30° + 360°k$ or $x + 30° = 150° + 360°k$, and $x = 360°k$ or $x = 120° + 360°k$.

The angle 30° didn't come from nowhere. It is the one whose cosine is $\frac{\sqrt{3}}{2}$ and whose sine is $\frac{1}{2}$, and that is why the formula for the sine of a sum fits. For other coefficients, find the angle with the inverse tangent.

You could also square both sides, but squaring creates false solutions, and each angle would have to be checked in the original.

## How do you deal with a system?

Solve $\begin{cases} x + y = 120° \\ \sin x - \sin y = \frac{\sqrt{3}}{3} \end{cases}$. You know the sum of the angles, so it would help to have it in the second equation. Sums and differences of sines can be turned into products, and the half sum appears there:

$$
\sin A - \sin B = 2\cos\frac{A + B}{2}\sin\frac{A - B}{2}
$$

Here $2\cos 60°\sin\frac{x - y}{2} = \sin\frac{x - y}{2} = 0.5774$. So $\frac{x - y}{2} = 35.3°$, and $x - y = 70.5°$. With the sum of 120°, $x = 95.3°$ and $y = 24.7°$.

## Your turn

**How many solutions does $\cos x = 0.3$ have between 0° and 360°?** Two: 72.5° and $360° - 72.5° = 287.5°$, one above and one below the x-axis on the unit circle.

**Why must you add the full turns before you divide in $\sin 3x = 1$?** The turns belong to the angle $3x$. After dividing by 3 they become steps of 120°, and each step gives another solution.

**What do you do if a quadratic gives $\sin x = -2$?** Discard that value, because a sine always lies between $-1$ and 1. Keep the other solution if it is valid.

**Why shouldn't you divide both sides of $\sin x\cos x = \sin x$ by $\sin x$?** You would lose the solutions with $\sin x = 0$. Factor instead: $\sin x(\cos x - 1) = 0$.

**When is it necessary to check the solutions at the end?** When you have squared both sides or canceled a denominator, since both steps can bring in angles that don't satisfy the original equation.

## What to take away

Isolate one ratio of one angle and write both families of solutions, with their full turns, before you divide. Use identities to replace squares and double angles, and factor instead of dividing. A mix of sine and cosine can be joined into a single sine by dividing by the root of the sum of the squares. Discard ratios beyond 1 and check whatever came from squaring.
