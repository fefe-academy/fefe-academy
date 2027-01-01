---
title: "Algebraic Fractions"
level: 3
subject: maths
unit: "A"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Fractions with polynomials follow the same rules as fractions with numbers. Factor first, cancel only factors, and keep an eye on the values that would divide by zero."
---
Is $\dfrac{x^2 - 9}{x - 3}$ the same thing as $x + 3$? Try $x = 5$: the fraction is $\frac{16}{2} = 8$, and $5 + 3$ is also 8. Try $x = 3$. The second expression gives 6, but the first gives $\frac{0}{0}$, which means nothing. They agree everywhere except at a single point. Working with **algebraic fractions** means doing arithmetic with polynomials and remembering such points.

## How do you simplify an algebraic fraction?

Factor the top and the bottom completely, and cancel the factors they share:

$$
\frac{x^2 - 5x + 6}{x^2 - 4} = \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \frac{x - 3}{x + 2}
$$

You may cancel **factors** and never terms. In $\frac{x + 5}{5}$ the fives can't be crossed out, because the one on top is added. With $x = 10$ the fraction is 3, and canceling would give 10 or 11.

Which values are forbidden? The ones that make the original denominator zero, here 2 and $-2$. The value 2 stays forbidden even though its factor has gone.

### What about factors with opposite signs?

$x - 4$ and $4 - x$ are opposites, so their quotient is $-1$:

$$
\frac{x^2 - 16}{4 - x} = \frac{(x - 4)(x + 4)}{-(x - 4)} = -(x + 4) = -x - 4
$$

## How do you multiply and divide them?

Factor everything first, and cancel before you multiply. To divide, multiply by the reciprocal of the second fraction:

$$
\frac{x^2 - 1}{x^2 + 3x} \div \frac{x + 1}{x} = \frac{(x - 1)(x + 1)}{x(x + 3)} \times \frac{x}{x + 1} = \frac{x - 1}{x + 3}
$$

If you multiplied the polynomials first, you would create a mess and then have to factor it again.

## How do you add and subtract them?

You need a common denominator, and the best one is the least common multiple. Factor the denominators and take each factor with its highest power, as you do with numbers.

$$
\frac{3}{x - 2} - \frac{x + 10}{x^2 - 4}
$$

The denominators are $x - 2$ and $(x - 2)(x + 2)$, so the common one is $(x - 2)(x + 2)$. The first fraction lacks the factor $x + 2$:

$$
\frac{3(x + 2) - (x + 10)}{(x - 2)(x + 2)} = \frac{3x + 6 - x - 10}{(x - 2)(x + 2)} = \frac{2x - 4}{(x - 2)(x + 2)} = \frac{2}{x + 2}
$$

Look at the parentheses around $x + 10$. The minus sign has to reach both terms, and forgetting that is the most expensive mistake on this page. At the end, factor the top again, because something may cancel, as it did here.

### How do you handle a fraction inside a fraction?

Simplify the top and the bottom separately until each one is a single fraction, and then divide:

$$
\frac{1 - \frac{1}{x^2}}{1 + \frac{1}{x}} = \frac{\frac{x^2 - 1}{x^2}}{\frac{x + 1}{x}} = \frac{(x - 1)(x + 1)}{x^2} \times \frac{x}{x + 1} = \frac{x - 1}{x}
$$

There is a faster way. Multiply the whole top and the whole bottom by $x^2$, and all the small fractions vanish at once.

## Can you split a fraction into simpler ones?

Yes, and it is a very useful skill later on. Suppose you want

$$
\frac{5x - 1}{(x + 1)(x - 2)} = \frac{A}{x + 1} + \frac{B}{x - 2}
$$

Multiply by the denominator: $5x - 1 = A(x - 2) + B(x + 1)$. This must hold for every $x$, so choose convenient ones. With $x = 2$ you get $9 = 3B$ and $B = 3$. With $x = -1$ you get $-6 = -3A$ and $A = 2$. So the fraction is $\frac{2}{x + 1} + \frac{3}{x - 2}$.

## How do you check your work?

Pick a value of $x$ that isn't forbidden and evaluate the first and the last expression. In the subtraction above, $x = 3$ gives $3 - \frac{13}{5} = \frac{2}{5}$ at the start and $\frac{2}{5}$ at the end. One match doesn't prove that you are right, but one mismatch proves that you are wrong. Avoid 0 and 1, which hide many errors.

## Your turn

**Why can't you cancel the $x$ in $\frac{x + 2}{x + 5}$?** The $x$ is a term of a sum, and only factors that multiply the whole top and the whole bottom can be canceled. With $x = 1$ the fraction is $\frac{1}{2}$, while canceling would give $\frac{2}{5}$.

**For which values does $\frac{x}{x^2 - 7x + 10}$ not exist?** The denominator factors as $(x - 2)(x - 5)$, so the fraction doesn't exist for $x = 2$ and $x = 5$.

**What is the simplest form of $\frac{3 - x}{x^2 - 3x}$?** The denominator is $x(x - 3)$ and the top is $-(x - 3)$. After canceling, $-\frac{1}{x}$ remains.

**How do you find the common denominator of two algebraic fractions?** Factor both denominators and take every factor that appears, with its highest power. For $x^2 - x$ and $(x - 1)^2$ it is $x(x - 1)^2$.

**Why should you factor the numerator again at the end of a sum?** The new numerator may share a factor with the denominator. If it does, the fraction can still be simplified and you aren't finished.

## What to take away

Factor first, always. Cancel factors and never terms, and remember the values that make any denominator zero. To add or subtract, use the least common multiple of the denominators and put parentheses around every numerator. Splitting a fraction into simpler ones reverses the process, and a numerical check catches most mistakes.
