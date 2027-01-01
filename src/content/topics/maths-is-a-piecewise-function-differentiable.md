---
title: "Is a Piecewise Function Differentiable?"
level: 5
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A graph can be unbroken and still have a corner. Check continuity first, then the slopes on both sides, and find the parameters that make a smooth join."
---
A railway line goes straight and then curves. If the two pieces only touched, with an angle between them, the train would derail. They must have the same height **and** the same direction where they meet. Engineers join tracks, roads and roller coasters under that condition, and so will you.

## What does it mean to be differentiable at a point?

That the derivative exists there, so the graph has a single tangent that isn't vertical. As with limits, there are two sides:

$$
f'(a^-) = \lim_{h \to 0^-}\frac{f(a + h) - f(a)}{h} \qquad\qquad f'(a^+) = \lim_{h \to 0^+}\frac{f(a + h) - f(a)}{h}
$$

$f$ is **differentiable** at $a$ if both exist and are equal.

### How are continuity and differentiability related?

$$
\text{differentiable} \Rightarrow \text{continuous}
$$

The arrow goes only one way. $|x|$ is continuous at 0, and it isn't differentiable there. But if a function isn't continuous, there is no need to look at the derivative. It can't exist.

## What is the procedure?

1. Study the **continuity** at the border. If it fails, stop: the function isn't differentiable.
2. Differentiate each piece in its **open** interval.
3. Compare the one-sided derivatives at the border.

**Example.**

$$
f(x) = \begin{cases} x^2 - 2x + 3 & x \leq 1 \\ \ln x + 2 & x > 1 \end{cases}
$$

**Continuity at 1.** On the left $1 - 2 + 3 = 2$, on the right $0 + 2 = 2$. It is continuous.

**Derivatives.** $f'(x) = \begin{cases} 2x - 2 & x < 1 \\ \frac{1}{x} & x > 1 \end{cases}$

Write $<$ and $>$ here, and never $\leq$, because you don't know yet whether the derivative exists at 1.

**At the border.** $f'(1^-) = 0$ and $f'(1^+) = 1$. They are different. The function has a **corner** at $x = 1$, and it isn't differentiable there.

## What do the points without a derivative look like?

- **Corner:** two different finite slopes, as in $|x|$.
- **Cusp or vertical tangent:** the slope goes to infinity. $\sqrt[3]{x}$ has a vertical tangent at 0, since its derivative is $\dfrac{1}{3\sqrt[3]{x^2}}$.
- **Break:** the function isn't continuous.

![Three graphs without a derivative at a point: a corner, a vertical tangent and a jump.](/figures/not-differentiable.svg)

## How do you find two parameters?

Continuity gives one equation and differentiability another.

$$
g(x) = \begin{cases} ax^2 + bx + 1 & x < 2 \\ 3x - b & x \geq 2 \end{cases}
$$

**Continuity:** $4a + 2b + 1 = 6 - b$, so $4a + 3b = 5$.

**Slopes:** $g'(x) = 2ax + b$ on the left and 3 on the right, so $4a + b = 3$.

Subtract: $2b = 2$, so $b = 1$ and $a = \frac{1}{2}$. Both pieces reach 5 with a slope of 3.

Always write both equations. If you use only the slopes, you may join two parallel tracks that never touch.

## How do you treat an absolute value?

Write it as a piecewise function first. For $f(x) = |x^2 - 4x|$, the content is negative between 0 and 4:

$$
f(x) = \begin{cases} x^2 - 4x & x \leq 0 \text{ or } x \geq 4 \\ -x^2 + 4x & 0 < x < 4 \end{cases}
$$

At 0, the slopes are $-4$ and 4. At 4, they are $-4$ and 4 as well. There are two corners. In general, $|g(x)|$ has a corner wherever $g$ crosses the axis with a slope that isn't zero. If $g$ only touches it, as $(x - 3)^2$ does, there is no corner.

A product can hide the corner. $x|x|$ is $-x^2$ for negative $x$ and $x^2$ for positive $x$, with both slopes equal to 0 at the origin. It is differentiable everywhere.

### Can you always substitute in the derivative of each piece?

If the function is continuous at $a$ and the derivative of the piece has a limit there, yes. The formula of each piece tells you the one-sided derivative. When the derivative has no limit, return to the definition. The classic case is $f(x) = x^2\sin\frac{1}{x}$ with $f(0) = 0$. For $x \neq 0$, the derivative contains $-\cos\frac{1}{x}$, which oscillates without end. But the definition gives

$$
f'(0) = \lim_{h \to 0}\frac{h^2\sin\frac{1}{h}}{h} = \lim_{h \to 0}h\sin\frac{1}{h} = 0
$$

because $h$ goes to zero and the sine stays between $-1$ and 1. The derivative exists.

## Your turn

**Can a function be differentiable at a point where it isn't continuous?** It can't. Having a derivative implies continuity, so a break in the graph rules it out at once.

**What does the graph look like where the one-sided derivatives are finite and different?** It has a corner. The curve arrives with one slope and leaves with another.

**How many equations do you need to join two pieces smoothly at one point?** Two. One makes the heights equal and the other makes the slopes equal.

**Where is $|2x - 6|$ not differentiable?** At $x = 3$, where the content is zero and changes its sign with a slope of 2. The slopes there are $-2$ and 2.

**Why do you study the derivative in open intervals first?** At the border you don't know yet whether the derivative exists, so the formulas are valid only inside each piece.

## What to take away

Check continuity first, because without it there is no derivative. Then differentiate each piece in its open interval and compare the slopes at the border. If they are different, the graph has a corner. To find parameters, use one equation for the heights and another for the slopes. Write absolute values as piecewise functions before you begin.
