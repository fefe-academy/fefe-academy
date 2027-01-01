---
title: "The Area Under a Curve for the First Time"
level: 4
subject: maths
unit: "J"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Cut an area into thin strips, add them up, and make them thinner and thinner. Then discover the shortcut that connects areas with derivatives."
---
How large is a lake? You can't measure it with a ruler, since its shore's crooked everywhere. But you could lay straight planks across it, all equally wide, one next to the other, and add up their lengths. At the shore, it's not quite right. With narrower planks, it's better. Archimedes had that idea over 2,200 years ago, and he got stuck because there were too many planks. The trick that saves you from adding them up was only found by Newton and Leibniz.

## Strips

![The area under a parabola between 0 and 2, filled once with four wide rectangles and once with sixteen narrow ones.](/figures/riemann8.svg)

**Example 1.** The area under $y = x^2$ from 0 to 2. With 4 strips, 0.5 wide, and the height taken at the right-hand edge: $0.5(0.25 + 1 + 2.25 + 4) = 3.75$. With the left-hand edge: $0.5(0 + 0.25 + 1 + 2.25) = 1.75$. So it's somewhere in between.

| Strips | left | right |
| --- | --- | --- |
| 4 | 1.75 | 3.75 |
| 10 | 2.28 | 3.08 |
| 100 | 2.627 | 2.707 |
| 1,000 | 2.663 | 2.671 |

Both are closing in on 2.667. With the formula for the squares: $\frac 2n \cdot \frac{4}{n^2} \cdot \frac{n(n + 1)(2n + 1)}{6} \to \frac 83$.

This limit's called the **definite integral**:

$$
\int_a^b f(x)\,dx
$$

The $\int$ is a long S, for *summa*. $f(x)$ is the height of a strip, and $dx$ its width.

## The shortcut

Let $A(x)$ be the area from the start up to $x$. How much does it grow if you go a little further, by $h$? By one thin strip: $f(x) \cdot h$. So

$$
\frac{A(x + h) - A(x)}{h} \approx f(x) \quad\Rightarrow\quad A'(x) = f(x)
$$

![The area under a curve up to x, and next to it a thin extra strip with the width h and the height f of x.](/figures/areagrow.svg)

**The area is an antiderivative!** So you don't have to add up any strips:

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$

That's the **fundamental theorem of calculus**. Slopes and areas, two questions that seemed to have nothing to do with each other, are one and the same, only read backward.

**Example 2.** $\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac 83 - 0 = 2.667$. One line instead of a thousand strips.

**Example 3.** $\int_1^4(2x + 1)\,dx = \left[x^2 + x\right]_1^4 = 20 - 2 = 18$. Check with the trapezoid: $\frac{3 + 9}{2} \cdot 3 = 18$.

The $C$ cancels out, so you can leave it away here.

**Example 4.** $\int_0^\pi\sin x\,dx = [-\cos x]_0^\pi = 1 + 1 = 2$. The area under one arch of the sine is exactly 2. With such a crooked line, nobody would've expected that.

**Example 5.** $\int_1^e\frac 1x\,dx = [\ln x]_1^e = 1$. 

## Below the axis

**Example 6.** $\int_0^{2\pi}\sin x\,dx = 0$. What lies below the axis counts as **negative**, and the two arches cancel. If you want the real area, you have to split it at the zeros: $2 + |-2| = 4$.

**Example 7.** The area between $y = x^2 - 4$ and the $x$-axis: zeros $\pm 2$. $\int_{-2}^{2}(x^2 - 4)\,dx = \left[\frac{x^3}{3} - 4x\right] = \left(\frac 83 - 8\right) - \left(-\frac 83 + 8\right) = -\frac{32}{3}$. The area's $10.67$. An area's never negative. The integral may be.

**Example 8.** Archimedes' discovery: the piece of a parabola is $\frac 23$ of the rectangle around it. Here: rectangle $4 \cdot 4 = 16$, and $\frac 23 \cdot 16 = 10.67$. Right.

## Between two curves

**Example 9.** Between $y = x + 2$ and $y = x^2$: they cross at $-1$ and 2. Upper minus lower: $\int_{-1}^{2}(x + 2 - x^2)\,dx = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right] = \frac{10}{3} + \frac 76 = 4.5$.

## It doesn't have to be an area

**Example 10.** A cyclist rides at $v(t) = 3 + 0.4t$ m/s. From 0 to 10 s, they go $\int_0^{10}(3 + 0.4t)\,dt = 30 + 20 = 50$ m. Each strip is speed times a tiny time, so a tiny distance. The area under the speed is the distance.

| Under the graph of | there's |
| --- | --- |
| speed over time | distance |
| force over distance | work |
| power over time | energy |
| flow over time | amount of water |

**Example 11.** A spring with $F = 200x$ (N, m) is stretched by 0.1 m: $W = \int_0^{0.1}200x\,dx = [100x^2] = 1$ J. So that's where the $\frac 12kx^2$ in physics comes from.

**Example 12.** The mean height of a curve: integral divided by the width. For $y = x^2$ from 0 to 2: $\frac{8/3}{2} = \frac 43$. If you leveled the area like sand in a box, it would come up to that height.

## Your turn

**What does $\int_a^b f(x)\,dx$ measure for a positive function?** The area between the curve and the $x$-axis from $a$ to $b$.

**How do you calculate it?** Find an antiderivative and take $F(b) - F(a)$.

**What's $\int_0^3 2x\,dx$?** 9.

**What sign does an area below the axis get?** A minus.

**What's the area under the graph of the speed?** The distance covered between the two moments.

## What to take away

A definite integral adds up infinitely many thin strips. Because the area function has the height as its derivative, you only need an antiderivative: F(b) minus F(a). Split at the zeros if you want the true area.
