---
title: "Multiplying Two Binomials"
level: 1
subject: maths
unit: "I"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two parentheses next to each other, and everybody has to shake hands with everybody. Learn the four small products, the rectangle behind them, and a trick for multiplying in your head."
---
At a dinner, two families meet. Mr. and Mrs. $x$-and-3 come from one side, and $x$-and-5 from the other. Everybody from the first family shakes hands with everybody from the second. How many handshakes are there? Two times two, so four. If you forget one, somebody's going to be offended. That's what happens in $(x + 3)(x + 5)$: there are four little multiplications, and none of them may be left out.

## Why are there four of them?

Draw a rectangle that's $x + 3$ high and $x + 5$ wide. Cut it where the plus signs are.

![A rectangle with the width x plus 5 and the height x plus 3, cut into four parts with the areas x squared, 5x, 3x and 15.](/figures/binomialarea.svg)

There are four pieces: $x^2$, $5x$, $3x$ and $15$. So

$$
(x + 3)(x + 5) = x^2 + 5x + 3x + 15 = x^2 + 8x + 15
$$

In the picture, you can see what goes wrong if somebody only writes $x^2 + 15$. Two whole pieces of the floor are missing.

In general:

$$
(a + b)(c + d) = ac + ad + bc + bd
$$

## How do you do it without a picture?

Take the first term, and multiply it by both of the others. Then take the second term, and do the same.

**Example 1.** $(x + 4)(x + 2) = x^2 + 2x + 4x + 8 = x^2 + 6x + 8$

**Example 2.** $(x + 6)(x - 2) = x^2 - 2x + 6x - 12 = x^2 + 4x - 12$

**Example 3.** $(x - 3)(x - 7) = x^2 - 7x - 3x + 21 = x^2 - 10x + 21$. Minus times minus is plus.

**Example 4.** $(2x + 1)(3x - 4) = 6x^2 - 8x + 3x - 4 = 6x^2 - 5x - 4$

The sign belongs to its term. It helps to draw little arcs from each term to its partners. Four arcs, and you're done.

If you don't like arcs, you can use a little table, and it's just as good. Write the terms of one factor along the top and those of the other one down the side, fill in the four boxes, and add them up. It's the rectangle again, without the trouble of drawing it to scale. And it works with minus signs as well, even though a rectangle with the side $-2$ would be rather hard to draw.

## Is there a pattern?

Look at the first three again:

| Product | Result |
| --- | --- |
| $(x + 4)(x + 2)$ | $x^2 + 6x + 8$ |
| $(x + 6)(x - 2)$ | $x^2 + 4x - 12$ |
| $(x - 3)(x - 7)$ | $x^2 - 10x + 21$ |

The number in front of $x$ is the **sum** of the two numbers, and the last one is their **product**:

$$
(x + p)(x + q) = x^2 + (p + q)x + pq
$$

With that, you can write the result right away. And you can go **backward**.

**Example 5.** Which two parentheses give $x^2 + 7x + 12$? You need two numbers with the product 12 and the sum 7. That's 3 and 4: $(x + 3)(x + 4)$.

**Example 6.** $x^2 - 2x - 15$: product $-15$, sum $-2$. That's $-5$ and $3$: $(x - 5)(x + 3)$.

Going backward is called **factoring**. In a later lesson it'll solve equations for you.

## What if there are three terms?

Then there are more handshakes: $2 \times 3 = 6$.

**Example 7.**

$$
(x + 2)(x^2 - 3x + 4) = x^3 - 3x^2 + 4x + 2x^2 - 6x + 8 = x^3 - x^2 - 2x + 8
$$

The number of little products before you tidy up is always the product of the numbers of terms. Count them before you collect anything. If you expected six and there are only five, somebody's been left out of the handshakes.

**Example 8.** And three factors? Do two of them first. $(x + 1)(x + 2)(x + 3) = (x^2 + 3x + 2)(x + 3) = x^3 + 6x^2 + 11x + 6$. Check with $x = 1$: $2 \cdot 3 \cdot 4 = 24$ and $1 + 6 + 11 + 6 = 24$. ✓

## Can you use it in your head?

$23 \times 14$ is $(20 + 3)(10 + 4)$. Four handshakes: $200 + 80 + 30 + 12 = 322$. That's what you do on paper when you multiply in columns, only there nobody tells you.

**Example 9.** Here's a trick for numbers between 10 and 20. $13 \times 16$: add the ones digit of one to the other one, $13 + 6 = 19$. Put a zero behind it: 190. Add the product of the ones digits: $3 \cdot 6 = 18$. So 208. Why does it work? $(10 + a)(10 + b) = 100 + 10a + 10b + ab = 10(10 + a + b) + ab$. Algebra has given away the magician's secret.

**Example 10.** A garden is 2 m longer than it is wide. If both sides get 3 m longer, the area grows by 51 m². With the width $w$: $(w + 3)(w + 5) - w(w + 2) = w^2 + 8w + 15 - w^2 - 2w = 6w + 15$. That's 51, so $w = 6$. The garden is 6 m by 8 m. Check: $9 \times 11 - 48 = 51$. ✓

## Your turn

**How many small products are there in $(a + b)(c + d)$?** Four: $ac$, $ad$, $bc$ and $bd$.

**What's $(x + 1)(x + 9)$?** $x^2 + 10x + 9$.

**What's wrong with $(x + 3)(x + 5) = x^2 + 15$?** The two products in the middle, $5x$ and $3x$, are missing.

**Which two numbers have the sum 9 and the product 20?** 4 and 5. So $x^2 + 9x + 20 = (x + 4)(x + 5)$.

**How many products are there with a binomial and a trinomial?** Six, because two times three is six.

## What to take away

Every term of the first parentheses is multiplied by every term of the second, so two binomials give four products. A rectangle cut into four pieces shows it. With $x$ plus a number in both, the middle coefficient is the sum of the numbers and the last term is their product.
