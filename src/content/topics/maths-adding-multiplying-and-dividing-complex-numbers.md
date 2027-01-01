---
title: "Adding, Multiplying and Dividing Complex Numbers"
level: 4
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Numbers with two parts, one rule for i, and everything you already know about parentheses. Learn to calculate with complex numbers, and to divide by one."
---
Two kids are arguing about a minus sign. "Minus times minus is plus. So nothing squared can be $-1$." The other one thinks about it. "Nothing on this line," they say, and then they draw a second line, straight up. For around 300 years, mathematicians had needed this number in the middle of their calculations, and had been ashamed of it. They called it impossible, and it kept on giving right answers.

## A number with two parts

$$
z = a + bi \qquad i^2 = -1
$$

$a$ is the **real part**, and $b$ is the **imaginary part**, without the $i$. Two complex numbers are equal only if both of their parts are.

![The complex plane with the number 3 plus 2i as an arrow, its conjugate 3 minus 2i mirrored below the real axis.](/figures/czplane.svg)

You draw $a + bi$ as the point $(a, b)$, or as an arrow to it. The **conjugate** $\bar z = a - bi$ is its mirror image below the axis, and the **modulus** $|z| = \sqrt{a^2 + b^2}$ is its length.

## Plus and minus: part by part

**Example 1.** $(3 + 2i) + (1 - 5i) = 4 - 3i$. $(3 + 2i) - (1 - 5i) = 2 + 7i$. As with vectors: tip to tail.

**Example 2.** $z + \bar z = 2a$ is always real, and $z - \bar z = 2bi$ is purely imaginary. So $a = \frac{z + \bar z}{2}$. Remember this little trick for proofs.

## Times: parentheses, and then $i^2 = -1$

**Example 3.** $(2 + 3i)(4 - i) = 8 - 2i + 12i - 3i^2 = 8 + 10i + 3 = 11 + 10i$. The $-3i^2$ becomes $+3$. Most mistakes happen right there.

In general: $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$. Nobody learns that by heart. You just multiply out.

**Example 4.** $(1 + i)^2 = 1 + 2i - 1 = 2i$. So $(1 + i)^8 = (2i)^4 = 16$. Square a few times, and a monster gets small.

**Example 5.** A number times its conjugate: $(3 + 4i)(3 - 4i) = 9 + 16 = 25 = |z|^2$. **Always real, always positive.** That's the key to division.

The powers of $i$ go around in a circle:

| $i^0$ | $i^1$ | $i^2$ | $i^3$ | $i^4$ |
| --- | --- | --- | --- | --- |
| 1 | $i$ | $-1$ | $-i$ | 1 |

**Example 6.** $i^{47}$: $47 = 4 \cdot 11 + 3$: $i^3 = -i$. Only the remainder after dividing by 4 matters. And $i^{-1} = \frac 1i = -i$.

## Division: chase the i out of the denominator

$$
\frac{z}{w} = \frac{z \cdot \bar w}{w \cdot \bar w}
$$

You know this trick from roots.

**Example 7.** $\frac{5 + i}{2 - 3i} = \frac{(5 + i)(2 + 3i)}{4 + 9} = \frac{10 + 15i + 2i - 3}{13} = \frac{7 + 17i}{13}$. 

Check by multiplying back: $\frac{(7 + 17i)(2 - 3i)}{13} = \frac{14 - 21i + 34i + 51}{13} = 5 + i$.

**Example 8.** $\frac{1}{1 + i} = \frac{1 - i}{2}$. And $\frac{3 - 2i}{i} = -i(3 - 2i) = -2 - 3i$. With a lonely $i$ in the denominator, multiply by $-i$.

**Example 9.** $\left(\frac{1 + i}{1 - i}\right)^{10}$: $\frac{1 + i}{1 - i} = \frac{(1 + i)^2}{2} = i$. So $i^{10} = -1$. First simplify the inside.

## Equations

**Example 10.** Find $x$ and $y$: $(x + yi)(2 - i) = 7 + i$. Divide: $\frac{(7 + i)(2 + i)}{5} = \frac{13 + 9i}{5}$. So $x = 2.6$ and $y = 1.8$.

**Example 11.** For which $k$ is $\frac{k + 2i}{3 - i}$ purely imaginary? $\frac{(k + 2i)(3 + i)}{10} = \frac{(3k - 2) + (k + 6)i}{10}$. Real part zero: $k = \frac 23$. And real? $k = -6$. 

**Example 12.** The square root of $3 + 4i$: $(x + yi)^2 = 3 + 4i$: $x^2 - y^2 = 3$, $2xy = 4$. And the lengths: $x^2 + y^2 = 5$. So $x^2 = 4$, $y^2 = 1$, with equal signs: $\pm(2 + i)$.

## A few rules for conjugates and lengths

$$
\overline{z + w} = \bar z + \bar w \qquad \overline{z \cdot w} = \bar z \cdot \bar w \qquad |z \cdot w| = |z| \cdot |w| \qquad |z + w| \le |z| + |w|
$$

The third one is a small miracle: $(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2$. So if two numbers are sums of two squares, then their product is one, too. $5 \cdot 13 = 65 = 1 + 64 = 16 + 49$. And there's one thing you lose: there's no "larger" and "smaller" anymore. $i > 0$ makes no sense.

**Example 13.** Simplify $\frac{2 + i}{1 - 2i} + (1 - i)^3$. The first part: $\frac{(2 + i)(1 + 2i)}{5} = \frac{2 + 4i + i - 2}{5} = i$. The second: $(1 - i)^2(1 - i) = -2i(1 - i) = -2i - 2$. Together: $-2 - i$. Work on the pieces one at a time, and put them together at the very end. Whoever wants to do everything in one line loses a sign.

One more piece of advice: after each step, collect the real parts on the left and the imaginary ones on the right. An expression such as $2 + 4i + i - 2$ has to become $5i$ at once. If you carry it along, then later, you won't see the nice things that were hiding in it.

## Your turn

**What's the conjugate of $-2 + 5i$?** $-2 - 5i$.

**What's $(4 + 3i)(4 - 3i)$?** 25.

**What's $i^{102}$?** $-1$, because 102 leaves the remainder 2.

**How do you divide by a complex number?** Multiply the numerator and the denominator by the conjugate of the denominator.

**What's $|5 - 12i|$?** 13.

## What to take away

Add part by part, multiply out with i² = −1, and divide by multiplying with the conjugate. A number times its conjugate is the square of its length.
