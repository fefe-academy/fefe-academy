---
title: "Factoring Problems"
level: 3
subject: maths
unit: "C"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A mixed bag of polynomials to take apart. Learn to recognize at a glance which tool fits, and to work with factors when the numbers turn into letters."
---
A mechanic doesn't start with the biggest wrench. She looks at the bolt first. With factoring, it's the same. Most people try the divisors of the constant term for everything, and it works, but it takes them five minutes where five seconds would've been enough.

## Look before you start

| You see | Tool | Example |
| --- | --- | --- |
| something in every term | common factor | $6x^4 - 9x^2 = 3x^2(2x^2 - 3)$ |
| two squares with a minus | difference of squares | $x^2 - 49 = (x + 7)(x - 7)$ |
| three terms, two are squares | square of a sum? | $x^2 - 10x + 25 = (x - 5)^2$ |
| three terms with $x^2$ | two numbers, or the formula | $x^2 + 3x - 10 = (x + 5)(x - 2)$ |
| four terms | grouping | $x^3 + 2x^2 + 3x + 6$ |
| two cubes | see below | $x^3 - 27$ |
| nothing of that | candidates and division | |

Start at the top, and when you've found a factor, start at the top **again** with what's left.

**Example 1.** $5x^5 - 80x$. Common factor: $5x(x^4 - 16)$. Squares: $5x(x^2 + 4)(x^2 - 4)$. Squares again: $5x(x^2 + 4)(x + 2)(x - 2)$. Three steps, and not a single division.

**Example 2.** Grouping: $x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9) = (x + 2)(x + 3)(x - 3)$. Take two and two, and hope that the same parenthesis comes out. If it does, you've saved a lot of time.

**Example 3.** Two cubes: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ and $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. So $8x^3 - 27 = (2x - 3)(4x^2 + 6x + 9)$. The second factor never breaks down any further.

![A decision tree with boxes: first look for a common factor, then count the terms. Two terms lead to squares or cubes, three terms to a quadratic, four terms to grouping, and the rest to trying divisors.](/figures/factortree.svg)

## When the numbers aren't nice

**Example 4.** $2x^2 - 7x + 3$. The formula gives $x = \frac{7 \pm 5}{4}$, so 3 and $\frac 12$. Don't forget the leading coefficient: $2(x - 3)\left(x - \frac 12\right) = (x - 3)(2x - 1)$. Without the 2 in front, you'd have a different polynomial with the same roots.

**Example 5.** $x^2 - 6x + 7$ has the roots $3 \pm \sqrt 2$. So $(x - 3 - \sqrt 2)(x - 3 + \sqrt 2)$. That's a factoring, too, even though it isn't pretty.

**Example 6.** $x^4 + x^2 - 20$ is a quadratic in disguise. With $t = x^2$: $t^2 + t - 20 = (t + 5)(t - 4)$, so $(x^2 + 5)(x + 2)(x - 2)$.

**Example 7.** And one without any $x^2$ term that helps: $x^4 + 4$. It has no roots at all, and still it can be factored! Add $4x^2$ and take it away again: $(x^2 + 2)^2 - (2x)^2 = (x^2 + 2x + 2)(x^2 - 2x + 2)$. So "no roots" doesn't always mean "no factors".

## Problems with letters

**Example 8.** For which $m$ is $x^3 - mx^2 + 5x - 2$ divisible by $x - 2$? The remainder is $P(2) = 8 - 4m + 10 - 2 = 16 - 4m$. It's zero for $m = 4$. And for which $m$ is the remainder 8? $16 - 4m = 8$, $m = 2$.

**Example 9.** A polynomial leaves the remainder 5 when it's divided by $x - 1$, and 11 when it's divided by $x - 3$. What's the remainder when you divide it by $(x - 1)(x - 3)$? The remainder has degree 1 at most: $ax + b$. At $x = 1$, the divisor's zero, so $a + b = 5$. At $x = 3$: $3a + b = 11$. $a = 3$, $b = 2$: the remainder's $3x + 2$. You didn't even need to know the polynomial!

## The greatest common factor and the least common multiple

It's just like with numbers. Factor both, then take the common factors with the smallest exponent for the GCF, or all the factors with the biggest one for the LCM.

**Example 10.** $A = x^3 - 4x = x(x + 2)(x - 2)$, $B = x^3 - 4x^2 + 4x = x(x - 2)^2$. GCF: $x(x - 2)$. LCM: $x(x + 2)(x - 2)^2$. You'll need that in a minute, for fractions.

Always check with a number that isn't a root. $x = 1$ or $x = 10$ is good. If both sides give the same value, you can be almost sure, and it costs you nothing.

**Example 11.** Factoring's good for mental arithmetic, too. $73^2 - 27^2 = (73 + 27)(73 - 27) = 100 \cdot 46 = 4600$. And is 9,991 a prime number? It's $10000 - 9 = 100^2 - 3^2 = 103 \cdot 97$. So no.

What do you do if nothing works at all? Ask yourself if the polynomial has to have nice factors. The ones in exercises usually do. In real life, they usually don't, and then you look for the roots with a calculator, by halving the interval again and again.

## Your turn

**What's the very first thing to look for?** A common factor in all the terms.

**Factor $x^2 - 2x - 15$.** $(x - 5)(x + 3)$.

**Can $x^2 + 9$ be factored with real numbers?** No, it's never zero. A sum of two squares stays as it is.

**What's $x^3 + 8$ in factors?** $(x + 2)(x^2 - 2x + 4)$.

**$3x^2 - 12x + 9$ has the roots 1 and 3. What are the factors?** $3(x - 1)(x - 3)$. Don't lose the 3.

## What to take away

Look first, calculate later: common factor, special products, grouping, quadratic in disguise, and only then the candidates. And keep the leading coefficient.
