---
title: "Concavity and Inflection Points"
level: 5
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The second derivative tells you how a curve bends. Learn where bad news begins to improve, where growth starts to slow, and how to find those points."
---
"Inflation fell this month." Does that mean that prices went down? It doesn't. Prices are still rising, but more slowly. The first derivative is positive and the second one is negative. A lot of news is about second derivatives, and a lot of people read it as if it were about the first. This lesson gives you both eyes.

## What does concavity mean?

A graph is **concave up** on an interval if it bends like a cup. The slope is growing, and each tangent lies below the curve. It is **concave down** if it bends like a cap. The slope is decreasing, and each tangent lies above.

$$
f''(x) > 0 \Rightarrow \text{concave up} \qquad\qquad f''(x) < 0 \Rightarrow \text{concave down}
$$

The bending doesn't depend on whether the function rises or falls. All four combinations exist:

| | $f'' > 0$ | $f'' < 0$ |
| --- | --- | --- |
| $f' > 0$ | rises faster and faster | rises more and more slowly |
| $f' < 0$ | falls more and more slowly | falls faster and faster |

Inflation that falls is the upper right corner.

![Four short curves: rising and concave up, rising and concave down, falling and concave up, falling and concave down.](/figures/concavity.svg)

## What is an inflection point?

It is a point where the concavity changes. For it to exist, the function must be defined there, and $f''$ must change its sign.

At an inflection point the slope is a local maximum or minimum. It is where the curve is steepest, or least steep. The tangent there **crosses** the curve, which doesn't happen at ordinary points.

## How do you find them?

1. Find the domain and $f''$, factored.
2. Solve $f''(x) = 0$, and add the points where $f''$ doesn't exist.
3. Study the sign of $f''$ in each interval.
4. The points where it changes, if they belong to the domain, are inflection points.

**Example 1.** $f(x) = x^4 - 6x^3 + 12x^2$.

$f'(x) = 4x^3 - 18x^2 + 24x$ and $f''(x) = 12x^2 - 36x + 24 = 12(x - 1)(x - 2)$.

| | $(-\infty, 1)$ | $(1, 2)$ | $(2, \infty)$ |
| --- | --- | --- | --- |
| $f''$ | $+$ | $-$ | $+$ |
| graph | up | down | up |

The inflection points are $(1, 7)$ and $(2, 16)$.

### Is $f''(a) = 0$ enough?

It isn't. For $f(x) = x^4$, $f''(x) = 12x^2$ is zero at 0 but positive on both sides. There is a minimum, and no inflection point.

And the change can happen where $f''$ doesn't exist. For $\sqrt[3]{x}$, the second derivative is $-\dfrac{2}{9\sqrt[3]{x^5}}$, positive on the left of 0 and negative on the right. At 0 there is an inflection point with a vertical tangent.

If the change happens at a vertical asymptote, as in $\frac{1}{x}$, the point isn't in the domain. The concavity changes, but there is no inflection point.

## How do you do it with exponentials?

**Example 2.** $f(x) = e^{-x^2/2}$, the shape of the bell curve.

$$
f'(x) = -xe^{-x^2/2} \qquad f''(x) = (x^2 - 1)e^{-x^2/2}
$$

The exponential is always positive, so the sign is that of $x^2 - 1$. The graph is concave down between $-1$ and 1 and up outside. The inflection points are at $x = \pm 1$, with a height of $e^{-1/2} = 0.607$.

This is worth remembering. In a normal distribution the inflection points are exactly one standard deviation away from the mean. You can read $\sigma$ on the drawing of the bell.

## What does an inflection point mean in real life?

**An epidemic.** The total number of cases, $N(t)$, always grows. At first it accelerates and later it slows down. The inflection point of $N$ is the day with the most **new** cases, the peak of the wave. After it the total still rises, but the worst is over.

**A new product.** The curve of its users has the shape of an S. Before the inflection point each month brings more new users than the one before, and after it, fewer.

**A function of the type** $N(t) = \dfrac{K}{1 + ae^{-rt}}$, called **logistic**, has its inflection point exactly at half of its final value, $N = \frac{K}{2}$. If you detect that the growth has begun to slow, you can predict the final size: twice what you have.

### Why does it matter in business?

If the profit from advertising is concave down, each dollar adds less than the previous one. While $f'' > 0$, it pays to concentrate the money. After the inflection point, it pays to share it out.

## Your turn

**What does $f' < 0$ and $f'' > 0$ mean?** The function falls, but more and more slowly. The curve is approaching a minimum, or an asymptote.

**Why does $x^4$ have no inflection point at 0?** Its second derivative, $12x^2$, is zero there but doesn't change its sign. The graph is concave up on both sides.

**Can there be an inflection point at a vertical asymptote?** There can't, because the function doesn't exist there. The concavity may change from one side to the other, but there is no point.

**How is the tangent placed at an inflection point?** It crosses the curve. On one side the curve is above it and on the other below.

**In a growing epidemic, what happens at the inflection point of the total number of cases?** The number of new cases per day reaches its maximum. From then on the total keeps growing, but more slowly.

## What to take away

The sign of $f''$ tells you how a graph bends, whatever $f'$ says about rising or falling. An inflection point is a point of the graph where that sign changes, so check both sides and don't trust $f'' = 0$ on its own. In processes that grow and then settle, it marks the moment of fastest growth.
