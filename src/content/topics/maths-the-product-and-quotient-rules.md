---
title: "The Product and Quotient Rules"
level: 4
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The derivative of a product isn't the product of the derivatives. Learn the two rules, the table of basic derivatives, and how to simplify what comes out."
---
A farm sells $x$ kg of apples a day at a price that changes with time. The income is price times quantity. If the price rises by 2% and the quantity rises by 3%, the income doesn't rise by 6%. It rises by about 5%, because each change acts on the other quantity. That is the whole idea of the product rule, and you have just used it without a single formula.

## Which derivatives do you need to know by heart?

| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
| --- | --- | --- | --- |
| $k$ | 0 | $e^x$ | $e^x$ |
| $x^n$ | $nx^{n-1}$ | $a^x$ | $a^x\ln a$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $\ln x$ | $\dfrac{1}{x}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $\sin x$ | $\cos x$ |
| $\tan x$ | $\dfrac{1}{\cos^2 x}$ | $\cos x$ | $-\sin x$ |

Sums and constants give no trouble: $(5x^3 - 2\sin x)' = 15x^2 - 2\cos x$. Before you use any rule, rewrite roots and fractions as powers. $\dfrac{3}{x^2}$ is $3x^{-2}$, and its derivative is $-6x^{-3} = -\dfrac{6}{x^3}$.

## How do you differentiate a product?

$$
(fg)' = f'g + fg'
$$

Differentiate the first and leave the second alone, and then the other way around.

Try it with $x^2 \times x^3 = x^5$, whose derivative is $5x^4$. The rule gives $2x \times x^3 + x^2 \times 3x^2 = 5x^4$. The product of the derivatives would give $2x \times 3x^2 = 6x^3$, which is false.

### Why does it have two terms?

Think of $fg$ as the area of a rectangle with sides $f$ and $g$. If both sides grow a little, you gain a strip along one side, $g$ times the growth of $f$, and a strip along the other, $f$ times the growth of $g$. The small square in the corner is so tiny that it disappears in the limit.

**Example.** $f(x) = x^2 e^x$:

$$
f'(x) = 2xe^x + x^2e^x = xe^x(2 + x)
$$

Take out the common factor at once. You will soon need to know where a derivative is zero, and a factored form shows it: at 0 and at $-2$.

## How do you differentiate a quotient?

$$
\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}
$$

The minus sign makes the order important. Start with the derivative of the **top**.

**Example.** $f(x) = \dfrac{3x - 1}{x^2 + 2}$:

$$
f'(x) = \frac{3(x^2 + 2) - (3x - 1)(2x)}{(x^2 + 2)^2} = \frac{3x^2 + 6 - 6x^2 + 2x}{(x^2 + 2)^2} = \frac{-3x^2 + 2x + 6}{(x^2 + 2)^2}
$$

Expand the numerator and leave the denominator as a square. You will use the derivative to find where it is zero and which sign it has. A square is never negative, so all the information is in the numerator, and expanding the bottom would only hide it.

Put parentheses around $(3x - 1)(2x)$, since the minus sign acts on all of it.

### Where does the derivative of the tangent come from?

$$
\left(\frac{\sin x}{\cos x}\right)' = \frac{\cos x\cos x - \sin x(-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x}
$$

The product rule explains the farm at the start too. If the price $p$ and the quantity $q$ both depend on time, the income changes at the rate $p'q + pq'$: the effect of the new price on what you already sell, and the effect of the extra kilograms at the price you already had.

### When should you avoid the quotient rule?

If the denominator is a number, it is just a constant: $\left(\dfrac{x^4 + x}{6}\right)' = \dfrac{4x^3 + 1}{6}$. If the denominator is a single power, divide first: $\dfrac{x^3 - 4x + 2}{x} = x^2 - 4 + 2x^{-1}$, and its derivative is $2x - \dfrac{2}{x^2}$. Two lines instead of five.

## How do you combine the rules?

For $f(x) = \dfrac{x\ln x}{x + 1}$, the top is a product. Its derivative is $\ln x + 1$. Then

$$
f'(x) = \frac{(\ln x + 1)(x + 1) - x\ln x}{(x + 1)^2} = \frac{\ln x + x + 1}{(x + 1)^2}
$$

The terms with $x\ln x$ have canceled. When you differentiate a quotient, something usually simplifies, so look for it before you go on.

## Your turn

**What is the derivative of $x\sin x$?** One factor at a time: $1 \times \sin x + x\cos x = \sin x + x\cos x$.

**How can you see quickly that $(fg)' = f'g'$ must be false?** Try $f = g = x$. The product is $x^2$, with derivative $2x$, while $f'g' = 1$.

**Which term comes first in the numerator of the quotient rule?** The derivative of the top times the bottom. If you swap the two terms, the result has the wrong sign.

**Do you need the quotient rule for $\frac{x^2 + 3x}{7}$?** You don't. Dividing by 7 is multiplying by a constant, so the derivative is $\frac{2x + 3}{7}$.

**What is special about the function $e^x$?** It is equal to its own derivative, so at every point the slope of its graph is the same as its height.

## What to take away

In a product, differentiate one factor at a time and add: $f'g + fg'$. In a quotient, the numerator is $f'g - fg'$ in that order, over the square of the bottom. Rewrite roots and simple fractions as powers before you begin, and factor the result at the end, because you will want to know where it is zero.
