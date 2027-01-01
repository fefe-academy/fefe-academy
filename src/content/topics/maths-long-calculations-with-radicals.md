---
title: "Long Calculations with Radicals"
level: 3
subject: maths
unit: "A"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Long expressions with roots look frightening, but they fall apart in small steps. Learn an order that works, and how to check yourself in ten seconds."
---
Your teacher writes an expression on the board that goes from one side to the other, with roots, squares and a fraction, and somebody in the back row groans. Ten lines later, there's a 2 under it. Just a 2. That happens surprisingly often, and it isn't magic. Someone built it that way, and you're going to take it apart again.

## A fixed order

1. **Simplify every root** on its own. Look for squares inside.
2. **Look for special products**: squares of sums, and above all $(a - b)(a + b)$.
3. **Multiply out**, and collect the matching roots.
4. **Rationalize** at the end, if there's still a root downstairs.
5. **Check** with a calculator: put in the first line, then the last one. They must show the same number.

The last step takes ten seconds, and it finds nearly every mistake. If they're different, try the lines in the middle until you find the spot where it breaks.

**Example 1.** $\sqrt{75} + 2\sqrt{12} - \sqrt{48} = 5\sqrt 3 + 4\sqrt 3 - 4\sqrt 3 = 5\sqrt 3$.

## Products of parentheses

Multiply everything by everything, just as with letters. But here, something more happens, because $\sqrt 2 \cdot \sqrt 2$ turns back into a whole number.

![A rectangle with sides 3 plus the root of 2 and 1 plus the root of 2, cut into four parts with the areas 3, 3 times the root of 2, the root of 2, and 2.](/figures/rootarea.svg)

**Example 2.** $(3 + \sqrt 2)(1 + \sqrt 2) = 3 + 3\sqrt 2 + \sqrt 2 + 2 = 5 + 4\sqrt 2$.

**Example 3.** $(2\sqrt 3 - \sqrt 5)^2 = 12 - 4\sqrt{15} + 5 = 17 - 4\sqrt{15}$. The double product's $2 \cdot 2\sqrt 3 \cdot \sqrt 5 = 4\sqrt{15}$. If you forget it, you'll get 17, and the calculator will tell you: it's really 1.51.

**Example 4.** $(\sqrt 7 + 2)(\sqrt 7 - 2) - (\sqrt 7 - 1)^2 = 3 - (8 - 2\sqrt 7) = 2\sqrt 7 - 5$. Keep the parentheses after the minus until you've written the next line. That sign's where most people fall.

## Fractions with roots

**Example 5.** Two different denominators: 

$$
\frac{2}{\sqrt 3 - 1} - \frac{3}{\sqrt 3} = \frac{2(\sqrt 3 + 1)}{2} - \sqrt 3 = 1
$$

Rationalizing each fraction by itself is nearly always faster than one giant common denominator.

**Example 6.** $\frac{\sqrt{45} - \sqrt{20}}{\sqrt{125}} = \frac{3\sqrt 5 - 2\sqrt 5}{5\sqrt 5} = \frac{\sqrt 5}{5\sqrt 5} = \frac 15$. The root went away by itself. If you'd rationalized at once, you would've done twice the work.

## Mixed indices: go over to exponents

**Example 7.** $\frac{\sqrt{8} \cdot \sqrt[3]{4}}{\sqrt[6]{2}} = 2^{3/2 + 2/3 - 1/6} = 2^{2} = 4$. As soon as you see different indices, write everything as powers of the same base.

**Example 8.** $\sqrt[3]{2\sqrt 2} \cdot \sqrt{2} = \left(2^{3/2}\right)^{1/3} \cdot 2^{1/2} = 2^{1/2} \cdot 2^{1/2} = 2$.

## Roots as real lengths

**Example 9.** A square has a diagonal of 12 cm. How long's the way around it? The side's $\frac{12}{\sqrt 2} = 6\sqrt 2$, and the perimeter's $24\sqrt 2 \approx 33.9$ cm. If you'd rounded the side to 8.5, you'd have gotten 34.0. That doesn't matter on paper, but it does if you need a thousand frames.

**Example 10.** A rectangle has sides of $\sqrt{12} + \sqrt 3$ and $\sqrt{27}$. Its area's $(2\sqrt 3 + \sqrt 3) \cdot 3\sqrt 3 = 3\sqrt 3 \cdot 3\sqrt 3 = 27$. And so it's really a square, which nobody could see at the beginning.

## Four mistakes that come back every year

| Wrong | Right |
| --- | --- |
| $\sqrt{4 + 9} = 2 + 3$ | $\sqrt{13}$ |
| $(1 + \sqrt 3)^2 = 1 + 3$ | $4 + 2\sqrt 3$ |
| $2\sqrt 3 \cdot \sqrt 3 = 2\sqrt 9 = 18$ | $2 \cdot 3 = 6$ |
| $5 - 2\sqrt 3 = 3\sqrt 3$ | stays $5 - 2\sqrt 3$ |

In the last one, the multiplication comes before the subtraction. The 2 belongs to the root, and the 5 can't touch it.

One more habit helps a lot: write one line for each step, and change only one thing from line to line. It looks slower. But when the check at the end fails, you'll find the mistake in half a minute, because only one thing can be wrong in each line. People who do three steps at once in their head usually end up doing the whole calculation three times.

## Your turn

**What do you do first with $\sqrt{98} - \sqrt{50}$?** Simplify: $7\sqrt 2 - 5\sqrt 2 = 2\sqrt 2$.

**What's $(\sqrt 6 - \sqrt 2)(\sqrt 6 + \sqrt 2)$?** $6 - 2 = 4$. It's a special product.

**What's $(\sqrt 5 + 1)^2$?** $5 + 2\sqrt 5 + 1 = 6 + 2\sqrt 5$.

**How do you check a long calculation with roots?** Put the first and the last line into the calculator. If they give different decimals, there's a mistake in between.

**When's it best to go over to fractional exponents?** When the roots have different indices, or when they're nested.

## What to take away

Simplify each root, use the special products, collect, and rationalize at the end. Then compare the first and the last line on the calculator.
