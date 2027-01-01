---
title: "The Laws of Logarithms"
level: 3
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three laws break any logarithm into pieces or glue the pieces back together. Practice them in both directions, with the mistakes that everybody makes marked in red."
---
Suppose you know only two facts, $\log 2 = 0.3010$ and $\log 3 = 0.4771$. How many other logarithms can you find without a calculator? You can get those of 4, 5, 6, 8, 9, 12, 15, 18 and infinitely many more. Three short laws are all you need.

## Where do the laws come from?

A logarithm is an exponent: $\log_b a$ is the exponent that turns $b$ into $a$. So the laws of logarithms are the laws of exponents in different clothes.

Let $\log_b M = m$ and $\log_b N = n$, which means $M = b^m$ and $N = b^n$. Then $M \times N = b^m \times b^n = b^{m + n}$, and the exponent of that product is $m + n$. In words, the logarithm of a product is the sum of the logarithms. The other two follow in the same way.

$$
\log_b (MN) = \log_b M + \log_b N
$$

$$
\log_b \frac{M}{N} = \log_b M - \log_b N
$$

$$
\log_b M^k = k \log_b M
$$

A root is a power, so the third law covers it too: $\log \sqrt{M} = \frac{1}{2}\log M$.

## How do you find new logarithms from old ones?

Write the number with the ones you know.

- $\log 12 = \log(2^2 \times 3) = 2\log 2 + \log 3 = 0.6020 + 0.4771 = 1.0791$
- $\log 5 = \log \frac{10}{2} = 1 - 0.3010 = 0.6990$
- $\log 0.06 = \log 6 - \log 100 = 0.7781 - 2 = -1.2219$
- $\log \sqrt[3]{18} = \frac{1}{3}(\log 2 + 2\log 3) = \frac{1.2552}{3} = 0.4184$

The trick with 5 is worth remembering, because 10 divided by 2 comes for free with common logarithms.

## How do you expand an expression?

Work from the outside in: first the quotient, then the products, and the exponents last.

$$
\log \frac{x^3\sqrt{y}}{100z} = \log x^3 + \log \sqrt{y} - \log 100 - \log z = 3\log x + \frac{1}{2}\log y - 2 - \log z
$$

Everything in the denominator gets a minus sign, and that includes the $z$. Losing that sign is a frequent mistake.

Chemists and engineers expand formulas in this way to turn a complicated product into a sum. A sum is easier to study, because you can see at once how much each quantity contributes. In the example, multiplying $x$ by 10 raises the result by 3, and multiplying $y$ by 10 raises it by only one half.

## How do you condense one?

Go backward. Put the coefficients up as exponents first, and only then join the pieces:

$$
2\log 6 - \log 9 + \frac{1}{2}\log 25 = \log 36 - \log 9 + \log 5 = \log \frac{36 \times 5}{9} = \log 20
$$

A number without a logarithm can become one. $3 = \log 1{,}000$, so $3 + \log 2 = \log 2{,}000$.

## What mistakes should you watch for?

There is no law for the logarithm of a sum, and most errors come from inventing one.

| Wrong | Test it | Right |
| --- | --- | --- |
| $\log(M + N) = \log M + \log N$ | with 10 and 10: $\log 20 = 1.3$, but the sum gives 2 | it can't be split |
| $\dfrac{\log M}{\log N} = \log M - \log N$ | with 1,000 and 10: 3, but the difference gives 2 | this quotient is a change of base |
| $(\log M)^2 = 2\log M$ | with 1,000: 9 is not 6 | $\log M^2 = 2\log M$ |

When you doubt a rule, try it with powers of 10. It takes five seconds.

### Why must the numbers be positive?

$\log(x^2)$ exists for $x = -5$, since $x^2 = 25$. But $2\log x$ doesn't exist there. The laws hold only when each logarithm in them makes sense. This detail will matter when you solve equations.

## How do you change the base?

Suppose you want $\log_7 50$. Call it $x$, so that $7^x = 50$. Take common logarithms on both sides, and the exponent comes down: $x\log 7 = \log 50$. Therefore

$$
\log_7 50 = \frac{\log 50}{\log 7} = \frac{1.6990}{0.8451} = 2.010
$$

A quick check: $7^2 = 49$, so the answer has to be slightly larger than 2.

The same argument gives a neat relation. Swapping the base and the number turns the logarithm upside down: $\log_a b = \dfrac{1}{\log_b a}$. For example, $\log_2 8 = 3$ and $\log_8 2 = \frac{1}{3}$.

## Your turn

**If $\log 2 = 0.301$, what is $\log 16$?** $16 = 2^4$, so its logarithm is four times that of 2: $4 \times 0.301 = 1.204$.

**How do you write $\log 8 + \log 5 - \log 4$ as a single logarithm?** Multiply what is added and divide by what is subtracted: $\log \frac{8 \times 5}{4} = \log 10 = 1$.

**Is $\log(100 + 10)$ equal to $\log 100 + \log 10$?** It isn't. The sum of the logarithms is 3, which is the logarithm of the product 1,000. The logarithm of 110 is only 2.04.

**Why does $\log \sqrt{M}$ equal half of $\log M$?** The square root is the power with exponent $\frac{1}{2}$, and an exponent inside a logarithm comes out in front as a factor.

**What is $\log_9 27$?** Change to base 3: $\frac{\log_3 27}{\log_3 9} = \frac{3}{2}$. You can check that $9^{3/2} = 27$.

## What to take away

The logarithm of a product is a sum, that of a quotient is a difference, and an exponent comes out as a factor. To expand, take the quotient first and the exponents last. To condense, put the coefficients up as exponents first. A sum inside a logarithm can't be split. Test any doubtful rule with powers of 10.
