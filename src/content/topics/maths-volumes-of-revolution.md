---
title: "Volumes of Revolution"
level: 5
subject: maths
unit: "G"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Spin a region around an axis and it becomes a vase, a ball or a ring. Slice it into disks and one integral gives the volume."
---
A potter puts clay on a wheel, and a curve becomes a vase. The shape is completely determined by its profile. If you know the function that describes the profile, you know the volume, and one integral is enough. The formula for the sphere, which cost Archimedes a masterpiece, will take you three lines.

## Where does the formula come from?

Rotate the region under $y = f(x)$, between $a$ and $b$, around the x-axis. Cut the solid perpendicular to the axis, like a loaf of bread. Each slice is a disk with a thickness of $dx$ and a radius of $f(x)$, so its volume is $\pi[f(x)]^2dx$. Add them:

$$
V = \pi\int_a^b\left[f(x)\right]^2dx
$$

![A curve between a and b, the solid it makes when it turns around the x-axis, and one thin slice, a disk of radius f of x.](/figures/revolution.svg)

**Example 1.** $y = \sqrt{x}$ from 0 to 4: $V = \pi\displaystyle\int_0^4x\,dx = 8\pi = 25.1$ cubic units. The root has disappeared, as happens often.

The square goes **inside** the integral. $\pi\left(\int f\right)^2$ would be something else.

## Can you prove the formulas for solids?

**A cone.** Rotate the line $y = \dfrac{r}{h}x$ from 0 to $h$:

$$
V = \pi\int_0^h\frac{r^2}{h^2}x^2\,dx = \frac{\pi r^2}{h^2} \times \frac{h^3}{3} = \frac{1}{3}\pi r^2h
$$

The mysterious third comes from integrating $x^2$.

**A sphere.** Rotate the half circle $y = \sqrt{R^2 - x^2}$ from $-R$ to $R$:

$$
V = \pi\int_{-R}^R(R^2 - x^2)\,dx = \pi\left[R^2x - \frac{x^3}{3}\right]_{-R}^R = \pi\left(2R^3 - \frac{2R^3}{3}\right) = \frac{4}{3}\pi R^3
$$

**A slice of a sphere.** Change the limits and you have the volume of water in a round tank. A sphere with a radius of 3 m, filled to a depth of 2 m, goes from $x = -3$ to $x = -1$:

$$
V = \pi\int_{-3}^{-1}(9 - x^2)\,dx = \pi\left(18 - \frac{26}{3}\right) = \frac{28\pi}{3} = 29.3 \text{ m}^3
$$

The whole tank holds 113 m³. Two thirds of the radius fill only about a quarter.

## What if there is a hole?

If you rotate the region **between** two curves, each slice is a ring. Its area is that of the large disk minus that of the small one:

$$
V = \pi\int_a^b\left(\left[f(x)\right]^2 - \left[g(x)\right]^2\right)dx
$$

**Example 2.** The region between $y = x$ and $y = x^2$. They cross at 0 and 1, with the line on top.

$$
V = \pi\int_0^1(x^2 - x^4)\,dx = \pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{2\pi}{15} = 0.419
$$

The typical mistake is to write $(x - x^2)^2$. That would be a solid of a different shape, with no hole.

### What if it turns around another line?

Around $y = k$, the radius is the distance to that line, $|f(x) - k|$. Rotate the region between $y = x^2$ and $y = 4$ around the line $y = 4$. The radius is $4 - x^2$, with $x$ from $-2$ to 2:

$$
V = \pi\int_{-2}^2(4 - x^2)^2\,dx = 2\pi\left(32 - \frac{64}{3} + \frac{32}{5}\right) = \frac{512\pi}{15} = 107
$$

## How do you rotate around the y-axis?

Cut horizontally. The radius is now $x$ as a function of $y$:

$$
V = \pi\int_c^d x^2\,dy
$$

**Example 3.** A bowl has the profile $y = \frac{x^2}{4}$, in centimeters, and a depth of 9 cm. How much does it hold? $x^2 = 4y$, so $V = \pi\displaystyle\int_0^9 4y\,dy = 162\pi = 509$ cm³. It holds about half a liter.

A paraboloid like this fills exactly half of the cylinder that wraps it. The cylinder has a radius of 6 and a height of 9: $324\pi$.

## Can an infinite figure have a finite volume?

Rotate $y = \frac{1}{x}$ from $x = 1$ to infinity. $V = \pi\displaystyle\int_1^b\frac{dx}{x^2} = \pi\left(1 - \frac{1}{b}\right)$, which approaches $\pi$. The trumpet is infinitely long and holds barely 3 cubic units. The area of the region that you rotated, however, is $\ln b$, and it grows without limit. You could fill the trumpet with paint, but you would never finish painting its flat profile. Evangelista Torricelli discovered it in 1641, and many people refused to believe him.

## Your turn

**What shape has each slice when you rotate the region under a curve around the x-axis?** It is a disk whose radius is the height of the curve at that point, $f(x)$.

**Why does the formula contain the square of the function?** The slice is a circle with radius $f(x)$, and the area of a circle depends on the square of its radius.

**How do you write the volume between two curves?** As the integral of the difference of the squares, $f^2 - g^2$, since each slice is a disk with a hole.

**What changes if you rotate around the y-axis?** You slice horizontally. The radius is $x$, written in terms of $y$, and the limits are values of $y$.

**What solid do you get by rotating the segment $y = 3$ from $x = 0$ to $x = 5$?** A cylinder with a radius of 3 and a height of 5. The formula gives $\pi \times 9 \times 5 = 45\pi$.

## What to take away

Slice the solid perpendicular to the axis of rotation. Each slice is a disk of radius $f(x)$, and the volume is $\pi\int f^2\,dx$. For the region between two curves, subtract the squares. For another horizontal line, use the distance to it as the radius. Around the y-axis, write $x^2$ in terms of $y$ and integrate over the heights.
