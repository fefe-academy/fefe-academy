---
title: "Continuity and Bolzano's Theorem"
level: 5
subject: maths
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Prove that an equation has a solution, or exactly one, without solving it. Continuity does the first job and the derivative the second."
---
At this moment there are two points on the Earth's equator, exactly opposite each other, with the same temperature. You don't know where they are, and nobody has measured them, but they exist. It isn't a matter of climate. It is a theorem, and you can prove it in five lines at the end of this lesson. The key is that temperature is **continuous**.

## Which theorems does continuity give?

Let $f$ be continuous on a **closed** interval $[a, b]$.

| Theorem | Conclusion |
| --- | --- |
| **Bolzano** | if $f(a)$ and $f(b)$ have opposite signs, there is a $c \in (a, b)$ with $f(c) = 0$ |
| **Intermediate value** | $f$ takes every value between $f(a)$ and $f(b)$ |
| **Weierstrass** | $f$ reaches an absolute maximum and an absolute minimum in $[a, b]$ |

The three say something **exists**. None of them says where.

### Why must the interval be closed and the function continuous?

$f(x) = \frac{1}{x}$ is continuous on $(0, 1]$, an interval that isn't closed, and it has no maximum. And if you define $f(x) = -1$ for $x < 0$ and $f(x) = 1$ for $x \geq 0$, it changes sign without ever being zero. Remove one hypothesis and the conclusion may fall.

## How do you write a proof with Bolzano?

Four sentences are enough: define the function, say why it is continuous, show the change of sign, conclude.

**Example.** Prove that $\cos x = x$ has a solution in $(0, 1)$.

1. Let $f(x) = \cos x - x$.
2. It is continuous for all real numbers, since it is the difference of two continuous functions. So it is continuous on $[0, 1]$.
3. $f(0) = 1 > 0$ and $f(1) = \cos 1 - 1 = -0.46 < 0$. The signs are opposite.
4. By Bolzano's theorem, there is a $c \in (0, 1)$ with $f(c) = 0$, which means $\cos c = c$.

Set your calculator to radians, press any number and then the cosine key again and again. You will see that solution appear: 0.739.

### What if they don't give you the interval?

Look for it. For $x^5 + x - 7 = 0$, try easy numbers: $f(1) = -5$ and $f(2) = 27$. The interval is $(1, 2)$. If the function goes to $-\infty$ on one side and to $+\infty$ on the other, there is always one, and that is why every polynomial of odd degree has at least one real root.

## How do you prove that there is only one?

Existence comes from Bolzano. **Uniqueness** comes from the derivative. If $f' > 0$ on the whole interval, $f$ always increases, and it can cross the axis only once.

**Example.** $x^5 + x - 7 = 0$ has exactly one real solution, because $f'(x) = 5x^4 + 1$ is always positive.

### And if the derivative changes sign?

Then count the crossings with the extremes. How many solutions does $x^3 - 6x^2 + 9x - 2 = 0$ have? $f'(x) = 3(x - 1)(x - 3)$. There is a maximum at 1 with $f(1) = 2$, and a minimum at 3 with $f(3) = -2$. So $f$ climbs from $-\infty$ to 2, crossing once, falls to $-2$, crossing again, and climbs to $+\infty$, crossing a third time. There are exactly three.

## How do you find the solution with the precision you want?

Use **bisection**. Cut the interval in half and keep the half where the sign changes.

For $x^5 + x - 7 = 0$ in $[1, 2]$:

| Interval | Middle | $f$(middle) |
| --- | --- | --- |
| $[1, 2]$ | 1.5 | $+2.09$ |
| $[1, 1.5]$ | 1.25 | $-2.70$ |
| $[1.25, 1.5]$ | 1.375 | $-0.71$ |
| $[1.375, 1.5]$ | 1.4375 | $+0.58$ |

The solution lies between 1.375 and 1.4375. After $n$ steps the error is less than $\dfrac{b - a}{2^n}$. For an error below 0.001 you need $2^n > 1{,}000$, so 10 steps.

## How do two curves meet?

Two graphs cross where $f(x) = g(x)$. Define $h = f - g$ and apply Bolzano to $h$. Prove that $y = \ln x$ and $y = 3 - x$ cross at one point. $h(x) = \ln x + x - 3$ is continuous for $x > 0$, with $h(2) = -0.31$ and $h(3) = 1.10$. Its derivative, $\frac{1}{x} + 1$, is positive for all $x > 0$. So they cross exactly once, between 2 and 3.

Now for the equator. Let $T(\theta)$ be the temperature at the angle $\theta$, and define $f(\theta) = T(\theta) - T(\theta + \pi)$, the difference between opposite points. It is continuous. $f(0) = T(0) - T(\pi)$ and $f(\pi) = T(\pi) - T(2\pi) = T(\pi) - T(0)$. They are opposite numbers. If they are zero, you have your two points. If not, Bolzano gives an angle where $f$ is zero.

## Your turn

**What are the two hypotheses of Bolzano's theorem?** The function must be continuous on the closed interval, and its values at the two ends must have opposite signs.

**Does Bolzano's theorem tell you that there is only one zero?** It guarantees at least one. For uniqueness you need something more, such as a derivative with a constant sign.

**If $f(a)$ and $f(b)$ have the same sign, does $f$ have no zeros in between?** You can't conclude anything. The function might cross twice, or touch the axis, or never reach it.

**How do you use the theorem to show that two graphs cross?** Apply it to the difference of the two functions. Where the difference is zero, the graphs have the same height.

**How many bisection steps reduce the error of an interval of length 1 to less than 0.01?** You need $2^n > 100$, so 7 steps, since $2^7 = 128$.

## What to take away

A continuous function on a closed interval takes all the values between those of its ends, and it reaches a maximum and a minimum. To prove that an equation has a solution, define the function, state that it is continuous and find a change of sign. To prove that there is only one, show that the derivative doesn't change its sign. Halving the interval finds the solution with any precision.
