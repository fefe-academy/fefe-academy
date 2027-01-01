---
title: "Factoring Polynomials: A First Method"
level: 2
subject: maths
unit: "E"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Take a polynomial apart into the smallest pieces: common factor first, then the special products, then hunt for whole-number roots."
---
Multiplying polynomials is like baking: flour, eggs and milk go in, and a cake comes out. Factoring is when somebody gives you the cake, and wants the eggs back. It sounds impossible, and with cakes it is. With polynomials, there's a method. It'll pay off as well, because a polynomial that's been taken apart tells you straight away where it's zero.

## Why bother?

Look at $x^3 - 7x + 6 = 0$. It's not clear at all what $x$ could be. Now look at

$$
(x - 1)(x - 2)(x + 3) = 0
$$

A product can only be zero if one of its factors is. So $x = 1$, $x = 2$ or $x = -3$. You can read the solutions off like a menu.

## The three tools, in this order

**1. Take out what's common.** Is there a number or a letter in every term?

**Example 1.** $6x^4 - 9x^3 + 3x^2 = 3x^2(2x^2 - 3x + 1)$. Don't forget the 1! When the whole term comes out, a 1 stays behind.

**2. Look for special products.** Two terms with a minus: is it $a^2 - b^2$? Three terms: is it a perfect square?

**Example 2.** $5x^3 - 20x = 5x(x^2 - 4) = 5x(x + 2)(x - 2)$.

**Example 3.** $x^5 - 6x^4 + 9x^3 = x^3(x^2 - 6x + 9) = x^3(x - 3)^2$.

**3. Hunt for whole-number roots.** If nothing else works, try numbers with synthetic division. Each root $a$ gives you a factor $x - a$, and the degree drops by one.

![A flow chart. First box: is there a common factor? Second box: is it a special product? Third box: try the divisors of the constant term with synthetic division. Arrows lead back to the top until nothing can be taken apart any more.](/figures/factorflow.svg)

## Which numbers should you try?

You don't have to try them all. If the coefficients are whole numbers, then a whole-number root must be a **divisor of the constant term**. Look at $(x - 1)(x - 2)(x + 3)$ once more. If you multiply it out, the last number is $(-1)(-2)(3) = 6$. All the roots are hiding in there.

**Example 4.** $x^3 - 7x + 6$. The divisors of 6 are $\pm 1, \pm 2, \pm 3, \pm 6$. Try 1:

$$
\begin{array}{r|rrrr} & 1 & 0 & -7 & 6 \\ 1 & & 1 & 1 & -6 \\ \hline & 1 & 1 & -6 & \mathbf{0} \end{array}
$$

It works at once. What's left is $x^2 + x - 6$. Try 2: $1, \; 3, \; 0$. So there's $x + 3$ left. Done: $(x - 1)(x - 2)(x + 3)$.

When there's only a quadratic left, you can also ask: which two numbers **multiply** to $-6$ and **add** to 1? They're 3 and $-2$. So it's $(x + 3)(x - 2)$.

**Example 5.** $x^2 - 9x + 20$. Product 20, sum $-9$: it's $-4$ and $-5$. So $(x - 4)(x - 5)$.

## The whole procedure

**Example 6.** $2x^4 + 2x^3 - 10x^2 + 6x$.

*Common factor:* $2x(x^3 + x^2 - 5x + 3)$.

*Roots:* the divisors of 3 are $\pm 1, \pm 3$. Try 1: $1, \; 2, \; -3, \; 0$. So we've got $(x - 1)(x^2 + 2x - 3)$.

*Again:* product $-3$, sum 2: 3 and $-1$. So $(x + 3)(x - 1)$.

$$
2x^4 + 2x^3 - 10x^2 + 6x = 2x(x - 1)^2(x + 3)
$$

The factor $x - 1$ turns up twice. We say that 1 is a **double root**. So after you've found a root, always try the same one again.

| Factor | Root |
| --- | --- |
| $2x$ | 0 |
| $(x - 1)^2$ | 1 (double) |
| $x + 3$ | $-3$ |

## When does it stop?

When only factors are left that can't be taken apart any further. Those are all the ones of degree 1, and those quadratics that have no real roots, like $x^2 + 4$ or $x^2 + x + 1$. They're called **irreducible**, and they're the prime numbers of the polynomial world.

**Example 7.** $x^4 - 81 = (x^2 + 9)(x^2 - 9) = (x^2 + 9)(x + 3)(x - 3)$. The $x^2 + 9$ stays. No real number squared gives $-9$.

And always check. Put in a number that isn't a root, and compare both sides.

## How do you know that you haven't forgotten anything?

There are two quick tests. The first one is the **degree**: if you started with degree 4, then the degrees of all your factors together must make 4 again, where a squared factor counts twice. The second one is the **leading coefficient**. If the polynomial begins with $2x^4$, the numbers in front of your factors have to multiply to 2. Lots of people find all the roots of $2x^2 - 10x + 12$, write down $(x - 2)(x - 3)$, and forget the 2 that should be in front of it: $2(x - 2)(x - 3)$.

**Example 8.** Where is $2x^4 + 2x^3 - 10x^2 + 6x$ equal to zero? You could stare at it for an hour. But in Example 6 we took it apart, so you can read it off the table: at 0, at 1 and at $-3$, and nowhere else. Every factor that isn't zero leaves the product alive. That's what makes this whole effort worthwhile, and it's how you'll solve equations of degree 3 and 4 before long.

## Your turn

**What should you look for first when you factor?** A common factor in all the terms.

**Factor x² + 7x + 12.** (x + 3)(x + 4): the product's 12, and the sum's 7.

**Which whole numbers could be roots of x³ + 2x² − 5x − 6?** Only the divisors of 6: ±1, ±2, ±3 and ±6.

**What are the roots of x(x − 5)²?** 0, and 5 as a double root.

**Can x² + 25 be factored?** No, not with real numbers. A sum of two squares stays together.

## What to take away

First the common factor, then the special products, then whole-number roots, which have to divide the constant term. Each root a gives a factor x − a. Stop when only linear factors and quadratics without roots are left.
