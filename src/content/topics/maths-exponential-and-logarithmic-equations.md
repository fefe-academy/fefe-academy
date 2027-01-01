---
title: "Exponential and Logarithmic Equations"
level: 3
subject: maths
unit: "D"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When the unknown is an exponent, make the bases equal or take logarithms. When it is inside a logarithm, join everything into one and check that it exists."
---
A cup of coffee cools, money grows in an account and a medicine fades from the blood. In each case the question is "when?", and time sits in an exponent. Adding, dividing and taking roots won't reach it. You need one of two keys: equal bases or logarithms.

## How do you solve an equation with equal bases?

If two powers of the same base are equal, their exponents are equal. So try to write everything with one base.

Solve $9^{x - 1} = 27^{x - 3} \times 3$. Everything is a power of 3:

$$
3^{2x - 2} = 3^{3x - 9} \times 3^1 = 3^{3x - 8} \quad \Rightarrow \quad 2x - 2 = 3x - 8 \quad \Rightarrow \quad x = 6
$$

Check: $9^5 = 59{,}049$ and $27^3 \times 3 = 59{,}049$.

## What if the bases can't be made equal?

Take logarithms on both sides. The exponent comes down, and the equation becomes an ordinary one.

Solve $5^{2x - 1} = 40$:

$$
(2x - 1)\ln 5 = \ln 40 \quad \Rightarrow \quad 2x - 1 = \frac{\ln 40}{\ln 5} = 2.292 \quad \Rightarrow \quad x = 1.646
$$

Isolate the power first. In $3 \times 2^x + 5 = 41$, subtract 5 and divide by 3 to get $2^x = 12$, and only then take logarithms. The logarithm of a sum doesn't split.

## What if there are sums of powers?

Then neither key works directly, because you can't take a logarithm of a sum. Use a change of variable.

Solve $4^x - 6 \times 2^x + 8 = 0$. Since $4^x = (2^x)^2$, call $t = 2^x$:

$$
t^2 - 6t + 8 = 0 \quad \Rightarrow \quad t = 2 \ \text{ or } \ t = 4 \quad \Rightarrow \quad x = 1 \ \text{ or } \ x = 2
$$

If one of the values of $t$ is negative or zero, throw it away. A power of 2 is always positive.

### What about exponents that differ by a number?

Separate them with the rules of exponents. In $3^{x + 2} + 3^{x} - 3^{x - 1} = 29$, take out $3^x$: $3^x\left(9 + 1 - \frac{1}{3}\right) = 29$. The parentheses are worth $\frac{29}{3}$, so $3^x = 3$ and $x = 1$.

## How do you solve logarithmic equations?

Condense each side into a single logarithm. If two logarithms with the same base are equal, their contents are equal.

Solve this equation:

$$
2\log x - \log(x + 6) = \log 2
$$

$$
\log \frac{x^2}{x + 6} = \log 2 \quad \Rightarrow \quad x^2 = 2x + 12 \quad \Rightarrow \quad x^2 - 2x - 12 = 0
$$

$$
x = 1 \pm \sqrt{13} \quad \Rightarrow \quad x = 4.61 \ \text{ or } \ x = -2.61
$$

The original equation contains $\log x$, which exists only for positive $x$. So the only solution is $1 + \sqrt{13} = 4.61$.

### What if there is a number without a logarithm?

Turn it into one, or go back to the definition. In $\log_2(x + 1) + \log_2(x - 1) = 3$, join the left side: $\log_2(x^2 - 1) = 3$. By definition $x^2 - 1 = 2^3 = 8$, so $x = \pm 3$. With $x = -3$ the logarithms of $-2$ and $-4$ don't exist. The solution is 3.

## How do you use this to find a time?

Quantities that grow or decay by a fixed percentage follow $y = y_0 \times b^t$, or $y = y_0 e^{kt}$.

A cup of coffee at 80 °C stands in a room at 20 °C. The difference in temperature falls by 8% each minute. When will the coffee be at 50 °C?

The difference starts at 60 °C and has to reach 30 °C: $60 \times 0.92^t = 30$. So $0.92^t = 0.5$, and

$$
t = \frac{\ln 0.5}{\ln 0.92} = \frac{-0.6931}{-0.08338} = 8.3 \text{ minutes}
$$

Another cup, twice as far from the temperature of the room, would take the same 8.3 minutes to halve its own difference. That constant is the **half-life**, which you will meet again with radioactive atoms.

## Your turn

**What do you do first in $2 \times 3^x = 50$?** Isolate the power by dividing by 2: $3^x = 25$. Then take logarithms: $x = \frac{\ln 25}{\ln 3} = 2.93$.

**Which substitution solves $9^x - 4 \times 3^x + 3 = 0$?** Use $t = 3^x$, because $9^x = (3^x)^2$. Then $t = 1$ or $t = 3$, so $x = 0$ or $x = 1$.

**Why do you have to check the solutions of a logarithmic equation?** When you condense logarithms you may accept numbers for which the original ones don't exist. Every logarithm in the first line must have a positive content.

**Can $2^x$ be equal to $-4$?** It can't, for any real $x$. A power of a positive base is always positive, so that value has to be discarded.

**Does the answer depend on whether you use $\ln$ or $\log$?** It doesn't. Changing the base multiplies both logarithms in the quotient by the same number, and it cancels.

## What to take away

For an unknown exponent, write both sides with the same base, or isolate the power and take logarithms. Sums of powers call for a change of variable, and only its positive values count. For logarithmic equations, condense to a single logarithm on each side and compare the contents. Check at the end that every logarithm of the original equation exists.
