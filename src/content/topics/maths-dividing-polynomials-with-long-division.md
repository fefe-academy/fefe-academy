---
title: "Dividing Polynomials with Long Division"
level: 2
subject: maths
unit: "E"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Divide polynomials just like you divided numbers in elementary school: how many times does it fit, multiply, subtract, bring down."
---
You learned long division when you were about nine, and you may have hoped never to see it again. Here it is. But it's become easier! With numbers you had to guess: how many times does 37 go into 259? With polynomials, there's nothing to guess. You only look at the first term, and everything else follows by itself.

## Numbers first

$$
259 \div 12 = 21 \text{, remainder } 7 \qquad \Longleftrightarrow \qquad 259 = 12 \cdot 21 + 7
$$

The **dividend** is the **divisor** times the **quotient** plus the **remainder**, and the remainder is smaller than the divisor. For polynomials it's exactly the same:

$$
D(x) = d(x) \cdot Q(x) + R(x)
$$

Only "smaller" means something else here: the **degree** of $R$ is lower than the degree of $d$.

## Step by step

**Example 1.** $(2x^3 + 3x^2 - 11x + 5) \div (x - 2)$.

![The long division of 2x cubed plus 3x squared minus 11x plus 5 by x minus 2, written out in full. Each step is in its own color, with the quotient 2x squared plus 7x plus 3 on top and the remainder 11 at the bottom.](/figures/polylongdiv.svg)

**1.** Divide the first terms: $2x^3 \div x = 2x^2$. Write it at the top.

**2.** Multiply it by the **whole** divisor: $2x^2(x - 2) = 2x^3 - 4x^2$.

**3.** Subtract it. $3x^2 - (-4x^2) = 7x^2$. Bring down $-11x$.

Then start again with $7x^2 - 11x$. First terms: $7x^2 \div x = 7x$. Multiply: $7x^2 - 14x$. Subtract: $3x$. Bring down the 5.

And once more with $3x + 5$. $3x \div x = 3$. Multiply: $3x - 6$. Subtract: 11.

Now there's no $x$ left, so you can stop. The quotient is $2x^2 + 7x + 3$, and the remainder is 11.

**Check:** $(x - 2)(2x^2 + 7x + 3) + 11 = 2x^3 + 7x^2 + 3x - 4x^2 - 14x - 6 + 11 = 2x^3 + 3x^2 - 11x + 5$. It's right.

## Where it goes wrong

- **In the subtraction.** All the signs of the line you're subtracting have to turn. It's easiest to write them down already turned, and then to add.
- **With gaps.** If a power's missing, put in a zero, or the columns will slip.
- **Too early or too late.** Stop when what's left has a lower degree than the divisor.

**Example 2.** $(x^3 - 7x + 6) \div (x + 3)$. There's no $x^2$, so write $x^3 + 0x^2 - 7x + 6$.

- $x^3 \div x = x^2$. Subtract $x^3 + 3x^2$: what's left is $-3x^2 - 7x$.
- $-3x^2 \div x = -3x$. Subtract $-3x^2 - 9x$: what's left is $2x + 6$.
- $2x \div x = 2$. Subtract $2x + 6$: **0**.

It comes out even! So $x^3 - 7x + 6 = (x + 3)(x^2 - 3x + 2)$. The division has taken the polynomial apart for us.

## A divisor of higher degree

**Example 3.** $(6x^4 - x^3 + 4x - 5) \div (2x^2 + x - 1)$. Again, only the first terms count.

| Step | First terms | Subtract | What's left |
| --- | --- | --- | --- |
| 1 | $6x^4 \div 2x^2 = 3x^2$ | $6x^4 + 3x^3 - 3x^2$ | $-4x^3 + 3x^2 + 4x$ |
| 2 | $-4x^3 \div 2x^2 = -2x$ | $-4x^3 - 2x^2 + 2x$ | $5x^2 + 2x - 5$ |
| 3 | $5x^2 \div 2x^2 = \frac{5}{2}$ | $5x^2 + \frac{5}{2}x - \frac{5}{2}$ | $-\frac{1}{2}x - \frac{5}{2}$ |

So the quotient's $3x^2 - 2x + \frac{5}{2}$, and the remainder's $-\frac{1}{2}x - \frac{5}{2}$. Its degree is 1, and that's lower than 2. Fractions may turn up, and there's nothing wrong with them.

## Two ways to write it

$$
\frac{2x^3 + 3x^2 - 11x + 5}{x - 2} = 2x^2 + 7x + 3 + \frac{11}{x - 2}
$$

It's like $\frac{259}{12} = 21\frac{7}{12}$. The remainder goes over the divisor. In this form you can see something useful: when $x$ is very large, the last part hardly matters, so the fraction behaves almost exactly like $2x^2 + 7x + 3$.

**Example 4.** A rectangle has the area $x^2 + 9x + 20$, and one side is $x + 4$. How long's the other one? $x^2 \div x = x$, and $5x + 20$ is left, which is $5(x + 4)$. So it's $x + 5$, and there's no remainder.

**Example 5.** What must $k$ be so that $x^3 - 4x^2 + k$ can be divided by $x - 3$ without a remainder? Divide: the quotient's $x^2 - x - 3$, and the remainder's $k - 9$. So $k = 9$.

Before you start, it's worth saying the result's degree out loud. If you divide degree 3 by degree 1, the quotient must have degree 2. If yours has degree 3, or starts with a fraction like $\frac{2}{x}$, you've put something in the wrong place, and you've found out before filling the whole page.

## Your turn

**What do you look at first in each step?** Only the first term of what's left and the first term of the divisor.

**When do you stop?** When what's left has a lower degree than the divisor.

**You divide a degree 5 by a degree 2 polynomial. What's the degree of the quotient?** 3. The degrees are subtracted.

**What does remainder 0 tell you?** That the divisor is a factor, so the polynomial is the divisor times the quotient.

**How do you check a division?** Divisor times quotient plus remainder has to give the dividend. Or put in a number.

## What to take away

Divide the first terms, multiply the result by the whole divisor, subtract with all the signs turned, bring down the next term, and repeat until the degree is too low. Dividend = divisor · quotient + remainder. Fill gaps with zeros.
