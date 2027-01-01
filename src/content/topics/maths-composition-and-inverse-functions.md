---
title: "Composition and Inverse Functions"
level: 4
subject: maths
unit: "G"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Put one machine behind another, or run a machine backward. Learn to compose functions, to find the inverse, and to tell when there isn't any."
---
First you put on your socks, and then your shoes. In the evening, you take off the shoes first, and then the socks. Nobody has to explain that to you, and nobody has ever tried it the other way around for long. But in mathematics, people constantly want to take off the socks before the shoes. With functions, this small piece of wisdom has a name and a formula.

## One after another

$$
(g \circ f)(x) = g(f(x))
$$

Read it from the **inside**: first $f$, and then $g$. The one that's written closest to $x$ gets to work first.

![Two boxes one after another: x goes into f, comes out as f of x, goes into g and comes out as g of f of x. A bigger box around both is labeled g after f.](/figures/machinechain.svg)

**Example 1.** $f(x) = x^2$, $g(x) = x + 3$. $(g \circ f)(x) = x^2 + 3$. $(f \circ g)(x) = (x + 3)^2 = x^2 + 6x + 9$. They're different. For $x = 1$: 4 and 16.

**Example 2.** $f(x) = \frac{1}{x - 1}$ and $g(x) = \sqrt x$. $(f \circ g)(x) = \frac{1}{\sqrt x - 1}$: $x \ge 0$ and $x \ne 1$. $(g \circ f)(x) = \sqrt{\frac{1}{x - 1}}$: $x > 1$. The **domain**: $x$ has to be allowed into the first machine, and what comes out of it has to be allowed into the second.

**Example 3.** The composition can hide something: $f(x) = \sqrt x$, $g(x) = x^2$: $(g \circ f)(x) = x$, but only for $x \ge 0$. The simplified formula wouldn't tell you that anymore.

**Example 4.** Take it apart: $h(x) = \sqrt{\sin(3x)}$: first times 3, then the sine, then the root. $h = k \circ g \circ f$. For the chain rule, you'll have to do this in your head, all the time.

| $x$ | $f(x)$ | $g(x)$ |
| --- | --- | --- |
| 1 | 3 | 2 |
| 2 | 1 | 3 |
| 3 | 2 | 1 |

**Example 5.** From the table: $(g \circ f)(1) = g(3) = 1$. $(f \circ g)(1) = f(2) = 1$. $(f \circ f)(2) = f(1) = 3$. You don't even need a formula.

## Backward

The **inverse** $f^{-1}$ undoes what $f$ does: $f(a) = b \Leftrightarrow f^{-1}(b) = a$.

$$
f^{-1}(f(x)) = x \qquad f(f^{-1}(x)) = x
$$

And careful: $f^{-1}(x)$ isn't $\frac{1}{f(x)}$.

**The recipe**: write $y = f(x)$, solve for $x$, and swap the letters.

**Example 6.** $f(x) = 3x - 5$: $x = \frac{y + 5}{3}$: $f^{-1}(x) = \frac{x + 5}{3}$. First times 3, then minus 5. Backward, first plus 5, then divided by 3. Shoes, socks.

**Example 7.** $f(x) = \frac{2x + 1}{x - 3}$: $y(x - 3) = 2x + 1$: $x(y - 2) = 3y + 1$: $f^{-1}(x) = \frac{3x + 1}{x - 2}$. Check: $f(4) = 9$, $f^{-1}(9) = \frac{28}{7} = 4$.

**Example 8.** $f(x) = 2e^{x} - 6$: $e^x = \frac{y + 6}{2}$: $f^{-1}(x) = \ln\frac{x + 6}{2}$, with $x > -6$. The domain of the inverse is the **range** of the function, and the other way around.

## Is there always one?

Only if no value is reached twice. Then $f$ is called **one-to-one**. In a graph: no **horizontal** line meets it more than once.

**Example 9.** $f(x) = x^2$: $f(3) = f(-3) = 9$. Where should 9 go back to? There's no inverse. But if you only allow $x \ge 0$, there is: $\sqrt x$. That's where the root comes from, and why it's never negative.

**Example 10.** $f(x) = x^2 - 4x + 1$ for $x \ge 2$: $y = (x - 2)^2 - 3$: $x = 2 + \sqrt{y + 3}$: $f^{-1}(x) = 2 + \sqrt{x + 3}$. If you'd taken $x \le 2$, it would be $2 - \sqrt{x + 3}$.

A function that only increases, or only decreases, is always one-to-one.

## The mirror

If $(a, b)$ is on the graph of $f$, then $(b, a)$ is on that of $f^{-1}$. So you get one graph from the other by reflecting at the diagonal $y = x$.

![The graph of the exponential function and of the logarithm, mirror images of each other at the diagonal y equals x.](/figures/mirrorinv.svg)

**Example 11.** Where does $f(x) = \frac 13x^3$ (for $x \ge 0$) meet its inverse? For an increasing function, only on the diagonal: $\frac 13x^3 = x$: $x = 0$ or $\sqrt 3$.

**Example 12.** $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$. From Celsius to Fahrenheit: times 1.8, then plus 32. Back: minus 32, then divided by 1.8. The order turns around, just as with your shoes.

**Example 13.** A store takes 20% off and then another 10 dollars. $r(x) = 0.8x$, $s(x) = x - 10$. First the percentage: $s(r(x)) = 0.8x - 10$. First the 10 dollars: $r(s(x)) = 0.8x - 8$. For a jacket of 100 dollars, that's 70 or 72. The order's worth 2 dollars, and the store knows it.

So whenever somebody gives you two discounts, two rules or two steps, ask which one comes first.

## Your turn

**What does $(g \circ f)(x)$ mean?** $g(f(x))$: first $f$, then $g$.

**$f(x) = 2x$, $g(x) = x + 1$. What's $(f \circ g)(3)$?** $f(4) = 8$.

**What's the inverse of $f(x) = x - 7$?** $f^{-1}(x) = x + 7$.

**When does a function have an inverse?** When no value is reached twice.

**How do you get the graph of the inverse?** Reflect the graph at the line $y = x$.

## What to take away

In a composition, the inner function works first. The inverse runs the film backward: solve for x, swap the letters, and undo the last step first. It only exists if no value is reached twice.
