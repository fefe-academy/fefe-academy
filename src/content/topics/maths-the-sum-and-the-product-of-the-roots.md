---
title: "The Sum and the Product of the Roots"
level: 2
subject: maths
unit: "F"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The coefficients of a quadratic already know the sum and the product of its solutions. Use it to solve in your head, to check, and to build equations to order."
---
Somebody tells you: "I'm thinking of two numbers. Together they make 9, and multiplied they make 20." You need about four seconds. Four and five! And without noticing it, you've just solved $x^2 - 9x + 20 = 0$. There's a hidden bridge between that riddle and the equation, and once you know it, you can walk over it in both directions.

## Where the bridge comes from

Suppose the solutions are $r$ and $s$. Then the equation must be

$$
(x - r)(x - s) = 0
$$

because that's zero for $r$ and for $s$, and for nothing else. Multiply it out:

$$
x^2 - (r + s)x + r \cdot s = 0
$$

So in $x^2 + bx + c = 0$, when the $x^2$ has no number in front:

> The **sum** of the solutions is $-b$. The **product** of the solutions is $c$.

For $ax^2 + bx + c = 0$, divide by $a$ first: the sum's $-\frac{b}{a}$, and the product's $\frac{c}{a}$. That was noticed by the French lawyer François Viète more than 400 years ago. He did mathematics in his free time.

![A bridge between two banks. On the left bank are the solutions 4 and 5. On the right bank is the equation x squared minus 9x plus 20 equals 0. The bridge has two lanes, labeled sum 9 and product 20.](/figures/vietebridge.svg)

## Solve it in your head

**Example 1.** $x^2 - 7x + 10 = 0$. Sum 7, product 10: it's 2 and 5.

**Example 2.** $x^2 + 8x + 15 = 0$. Sum $-8$, product 15. Both of them must be negative: $-3$ and $-5$.

**Example 3.** $x^2 - 3x - 28 = 0$. Product $-28$, so they have different signs. Sum 3, so the bigger one's positive: 7 and $-4$.

Always start with the **product**. There are only a few ways to write 28 as a product of whole numbers: 1 · 28, 2 · 14 and 4 · 7. But there are endless ways to get a sum of 3. And look at the signs before anything else:

| Product | Sum | The two solutions |
| --- | --- | --- |
| positive | positive | both positive |
| positive | negative | both negative |
| negative | positive | different signs, the positive one is bigger |
| negative | negative | different signs, the negative one is bigger in size |

If you don't see it after ten seconds, stop looking and use the formula. Perhaps the solutions aren't whole numbers at all, and then you could search until tomorrow.

## Check in two seconds

**Example 4.** Somebody solves $3x^2 - 10x - 8 = 0$ and gets 4 and $-\frac{2}{3}$. Is it right? The sum should be $\frac{10}{3}$: $4 - \frac{2}{3} = \frac{10}{3}$. The product should be $-\frac{8}{3}$: $4 \cdot \left(-\frac{2}{3}\right) = -\frac{8}{3}$. Both fit, so it's right. You didn't have to put a single number into the equation.

## One solution gives you the other

**Example 5.** One solution of $2x^2 - 11x + k = 0$ is 5. Find the other one, and $k$. The sum's $\frac{11}{2} = 5.5$, so the other one is 0.5. The product's 2.5, and it has to be $\frac{k}{2}$, so $k = 5$.

And a little trick for every day: if $a + b + c = 0$, then 1 is a solution, because putting in $x = 1$ gives exactly $a + b + c$. The other one is then $\frac{c}{a}$.

**Example 6.** $7x^2 - 9x + 2 = 0$. Since $7 - 9 + 2 = 0$, one solution is 1, and the other one is $\frac{2}{7}$.

## Equations made to order

Walk over the bridge in the other direction, and you can build an equation with any solutions you want. That's how teachers make up their problems.

**Example 7.** Solutions 6 and $-2$: the sum is 4, the product $-12$. So $x^2 - 4x - 12 = 0$.

**Example 8.** Solutions $\frac{1}{2}$ and $\frac{3}{4}$: sum $\frac{5}{4}$, product $\frac{3}{8}$. So $x^2 - \frac{5}{4}x + \frac{3}{8} = 0$, or times 8: $8x^2 - 10x + 3 = 0$.

## Without solving at all

**Example 9.** The solutions of $x^2 - 6x + 4 = 0$ are $r$ and $s$. What's $r^2 + s^2$? You could find them, $3 \pm \sqrt{5}$, and square them. Or you could remember that $(r + s)^2 = r^2 + 2rs + s^2$. So $r^2 + s^2 = 36 - 8 = 28$. And $\frac{1}{r} + \frac{1}{s} = \frac{r + s}{rs} = \frac{6}{4} = 1.5$. Two questions answered about two numbers that you've never seen.

It works even when the solutions are ugly, and that's when it's most useful.

## Your turn

**What are the sum and the product of the solutions of x² − 12x + 32 = 0?** 12 and 32. The solutions are 4 and 8.

**Solve x² + x − 6 = 0 in your head.** 2 and −3: their product is −6 and their sum is −1.

**Write an equation with the solutions 3 and 10.** x² − 13x + 30 = 0.

**One solution of x² − 8x + 7 = 0 is 1. What's the other?** 7, since the product has to be 7 and the sum 8.

**Product positive, sum negative. What do you know about the solutions?** Both are negative, provided that there are real solutions at all.

## What to take away

In x² + bx + c = 0 the solutions add up to −b and multiply to c. Start with the product and the signs. Use it to solve in your head, to check a result, to find the second solution, and to build an equation from its solutions.
