---
title: "Square Roots, Cube Roots and nth Roots"
level: 2
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Undo a square, a cube or any other power. When there are two answers, when there is one, and when there is none at all."
---
A cube-shaped tank should hold exactly 1,000 liters. How long does its edge have to be? You're looking for a number that gives 1 m³ when you cube it, so that one's easy. But what about 2,000 liters? Or 500? You'll need something that undoes a power, and it's called a root. It's the same idea as walking back along a path you've just come down.

## The square root, and its strict rule

The **square root** of $a$ is the number whose square is $a$. Since $7^2 = 49$, we write $\sqrt{49} = 7$.

But wait, $(-7)^2$ is 49 as well. So there are two numbers that do it. To keep the sign clear, mathematicians made an agreement: **the symbol $\sqrt{\phantom{a}}$ always means the one that isn't negative.** If you want both, you have to write $\pm\sqrt{49}$.

- $\sqrt{49} = 7$. One answer.
- $x^2 = 49$ has two solutions, $x = 7$ and $x = -7$.

Those are two different questions. The first is an order to work something out. The second asks for everybody who fits.

And $\sqrt{-49}$? No real number has a negative square, so it doesn't exist here.

## Cubes and beyond

The **cube root** of $a$ is the number whose cube is $a$. Here life's easier. $2^3 = 8$ and $(-2)^3 = -8$, so there's exactly one cube root for every number, and negative numbers have one, too:

$$
\sqrt[3]{8} = 2 \qquad \sqrt[3]{-8} = -2
$$

In general, the **$n$th root** undoes the $n$th power:

$$
\sqrt[n]{a} = b \quad \text{means} \quad b^n = a
$$

The little $n$ is the **index**, and $a$ is the **radicand**. For a square root, we leave the 2 out.

| Index $n$ | Radicand positive | Radicand zero | Radicand negative |
| --- | --- | --- | --- |
| even (2, 4, 6…) | two numbers, $\pm\sqrt[n]{a}$ | 0 | none |
| odd (3, 5, 7…) | one, positive | 0 | one, negative |

**Example 1.** $\sqrt[4]{81} = 3$, since $3^4 = 81$. $\sqrt[5]{-32} = -2$, since $(-2)^5 = -32$. And $\sqrt[4]{-16}$ doesn't exist.

![A square of side 5 with area 25, labeled square root, and a cube of edge 4 with volume 64, labeled cube root. Arrows lead from the area back to the side and from the volume back to the edge.](/figures/rootcube.svg)

## Roots without a calculator

**Break the number into primes.** For a square root, every prime needs a partner. For a cube root, it needs two.

**Example 2.** $\sqrt{1764}$: $1764 = 2^2 \cdot 3^2 \cdot 7^2$. One of each pair: $2 \cdot 3 \cdot 7 = 42$.

**Example 3.** $\sqrt[3]{3375}$: $3375 = 3^3 \cdot 5^3$, so it's 15.

**Example 4.** Fractions and decimals: $\sqrt{\frac{25}{144}} = \frac{5}{12}$, and $\sqrt[3]{0.027} = \sqrt[3]{\frac{27}{1000}} = \frac{3}{10} = 0.3$.

## When it doesn't come out even

Most roots aren't nice numbers. Then you can catch them between two that are.

**Example 5.** How big is $\sqrt{70}$? Since $8^2 = 64$ and $9^2 = 81$, it's between 8 and 9. Try 8.4: $8.4^2 = 70.56$, which is too much. $8.3^2 = 68.89$ is too little. So it's between 8.3 and 8.4, and closer to 8.4. The calculator says 8.3666.

There's a faster way, and it's about 4,000 years old. Guess 8. Then $70 \div 8 = 8.75$. One's too small, one's too big, so take their average: 8.375. Do it again with 8.375, and you'll already have 8.3666.

**Example 6.** The tank. For 2,000 L, which is 2 m³, the edge is $\sqrt[3]{2} \approx 1.26$ m. Twice as much water, and only 26 cm more on each side.

## Root and square, back and forth

$(\sqrt{a})^2 = a$, of course. But be careful the other way round. What's $\sqrt{(-5)^2}$? It's $\sqrt{25} = 5$, and not $-5$. So

$$
\sqrt{x^2} = |x|
$$

The absolute value's there because the root never comes out negative.

And here are the two rules that work, next to the two that don't:

$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}
$$

$$
\sqrt{a + b} \neq \sqrt{a} + \sqrt{b} \qquad \sqrt{a - b} \neq \sqrt{a} - \sqrt{b}
$$

**Example 7.** $\sqrt{9 + 16} = \sqrt{25} = 5$, but $\sqrt{9} + \sqrt{16} = 7$. If the corner of a rectangle could be reached by simply adding the sides, nobody would ever take a shortcut across the grass.

So whenever you see a plus sign under a root, finish what's under it first, and only then take the root.

## Your turn

**What's √121?** 11, and only 11. The root sign never gives a negative number.

**How many solutions does x² = 16 have?** Two: 4 and −4.

**What's the cube root of −125?** −5, because (−5)³ = −125. Odd roots of negative numbers exist.

**Between which whole numbers is √200?** Between 14 and 15, since 14² = 196 and 15² = 225.

**Is √(36 + 64) the same as 6 + 8?** No. It's √100 = 10. Roots can't be shared out over a sum.

## What to take away

The nth root undoes the nth power. Even roots exist only for numbers that aren't negative, and the sign √ means the nonnegative one. Odd roots always exist. Roots can be split over products and quotients, never over sums.
