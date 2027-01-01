---
title: "Inverse Proportion and the Hyperbola"
level: 3
subject: maths
unit: "H"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Double one quantity and the other is cut in half. That rule draws a hyperbola, with two branches that approach the axes and never touch them."
---
You want to drive 240 km. At 60 km/h you need 4 hours, at 80 km/h you need 3, and at 120 km/h you need 2. The speed and the time change, but their product is always 240. Two quantities with a constant product are **inversely proportional**, and their graph is a curve with a personality of its own.

## What does the function look like?

If $xy = k$, then

$$
f(x) = \frac{k}{x}
$$

Take $k = 12$ and make a table.

| $x$ | 1 | 2 | 3 | 4 | 6 | 12 |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | 12 | 6 | 4 | 3 | 2 | 1 |

The curve falls quickly at first and then more and more slowly. With negative $x$ you get a second branch, the first one turned around the origin, because the function is odd. The complete curve is a **hyperbola**.

### What happens near the axes?

Give $x$ the values 0.1, 0.01 and 0.001. The results are 120, 1,200 and 12,000. As $x$ approaches 0 the function grows without limit, and at 0 it doesn't exist. The line $x = 0$ is a **vertical asymptote**.

Now give it 100, 1,000 and 10,000. The results are 0.12, 0.012 and 0.0012. They approach zero without ever reaching it. The line $y = 0$ is a **horizontal asymptote**.

An **asymptote** is a straight line that the curve approaches as closely as you like.

### What does $k$ do?

If $k$ is positive, the branches lie in the first and third quadrants, and the function decreases on each of them. If $k$ is negative, they lie in the second and fourth, and it increases. The larger the absolute value of $k$, the farther the curve stays from the origin.

## How do you tell the two kinds of proportion apart?

Look at what stays constant. In a direct proportion it is the **quotient**, $\frac{y}{x}$, and the graph is a line through the origin. In an inverse one it is the **product**, $xy$.

A quantity that falls when another rises isn't always inversely proportional to it. The length of a candle falls as time passes, but it falls by the same amount each minute, so it is a linear function. Multiply the pairs and check.

## How do you move the hyperbola?

Subtracting $a$ from $x$ moves the graph to the right, and adding $b$ moves it up:

$$
y = \frac{k}{x - a} + b
$$

The asymptotes move with it, to $x = a$ and $y = b$. For $y = \frac{6}{x - 2} + 1$ they are $x = 2$ and $y = 1$.

![The hyperbola y equals 6 over x minus 2, plus 1, with a vertical asymptote at x equals 2 and a horizontal one at y equals 1.](/figures/hyperbola.svg)

### What if the fraction has an $x$ on top?

Divide. For $y = \dfrac{3x + 1}{x - 2}$, the quotient is 3 and the remainder is 7:

$$
\frac{3x + 1}{x - 2} = 3 + \frac{7}{x - 2}
$$

It is the hyperbola $\frac{7}{x}$ in disguise, moved 2 to the right and 3 up. The asymptotes are $x = 2$, where the denominator is zero, and $y = 3$, the quotient of the coefficients of $x$. To place the branches, find the crossings with the axes: with $x = 0$, $y = -\frac{1}{2}$, and with $y = 0$, $x = -\frac{1}{3}$.

## Where does inverse proportion appear?

**Gases.** At a constant temperature, the pressure and the volume of a gas have a constant product. A syringe with 20 mL of air at 100 kPa has a pressure of 200 kPa when you squeeze it to 10 mL.

**Levers.** Force times distance is the same on both sides. With an arm three times as long you need a third of the force.

**Shared costs.** Renting a bus for 600 dollars costs each of $n$ people $\frac{600}{n}$. If each of them also pays 15 dollars for a ticket, the price per person is $\frac{600}{n} + 15$. No matter how many people come, it never falls to 15. That is the horizontal asymptote, with a meaning you can feel in your wallet.

**Light.** Some quantities fall even faster. The brightness of a lamp is inversely proportional to the **square** of the distance. At twice the distance it is a quarter.

## Your turn

**How can you check from a table whether two quantities are inversely proportional?** Multiply each pair of values. If all the products are equal, they are inversely proportional, and that product is the constant $k$.

**Why does the graph of $\frac{k}{x}$ never touch the x-axis?** The fraction would have to be zero, and a fraction is zero only when its numerator is. The numerator is $k$, which isn't zero.

**What are the asymptotes of $y = \frac{4}{x + 3} - 5$?** The vertical one is $x = -3$, where the denominator is zero, and the horizontal one is $y = -5$.

**Six painters finish a wall in 10 hours. How long would four need at the same pace?** The product is 60 hours of work, so four painters need $\frac{60}{4} = 15$ hours.

**Which horizontal asymptote does $y = \frac{8x - 1}{2x + 5}$ have?** For very large $x$ the numbers $-1$ and 5 hardly matter, and the quotient approaches $\frac{8}{2} = 4$. The asymptote is $y = 4$.

## What to take away

Two quantities are inversely proportional when their product is constant, and the graph of $y = k/x$ is a hyperbola with two branches. The curve approaches the axes, its asymptotes, without touching them. Moving it changes the asymptotes to $x = a$ and $y = b$. A quotient of two linear expressions is always a hyperbola that has been moved, and a division shows how.
