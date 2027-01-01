---
title: "Domain and Range from a Graph"
level: 2
subject: maths
unit: "H"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Which x may you put in, and which y can come out? Read the domain and the range from a graph, a formula and a story."
---
A vending machine has buttons from 1 to 20. Press 7, and a bag of nuts falls out. Press 25? You can't, there's no such button. Every function is a machine like that. There's a list of things you may put in, and there's a list of things that can come out. Before you ask what a function does, it's worth asking which buttons it has.

## The two lists

- The **domain** is the set of all $x$ that you may put in.
- The **range** is the set of all $y$ that really come out.

On a graph, you can see both of them as shadows. Shine a light from above, and the shadow of the curve on the x-axis is the domain. Shine it from the side, and the shadow on the y-axis is the range.

![A curve above the axes, starting at a filled point at x equals 1 and ending at an open point at x equals 7. Its shadow on the x axis runs from 1 to 7, and its shadow on the y axis from 2 to 6.](/figures/shadows.svg)

**Example 1.** The curve in the picture starts at $x = 1$ with a filled dot and ends at $x = 7$ with an open one. Filled means the point belongs to it, and open means it doesn't. So the domain is $[1, 7)$. The lowest point is at height 2 and the highest at height 6, and both are reached. So the range is $[2, 6]$.

Notice that the range isn't simply "from the left end to the right end". You have to look for the very lowest and the very highest place, and these may be somewhere in the middle.

## From a formula

If you've only got a formula, put in whatever works. There are two typical things that don't work, and you know both of them.

1. **Dividing by zero.** $f(x) = \dfrac{6}{x - 2}$. What's in the basement mustn't be zero, so $x \ne 2$. The domain is all the numbers except 2.
2. **The root of a negative number.** $g(x) = \sqrt{x - 3}$. What's under the root has to be zero or more: $x \geq 3$, so the domain is $[3, \infty)$.

**Example 2.** $h(x) = x^2 + 1$. You can square anything, so the domain is $\mathbb{R}$, all real numbers. But what comes out? A square's never negative, so $h(x)$ is never less than 1. The range is $[1, \infty)$.

**Example 3.** $k(x) = \sqrt{10 - 2x}$. $10 - 2x \geq 0$ gives $x \leq 5$. The domain is $(-\infty, 5]$, and the range is $[0, \infty)$, because a root never comes out negative.

**Example 4.** $m(x) = \dfrac{1}{x^2 - 9}$. The basement's zero when $x^2 = 9$. So both 3 **and** $-3$ are out. The second one's easy to forget.

## From a story

Here the formula might allow something, and the world doesn't.

**Example 5.** A candle's 20 cm high, and it burns down 2.5 cm an hour: $h(t) = 20 - 2.5t$. You could put $t = 100$ into that, and you'd get a candle of $-230$ cm. But the candle's gone after 8 hours. So the domain is $[0, 8]$, and the range is $[0, 20]$.

**Example 6.** A rectangle has the perimeter 24 cm, and one side is $x$. Its area is $A(x) = x(12 - x)$. Since both sides have to be positive, the domain is $(0, 12)$. What's the largest area? You'll find it in the middle, at $x = 6$: 36 cm². So the range is $(0, 36]$.

**Example 7.** In a parking garage, the price depends on the number of hours that you've started. You can put in every time from 0 to 24 hours, but only a few prices come out: \$2, \$4, \$6 and so on. Here the domain is an interval, and the range is a list of single numbers.

## Is it a function at all?

For each $x$ in the domain, there may be **only one** $y$. On the graph, that means a vertical line meets the curve at most once. A circle isn't the graph of a function, because there are two points above each other. A temperature curve is one, since at 3 o'clock the thermometer shows only one temperature. The other direction is fine, however. The same temperature may come back five times a day.

## Zeros and the y-intercept

Two more things that you read from a graph at once. Where does the curve cut the y-axis? That's $f(0)$, and there's at most one such point. Where does it cut the x-axis? Those are the **zeros**, where $f(x) = 0$, and there can be many.

**Example 8.** $f(x) = x^2 - 2x - 8$. $f(0) = -8$. The zeros come from $x^2 - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$: $x = 4$ and $x = -2$.

## Your turn

**What's the domain of a function?** All the x-values that you may put in.

**What's the domain of the square root of x − 5?** All x with x ≥ 5, because there mustn't be anything negative under the root.

**Which x is missing in 3/(x + 4)?** x = −4. There, you'd divide by zero.

**What does an open dot at the end of a curve mean?** That point doesn't belong to the graph, so its x isn't in the domain.

**How do you find the range on a graph?** Look at the curve's shadow on the y-axis, from the lowest point to the highest.

## What to take away

The domain is what may go in, and the range is what comes out: the shadows of the graph on the two axes. No dividing by zero, no roots of negative numbers, and in a story, only what makes sense.
