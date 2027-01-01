---
title: "Complex Numbers: Powers and Roots"
level: 4
subject: maths
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In polar form, multiplying is turning and stretching. That makes high powers easy, and it shows why every number has n different nth roots."
---
Calculate $(1 + i)^{10}$. You could multiply ten parentheses, and somewhere around the sixth a sign would go wrong. Or you could notice that $1 + i$ is an arrow of length $\sqrt{2}$ at 45°, and that each multiplication turns by 45° and stretches by $\sqrt{2}$. Ten of them turn by 450° and stretch by 32. The answer is $32i$, and you've done it in your head.

## How do you switch between the two forms?

In **rectangular form** a complex number is $z = a + bi$. In **polar form** you give its length and its direction. The length is the **modulus**, $r = |z|$, and the angle is the **argument**, $\theta$:

$$
r = \sqrt{a^2 + b^2} \qquad \tan\theta = \frac{b}{a} \qquad z = r(\cos\theta + i\sin\theta)
$$

We write it for short as $r_\theta$. The calculator gives an angle between $-90°$ and 90°, so look at where the point is. For $z = -\sqrt{3} + i$, $r = 2$ and $\tan\theta = -\frac{1}{\sqrt{3}}$. The calculator says $-30°$, but the point is in the second quadrant, so $\theta = 150°$. In polar form, $z = 2_{150°}$.

Add and subtract in rectangular form. Multiply, divide, and take powers and roots in polar form.

## How do you multiply and divide in polar form?

$$
r_\alpha \times s_\beta = (rs)_{\alpha + \beta} \qquad\qquad \frac{r_\alpha}{s_\beta} = \left(\frac{r}{s}\right)_{\alpha - \beta}
$$

The moduli are multiplied and the angles are added. You can prove it with the formulas for the sine and cosine of a sum. In particular, multiplying by $i = 1_{90°}$ is a quarter turn, and doing it twice is half a turn. That is what $i^2 = -1$ says.

## How do you raise to a power?

Repeat the product $n$ times:

$$
(r_\theta)^n = (r^n)_{n\theta} \qquad\text{or}\qquad (\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta
$$

The second version is **De Moivre's formula**.

Calculate $(-\sqrt{3} + i)^5$. In polar form it is $(2_{150°})^5 = 32_{750°}$. Take away two turns: $32_{30°}$. Back to rectangular: $32\left(\frac{\sqrt{3}}{2} + \frac{1}{2}i\right) = 16\sqrt{3} + 16i$.

## How many roots does a number have?

Find the cube roots of 8. One is 2. But $2_{120°}$ also works, because cubing it gives $8_{360°} = 8$, and so does $2_{240°}$. There are three.

In general, the $n$ roots of $R_\theta$ share the same modulus, and their angles are equally spaced:

$$
\sqrt[n]{R_\theta} = \left(\sqrt[n]{R}\right)_{\frac{\theta + 360°k}{n}} \qquad k = 0, 1, \ldots, n - 1
$$

The full turns make no difference to $R_\theta$, but after dividing by $n$ they do.

### What do the roots look like?

Join them and you get a regular polygon with its center at the origin. Cube roots make an equilateral triangle, fourth roots a square, and fifth roots a pentagon.

![The three cube roots of minus 27 on a circle of radius 3, at 60, 180 and 300 degrees. They form an equilateral triangle.](/figures/cube-roots.svg)

Find the cube roots of $-27 = 27_{180°}$. The modulus is 3. The first angle is $\frac{180°}{3} = 60°$, and then you add 120° each time: $3_{60°}$, $3_{180°}$ and $3_{300°}$. In rectangular form they are $\frac{3}{2} + \frac{3\sqrt{3}}{2}i$, $-3$ and $\frac{3}{2} - \frac{3\sqrt{3}}{2}i$.

## How does this solve equations?

Solve $z^4 + 16 = 0$. Then $z = \sqrt[4]{16_{180°}}$, with a modulus of 2 and the angles 45°, 135°, 225° and 315°. The solutions are $\pm\sqrt{2} \pm \sqrt{2}i$, with every combination of signs. With real numbers the equation had no solution at all. With complex ones, an equation of degree 4 has four, counting repeated ones. That is the **fundamental theorem of algebra**, and it holds for any degree.

## Your turn

**In which form is it easier to add two complex numbers?** In rectangular form, where you add the real parts and the imaginary parts. In polar form you would have to convert them first.

**What happens to an arrow when you multiply it by $2_{30°}$?** It becomes twice as long and turns 30° counterclockwise.

**What is the argument of $-1 - i$?** The point lies in the third quadrant, at the same distance from both axes, so the argument is $180° + 45° = 225°$.

**How many fifth roots does the number 1 have, and how are they placed?** It has five, all with a modulus of 1 and separated by 72°. They are the corners of a regular pentagon.

**Why do you add $360°k$ before you divide the angle by $n$?** Full turns don't change the number, but after the division they lead to different angles. Without them you would find only one of the $n$ roots.

## What to take away

A complex number is an arrow with a length and an angle. To multiply, multiply the lengths and add the angles, so a power raises the length and multiplies the angle. Every number other than zero has $n$ different roots of order $n$. They have equal lengths and are spaced by $360°/n$, at the corners of a regular polygon.
