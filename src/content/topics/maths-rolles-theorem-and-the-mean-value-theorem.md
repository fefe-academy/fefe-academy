---
title: "Rolle's Theorem and the Mean Value Theorem"
level: 5
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Somewhere along the trip, your speed was exactly your average speed. A simple idea about tangents and secants that supports most of calculus."
---
You enter a toll road at 10:00 and leave it at 11:00, 140 km farther on. The limit is 120 km/h. Can the police fine you without having measured your speed even once? They can. Your average was 140 km/h, and at some instant your speedometer showed exactly that number. A theorem guarantees it, and in several countries there are speed cameras that work that way.

## What does Rolle's theorem say?

*If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, and $f(a) = f(b)$, there is a $c \in (a, b)$ with $f'(c) = 0$.*

If you leave home and return, at some moment you turned around. If the graph starts and ends at the same height, somewhere the tangent is horizontal.

**Why is it true?** A continuous function on a closed interval has a maximum and a minimum. If both are at the ends, which have the same height, the function is constant and its derivative is zero everywhere. Otherwise one of them is inside, and there the derivative is zero.

### Do all three hypotheses matter?

Yes. $|x|$ on $[-1, 1]$ has equal ends, but no horizontal tangent, because it isn't differentiable at 0. Always check them before you conclude anything.

## What does the mean value theorem say?

*If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there is a $c \in (a, b)$ with*

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

The fraction is the average rate of change, the slope of the secant. The theorem says that at some point the tangent is **parallel to the secant**. Rolle's theorem is the special case in which the secant is horizontal. The result is also named after Lagrange.

![A curve between two points, the secant that joins them, and a tangent parallel to the secant at a point c between them.](/figures/mean-value.svg)

## How do you find the point?

**Example.** Check the theorem for $f(x) = x^3 - 3x + 1$ on $[0, 3]$ and find $c$.

1. It is a polynomial, so it is continuous and differentiable everywhere.
2. Average: $\dfrac{f(3) - f(0)}{3} = \dfrac{19 - 1}{3} = 6$.
3. $f'(c) = 3c^2 - 3 = 6$, so $c^2 = 3$ and $c = \pm\sqrt{3}$.
4. Only $c = \sqrt{3} = 1.73$ lies in $(0, 3)$.

Don't give a value of $c$ outside the interval. The theorem speaks only about what happens inside.

### What if there is a parameter?

First make the hypotheses true. For $f(x) = \begin{cases} x^2 + ax & x \leq 2 \\ bx - 2 & x > 2 \end{cases}$ on $[0, 4]$, continuity needs $4 + 2a = 2b - 2$, and differentiability needs $4 + a = b$. Then $4 + 2a = 8 + 2a - 2$, so $4 = 6$. It is impossible: no choice of $a$ and $b$ satisfies the hypotheses, and the theorem can't be applied. If the second piece were $bx - 4$, then $b = a + 4$ would be enough.

## What is it good for?

### To count roots

If a function has two roots, by Rolle's theorem its derivative has a zero between them. So a function has **at most one more root than its derivative**.

Prove that $x^3 + 5x - 1 = 0$ has a single real root. By Bolzano there is one between 0 and 1. If there were two, the derivative would vanish between them. But $f'(x) = 3x^2 + 5$ is never zero. So there is only one.

### To prove inequalities

Prove that $\ln(1 + x) < x$ for all $x > 0$. Apply the theorem to $f(t) = \ln(1 + t)$ on $[0, x]$:

$$
\frac{\ln(1 + x) - 0}{x} = \frac{1}{1 + c} < 1
$$

because $c > 0$. Multiply by $x$, which is positive, and it's done.

### To support what you already use

Why does $f' > 0$ mean that a function increases? Take any two points $x_1 < x_2$. By the theorem, $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$, a product of two positive numbers. So $f(x_2) > f(x_1)$. In the same way, if $f' = 0$ on an interval, the function is constant there. And two functions with the same derivative differ by a constant. That is the reason for the $+C$ in every integral.

### To estimate an error

How much can $\sqrt{x}$ change between 100 and 103? $\sqrt{103} - 10 = \dfrac{3}{2\sqrt{c}}$ with $c > 100$, so it is less than $\dfrac{3}{20} = 0.15$. The real value is 0.1489.

## Your turn

**What are the three hypotheses of Rolle's theorem?** The function is continuous on the closed interval, differentiable inside it, and has the same value at both ends.

**What does the mean value theorem mean on a graph?** At some inner point, the tangent is parallel to the secant that joins the two ends.

**Why can't Rolle's theorem be applied to $|x|$ on $[-2, 2]$?** The function isn't differentiable at 0, which lies inside the interval. In fact, its derivative is never zero.

**If $f'$ has two zeros, how many can $f$ have at most?** Three. Between each pair of roots of $f$ there must be a zero of $f'$, so $f$ has at most one more.

**What can you say about two functions with the same derivative on an interval?** Their difference has a zero derivative, so it is constant. One graph is the other one moved up or down.

## What to take away

Rolle's theorem gives a horizontal tangent between two points at the same height, and the mean value theorem gives a tangent parallel to the secant. Check continuity on the closed interval and differentiability inside before you use either. They serve to limit the number of roots, to prove inequalities, and to explain why the sign of the derivative decides whether a function grows.
