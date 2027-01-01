---
title: "Equations with Unknowns in the Denominator"
level: 3
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiply by the common denominator and the fractions are gone. Then check every solution, because some of them were never there to begin with."
---
You ride 30 km to your grandparents. On the way back, you've got the wind behind you, you're 5 km/h faster, and you save exactly half an hour. How fast did you ride on the way there? The times are $\frac{30}{v}$ and $\frac{30}{v + 5}$, so the unknown's hiding in the basement of two fractions. You've got to get it out of there.

## Three steps and a check

1. **Factor** the denominators, and write down the forbidden values.
2. **Multiply** both sides by the LCM. All the denominators disappear.
3. **Solve** what's left, and throw out any forbidden value.

Then put the solutions into the original equation. With fractions, the check isn't a luxury. It's part of the solution.

**Example 1.** $\frac{30}{v} - \frac{30}{v + 5} = \frac 12$. Multiply by $2v(v + 5)$: 

$$
60(v + 5) - 60v = v(v + 5)
$$

$300 = v^2 + 5v$, so $v^2 + 5v - 300 = 0$ and $v = \frac{-5 \pm 35}{2}$: 15 or $-20$. A speed isn't negative, so 15 km/h. Check: 2 hours there, and 1.5 hours back at 20 km/h. Right.

![Two bars for the time of a ride of 30 kilometers. At 15 kilometers per hour it takes 2 hours, and at 20 kilometers per hour one and a half. The difference of half an hour is marked.](/figures/windride.svg)

**Example 2.** $\frac{x + 1}{x - 2} = \frac{5}{2}$. With one fraction on each side, you can multiply crosswise: $2x + 2 = 5x - 10$, $x = 4$.

## A solution that isn't one

**Example 3.** $\frac{x}{x - 3} - 2 = \frac{3}{x - 3}$. Multiply by $x - 3$: $x - 2(x - 3) = 3$, so $-x + 6 = 3$ and $x = 3$. But 3 is forbidden! There, you'd divide by zero. So this equation has **no solution**, even though there wasn't a single mistake in the calculation.

Where did the false one come from? You multiplied by $x - 3$. For $x = 3$, that's multiplying by zero, and then everything becomes true, even $5 = 7$. So whenever you multiply by something with an $x$ in it, you may let a stranger in.

**Example 4.** $\frac{1}{x - 1} + \frac{2}{x + 1} = \frac{4}{x^2 - 1}$. The LCM's $(x - 1)(x + 1)$: $x + 1 + 2(x - 1) = 4$, $3x = 5$, $x = \frac 53$. It isn't $\pm 1$, so it's fine.

**Example 5.** $\frac{x}{x - 2} + \frac{1}{x} = \frac{4}{x^2 - 2x}$. LCM: $x(x - 2)$. $x^2 + x - 2 = 4$, $x^2 + x - 6 = 0$: $x = 2$ or $x = -3$. The 2 is forbidden. So only $-3$. Check: $\frac{-3}{-5} - \frac 13 = \frac{4}{15}$, and $\frac{4}{9 + 6} = \frac{4}{15}$.

| Forbidden values | You found | Solutions |
| --- | --- | --- |
| 3 | 3 | none |
| 1, −1 | 5/3 | 5/3 |
| 0, 2 | 2, −3 | −3 |

## Quadratics with two fractions

**Example 6.** $x + \frac{12}{x} = 7$. Times $x$: $x^2 - 7x + 12 = 0$, so 3 and 4. And $3 + 4 = 7$. Of course! You're looking for two numbers with the product 12 and the sum 7.

**Example 7.** $\left(\frac{x}{x + 1}\right)^2 - 5 \cdot \frac{x}{x + 1} + 6 = 0$. Don't multiply anything out. Call the fraction $t$: $t^2 - 5t + 6 = 0$, $t = 2$ or $t = 3$. Then $\frac{x}{x + 1} = 2$ gives $x = -2$, and $\frac{x}{x + 1} = 3$ gives $x = -\frac 32$.

## Word problems

**Example 8.** Working together. One printer needs 3 hours longer than another for the same job. Together, they need 2 hours. In one hour, they do $\frac 1x$ and $\frac{1}{x + 3}$ of it: $\frac 1x + \frac{1}{x + 3} = \frac 12$. Times $2x(x + 3)$: $4x + 6 = x^2 + 3x$, $x^2 - x - 6 = 0$: $x = 3$ (or $-2$). So 3 hours and 6 hours.

**Example 9.** Sharing. Some friends rent a boat for 240. Two of them get sick, and everybody else has to pay 6 more. How many were there? $\frac{240}{n - 2} - \frac{240}{n} = 6$: $480 = 6n(n - 2)$, $n^2 - 2n - 80 = 0$: $n = 10$. Ten friends with 24 each, then eight with 30 each.

In all of these, one thing's fixed (the distance, the job, the price), and it's divided by two different amounts. As soon as you recognize that pattern, you know how the equation has to look.

**Example 10.** Sometimes you're only asked to solve for a letter. $\frac{1}{R} = \frac{1}{a} + \frac 1b$, and you want $a$. Put the $a$ alone first: $\frac 1a = \frac 1R - \frac 1b = \frac{b - R}{bR}$. Then turn both sides over: $a = \frac{bR}{b - R}$. With $R = 2$ and $b = 6$, that's $\frac{12}{4} = 3$. This formula only makes sense if $b$ is bigger than $R$, and now you can see why.

## Your turn

**What's the first thing to do with $\frac{3}{x - 5} = \frac{2}{x}$?** Write down the forbidden values, 5 and 0. Then multiply crosswise.

**Why must you check the solutions?** Because multiplying by an expression with $x$ can bring in solutions that make a denominator zero.

**Solve $\frac{6}{x} = x - 1$.** $x^2 - x - 6 = 0$: $x = 3$ or $x = -2$. Both are allowed.

**What does it mean if all the solutions are forbidden?** The equation has no solution.

**Someone needs $x$ hours for a job. How much is done in one hour?** $\frac 1x$ of it.

## What to take away

Note the forbidden values, multiply by the LCM, solve, and check. A solution that makes a denominator zero isn't a solution.
