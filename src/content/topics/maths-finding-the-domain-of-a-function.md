---
title: "Finding the Domain of a Function"
level: 4
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Where does a function exist? Combine the three forbidden operations, study signs, and solve the harder domains that come before every graph."
---
A function is a machine, and the **domain** is the list of materials it accepts. Before you calculate a limit, a derivative or a graph, you need that list. A graph drawn over points where the function doesn't exist is worse than no graph at all. The rules are few, and the skill lies in combining them.

## Which operations put conditions?

| Operation | Condition |
| --- | --- |
| $\dfrac{A}{B}$ | $B \neq 0$ |
| $\sqrt[n]{A}$ with $n$ even | $A \geq 0$ |
| $\ln A$, $\log A$ | $A > 0$ |
| $\sin^{-1} A$, $\cos^{-1} A$ | $-1 \leq A \leq 1$ |
| $\tan A$ | $A \neq \frac{\pi}{2} + \pi k$ |

Polynomials, exponentials, sines, cosines and odd roots accept everything, as long as their content exists.

Two conditions often join. In $\dfrac{1}{\sqrt{A}}$ and in $\dfrac{1}{\ln A}$ something under a restriction also sits in a denominator. The first needs $A > 0$. The second needs $A > 0$ and also $A \neq 1$, because $\ln 1 = 0$.

## How do you find the domain step by step?

1. Write one condition for each restricted operation, from the outside to the inside.
2. Solve each condition.
3. Take the **intersection**, the numbers that satisfy all of them.

**Example 1.** $f(x) = \dfrac{\sqrt{x + 5}}{x^2 - 4}$.

$x + 5 \geq 0$ gives $x \geq -5$. $x^2 - 4 \neq 0$ gives $x \neq \pm 2$. The domain is $[-5, -2) \cup (-2, 2) \cup (2, \infty)$.

**Example 2.** $f(x) = \ln(x^2 - x - 12)$.

$x^2 - x - 12 > 0$, so $(x - 4)(x + 3) > 0$. The domain is $(-\infty, -3) \cup (4, \infty)$.

**Example 3.** $f(x) = \sqrt{\dfrac{x + 1}{3 - x}}$.

The whole fraction must be zero or positive. The signs are $-$ up to $-1$, $+$ between $-1$ and 3, and $-$ after 3. The domain is $[-1, 3)$. Here you must **not** ask for $x + 1 \geq 0$ and $3 - x > 0$ separately, since two negatives would also give a positive quotient. In this example they happen to give the same answer, but with $\sqrt{\dfrac{x - 1}{x + 2}}$ they don't.

### When does splitting a root change the function?

$\sqrt{\dfrac{x - 1}{x + 2}}$ has the domain $(-\infty, -2) \cup [1, \infty)$, while $\dfrac{\sqrt{x - 1}}{\sqrt{x + 2}}$ has only $[1, \infty)$. At $x = -5$ the first gives $\sqrt{2}$, and the second doesn't exist. The two formulas agree only where both exist. The same happens with $\ln x^2$, which exists for all $x \neq 0$, and $2\ln x$, only for $x > 0$.

## What about functions inside functions?

In a **composition** $f(g(x))$, the inner function must exist, and its result must be acceptable to the outer one.

**Example 4.** $f(x) = \ln(\ln x)$. The outer logarithm needs $\ln x > 0$, so $x > 1$. The inner one needs $x > 0$, which is already guaranteed. The domain is $(1, \infty)$.

**Example 5.** $f(x) = \sqrt{1 - \log_2(x - 1)}$. The inner condition is $x > 1$. The outer one is $\log_2(x - 1) \leq 1$, so $x - 1 \leq 2$ and $x \leq 3$. The domain is $(1, 3]$.

**Example 6.** $f(x) = \dfrac{1}{e^x - 2}$. The denominator is zero when $e^x = 2$, so $x \neq \ln 2$. Exponentials often hide a forbidden point in a denominator, so solve the equation instead of assuming that "an exponential accepts everything".

## How do you treat a piecewise function?

Look at each piece only inside its own interval.

$$
f(x) = \begin{cases} \dfrac{1}{x + 3} & x < 0 \\ \dfrac{1}{x - 2} & x \geq 0 \\ \end{cases}
$$

The first piece fails at $-3$, which is inside its interval, so $-3$ is out. The second fails at 2, also inside. The domain is all the reals except $-3$ and 2. If the first piece were $\frac{1}{x - 5}$, there would be no problem with it, because 5 isn't among its inputs.

### And in a real problem?

The situation adds its own conditions. A rectangle has a perimeter of 40 m and a base $x$. Its area is $A(x) = x(20 - x)$. The formula accepts any number, but both sides must be positive, so the domain is $(0, 20)$. When you look for a maximum later, that interval will tell you which answers make sense.

## Your turn

**What is the domain of $\sqrt[3]{\frac{1}{x}}$?** All the real numbers except 0. A cube root accepts anything, so only the denominator puts a condition.

**Why does $\frac{1}{\sqrt{x - 4}}$ need $x > 4$ instead of $x \geq 4$?** At $x = 4$ the root is zero and it sits in a denominator, so that end has to be left out.

**What is the domain of $\ln|x|$?** All the real numbers except 0. The absolute value is positive for every other number, whatever its sign.

**Do $\ln(x^2)$ and $2\ln x$ have the same domain?** They don't. The first exists for every $x$ other than 0, and the second only for positive $x$. They are equal only where both exist.

**How do you combine several conditions on the domain?** All of them must hold at the same time, so you keep the intersection of their solutions.

## What to take away

Look for denominators, even roots and logarithms, write a condition for each and keep the numbers that satisfy all. Study the sign of a fraction as a whole, never the top and the bottom on their own. In a composition, the inner function must exist and the outer one must accept its result. In a real problem, the situation adds conditions of its own.
