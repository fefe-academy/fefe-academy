---
title: "Limits at a Point"
level: 4
subject: maths
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Substitute first. If you get zero over zero, factor, multiply by the conjugate or compare infinitely small quantities, and the true value comes out."
---
What is the value of $\dfrac{x^2 - 9}{x - 3}$ at $x = 3$? There is none, because the denominator is zero. But at 2.99 it is 5.99, and at 3.01 it is 6.01. The function is clearly heading for 6. The **limit** says where a function is heading, whether or not it ever arrives.

## What do you do first?

Substitute. If the result is an ordinary number, that is the limit, for every function you can draw without lifting the pencil.

$$
\lim_{x \to 2}\frac{x^2 + 1}{x + 3} = \frac{5}{5} = 1
$$

If it isn't, the kind of trouble tells you what to do.

| You get | It means | What to do |
| --- | --- | --- |
| $\dfrac{k}{0}$ with $k \neq 0$ | the function grows without limit | study the sign on each side |
| $\dfrac{0}{0}$ | undecided | transform the expression |

$\frac{0}{0}$ is an **indeterminate form**. It isn't zero, or one, or infinity. It means "you don't know yet".

## How do you solve zero over zero?

### With polynomials, factor

If both are zero at $x = a$, both contain the factor $x - a$. Cancel it:

$$
\lim_{x \to 2}\frac{x^3 - 3x^2 + 4}{x^2 - 4x + 4} = \lim_{x \to 2}\frac{(x + 1)(x - 2)^2}{(x - 2)^2} = \lim_{x \to 2}(x + 1) = 3
$$

You may cancel because $x$ approaches 2 without being 2, so $x - 2$ is never zero.

### With roots, multiply by the conjugate

$$
\lim_{x \to 5}\frac{\sqrt{x + 4} - 3}{x - 5} = \lim_{x \to 5}\frac{(x + 4) - 9}{(x - 5)(\sqrt{x + 4} + 3)} = \lim_{x \to 5}\frac{1}{\sqrt{x + 4} + 3} = \frac{1}{6}
$$

Don't expand the denominator. The factor $x - 5$ has to stay visible so that you can cancel it.

### With sines, use the famous limit

$$
\lim_{x \to 0}\frac{\sin x}{x} = 1 \qquad (x \text{ in radians})
$$

For a small angle, the arc and its height are almost the same. At $x = 0.1$ rad the quotient is already 0.998. So $\sin 5x$ behaves like $5x$, and

$$
\lim_{x \to 0}\frac{\sin 5x}{2x} = \frac{5}{2}
$$

## What does a number over zero mean?

In $\lim_{x \to 1}\dfrac{x + 2}{x - 1}$ you get $\frac{3}{0}$. The result is huge, but with which sign? Look at each side.

- From the right, $x = 1.01$: $\frac{3.01}{0.01} = 301$. It goes to $+\infty$.
- From the left, $x = 0.99$: $\frac{2.99}{-0.01} = -299$. It goes to $-\infty$.

These are the **one-sided limits**, written $x \to 1^+$ and $x \to 1^-$. They are different, so the limit at 1 doesn't exist. If the denominator were $(x - 1)^2$, both sides would go to $+\infty$.

A limit exists only if both one-sided limits exist and are equal:

$$
\lim_{x \to a}f(x) = L \iff \lim_{x \to a^-}f(x) = \lim_{x \to a^+}f(x) = L
$$

### When do you need to look at both sides?

Always in three situations: a denominator that becomes zero, the border between two pieces, and an absolute value whose content changes sign. For $\lim_{x \to 0}\dfrac{|x|}{x}$, the right side gives 1 and the left gives $-1$, so there is no limit.

## Can you join these tools?

$$
\lim_{x \to 1}\left(\frac{1}{x - 1} - \frac{2}{x^2 - 1}\right)
$$

Each fraction goes to infinity, so this is another indeterminate form, $\infty - \infty$. Make it a single fraction:

$$
\frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1} \ \rightarrow \ \frac{1}{2}
$$

Two infinite quantities have canceled and left one half. That is why infinity isn't a number and "infinity minus infinity" isn't zero.

## Your turn

**What is the first thing to do with any limit at a point?** Substitute the value. If you get an ordinary number, you have finished, and if you don't, the form you get tells you how to continue.

**Why does $\frac{0}{0}$ not mean that the limit is zero?** Top and bottom both shrink, and the limit depends on which one shrinks faster. The result can be any number, or infinity.

**What does it mean that $\lim_{x \to 4}f(x) = 7$ if $f(4) = 2$?** The function approaches 7 from both sides, but at the point itself it takes another value. The limit doesn't look at the point, only at its surroundings.

**How do you calculate $\lim_{x \to 0}\frac{\sin 3x}{x}$?** Near zero $\sin 3x$ behaves like $3x$, so the quotient approaches 3.

**When does the limit at a point not exist?** When the one-sided limits are different, or when the function keeps oscillating without settling. If both sides go to the same infinity, we say that the limit is infinite.

## What to take away

Substitute first. With $\frac{0}{0}$, cancel the hidden common factor by factoring, multiplying by the conjugate, or using that $\sin x$ behaves like $x$. With a number over zero, study the sign on each side. The limit exists when both sides agree, and it says where the function is heading, even if it isn't defined there.
