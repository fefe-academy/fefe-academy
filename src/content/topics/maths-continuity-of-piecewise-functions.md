---
title: "Continuity of Piecewise Functions"
level: 4
subject: maths
unit: "D"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Match the pieces so that the graph has no jump. Classify the breaks, find the parameters, and use continuity to prove that a solution exists."
---
You heat ice from $-20$ °C. Its volume shrinks suddenly when it melts, and then the water follows a different law. A function that describes the process needs one formula for each phase, and at the border something may break. Checking whether two pieces fit together is one of the most common tasks in this subject, and it always follows the same three questions.

## When is a function continuous at a point?

$f$ is **continuous** at $a$ if these three hold:

1. $f(a)$ exists.
2. The limit at $a$ exists, so both sides agree.
3. They are equal: $\lim_{x \to a}f(x) = f(a)$.

In practice you calculate three numbers, $f(a)$, the limit from the left and the limit from the right, and compare them.

Polynomials, roots, exponentials, logarithms, sines and cosines are continuous wherever they exist. So for a piecewise function you have only two jobs: look inside each piece for forbidden points, and check the borders.

## How do you do it in a full example?

$$
f(x) = \begin{cases} \dfrac{1}{x + 1} & x < 0 \\ x^2 + 1 & 0 \leq x < 2 \\ 7 - x & x \geq 2 \end{cases}
$$

**Inside the pieces.** The first has a zero in its denominator at $-1$, and $-1$ is less than 0. There $f$ goes to infinity, so it isn't continuous. The others have no trouble.

**At $x = 0$.** From the left, $\frac{1}{0 + 1} = 1$. From the right, $0 + 1 = 1$. And $f(0) = 1$. It is continuous.

**At $x = 2$.** From the left, $4 + 1 = 5$. From the right, $7 - 2 = 5$. And $f(2) = 5$. It is continuous.

So $f$ is continuous for all real numbers except $-1$.

## Which kinds of discontinuity are there?

| Name | What happens | Example |
| --- | --- | --- |
| **Removable** | the limit exists, but $f(a)$ is missing or different | $\dfrac{x^2 - 1}{x - 1}$ at 1 |
| **Jump** | the one-sided limits are finite and different | a parking fee at one hour |
| **Infinite** | at least one side goes to infinity | $\dfrac{1}{x}$ at 0 |

A removable one can be repaired by giving the function the right value at that point. In the first example, define $f(1) = 2$ and the hole is filled. The others can't be repaired by changing one point.

## How do you find a parameter?

Set the pieces equal at the border. Each border gives one equation.

$$
g(x) = \begin{cases} x^2 + ax & x \leq 1 \\ bx + 3 & 1 < x < 3 \\ 2a + x & x \geq 3 \end{cases}
$$

At 1: $1 + a = b + 3$. At 3: $3b + 3 = 2a + 3$. The second gives $a = \frac{3b}{2}$. In the first, $1 + \frac{3b}{2} = b + 3$, so $b = 4$ and $a = 6$. Check at 1: $7 = 7$. At 3: $15 = 15$.

### What if a piece can't be evaluated at the border?

Then use a limit. Find $k$ so that

$$
h(x) = \begin{cases} \dfrac{\sin 4x}{x} & x \neq 0 \\ k & x = 0 \end{cases}
$$

is continuous. The limit at 0 is 4, so $k = 4$. For $\dfrac{\sqrt{x + 9} - 3}{x}$, the conjugate would give $\frac{1}{6}$.

## What does continuity guarantee?

If a graph has no breaks and passes from below the x-axis to above it, it must cross the axis. That obvious remark is **Bolzano's theorem**:

*If $f$ is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have opposite signs, there is at least one $c$ in $(a, b)$ with $f(c) = 0$.*

### How do you use it on an equation you can't solve?

Show that $e^x = 3 - x$ has a solution. Let $f(x) = e^x + x - 3$, which is continuous everywhere. $f(0) = -2$ and $f(1) = e - 2 = 0.72$. The signs are opposite, so there is a solution between 0 and 1.

Now cut the interval in half: $f(0.5) = -0.85$, so the solution is between 0.5 and 1. $f(0.75) = -0.13$, so it is between 0.75 and 1. Each step halves the uncertainty. After ten steps you know it to three decimals: 0.792. This method is called **bisection**, and computers use it because it never fails.

Continuity is essential. $\frac{1}{x}$ is negative at $-1$ and positive at 1, but it is never zero, because it breaks in between.

A close relative says that a continuous function on a closed interval takes every value between $f(a)$ and $f(b)$. If you were 50 cm tall at birth and are 170 cm tall now, at some moment you were exactly 100 cm tall.

## Your turn

**Which three numbers do you compare to decide if $f$ is continuous at a border?** The value of the function there, the limit from the left and the limit from the right. All three must be equal.

**What is a removable discontinuity?** It is a point where the limit exists but the function is not defined or has another value. Giving it the value of the limit repairs it.

**Do you have to worry about a zero of the denominator outside the interval of its piece?** You don't. That piece is never used there, so the point isn't among its inputs.

**Why is continuity necessary in Bolzano's theorem?** A function with a jump or an infinite break can go from negative to positive values without passing through zero.

**Does Bolzano's theorem tell you how many solutions there are?** It only guarantees at least one. To prove that there is a single one, you need to know, for example, that the function always increases.

## What to take away

For a piecewise function, look for forbidden points inside each piece and compare the value and the two one-sided limits at each border. Breaks can be removable, jumps or infinite. To find parameters, set the pieces equal at the borders. A continuous function that changes sign in an interval has a zero there, and halving the interval finds it as exactly as you want.
