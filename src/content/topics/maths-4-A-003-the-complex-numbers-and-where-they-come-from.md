---
title: "Complex Numbers and Where They Come From"
level: 4
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The square root of minus one looked impossible, and then it turned out to be useful. The complex numbers make the whole of algebra cleaner, and a little stranger."
---
Where do complex numbers come from? They come from a question that the
real numbers cannot answer. The square of every real number is positive
or zero, so no real number is the square root of a negative one. In the
sixteenth century, mathematicians who were solving cubic equations kept
meeting such square roots, and they found that they could calculate with
them as if they were ordinary numbers. The numbers they built that way
turned out to be far more useful than the problem that started it.

A **complex number** has the form $a + bi$, where $a$ and $b$ are real
numbers and $i$ is the **imaginary unit**, defined by $i^2 = -1$. The
number $a$ is the **real part**, and $b$ is the **imaginary part**. The
word "imaginary" is left over from the days when people did not trust
these numbers.

If you accept that $i$ is a number with $i^2 = -1$, everything else
follows from the ordinary rules of algebra.

## How do you do arithmetic with complex numbers?

To add or subtract, you deal with the real parts and the imaginary parts
separately:

$$
(a + bi) + (c + di) = (a + c) + (b + d)i
$$

To multiply, you expand the parentheses as usual and then replace $i^2$
with $-1$:

$$
(a + bi)(c + di) = (ac - bd) + (ad + bc)i
$$

### How do you multiply complex numbers?

Take $(2 + 3i)(1 - 2i)$. Expanding gives
$2(1) + 2(-2i) + 3i(1) + 3i(-2i) = 2 - 4i + 3i - 6i^2$. Because
$i^2 = -1$, the last term is $-6(-1) = 6$, and the answer is $8 - i$.

To divide, you use the **conjugate**, which is the number with the sign
of its imaginary part flipped. The conjugate of $a + bi$ is $a - bi$. It
helps because the product of a complex number and its conjugate is
always real:

$$
(a + bi)(a - bi) = a^2 + b^2
$$

### How do you divide complex numbers?

Take $\frac{1 + 2i}{1 - i}$. You multiply the top and the bottom by the
conjugate of the bottom, which is $1 + i$:

$$
\frac{(1 + 2i)(1 + i)}{(1 - i)(1 + i)} = \frac{1 + i + 2i + 2i^2}{1 - i^2} = \frac{-1 + 3i}{2}
$$

The answer is $-0.5 + 1.5i$.

## What is the complex plane?

Every complex number $a + bi$ matches one point $(a, b)$ of a plane, and
that plane is called the **complex plane**.

Adding complex numbers then works like adding vectors, and multiplying
by a complex number is a rotation combined with a scaling. Multiplying
by $i$ turns a point by 90 degrees counterclockwise, because
$i(a + bi) = -b + ai$, and those are the coordinates of the point after
a quarter turn.

## What are polar form and Euler's formula?

There is a second way to write a complex number, and it makes
multiplication much easier. In **polar form** you give the distance $r$
from the origin, called the **modulus**, and the angle $\theta$ from the
positive real axis, called the **argument**:

$$
z = r(\cos\theta + i\sin\theta)
$$

**Euler's formula** ties these trigonometric functions to the
exponential function:

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

The physicist Richard Feynman called it "our jewel" and "the most
remarkable formula in mathematics". It joins two kinds of function that
look nothing alike, one that grows without end and two that repeat
forever.

The polar form turns the multiplication of complex numbers into an
addition of angles:

$$
z_1z_2 = r_1r_2(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2))
$$

You multiply the moduli and add the arguments. To divide, you divide the
moduli and subtract the arguments.

### How do you multiply complex numbers in polar form?

Take $z_1 = 2(\cos 30^\circ + i\sin 30^\circ)$ and
$z_2 = 3(\cos 45^\circ + i\sin 45^\circ)$. The product has a modulus of
$2 \times 3 = 6$ and an argument of $30 + 45 = 75$ degrees, so
$z_1z_2 = 6(\cos 75^\circ + i\sin 75^\circ) = 1.55 + 5.80i$.

## How do you find roots of complex numbers?

The polar form helps again when you want the roots of a complex number.
To find the $n$th roots of $z = re^{i\theta}$, you take the $n$th root
of $r$ and divide the angle by $n$. Adding a full turn to $\theta$
before you divide gives you another root, and so on, until you have $n$
roots evenly spaced around a circle.

### How do you calculate a complex number's square roots?

You want the square roots of $-4$. The number $-4$ has a modulus of 4
and an argument of 180 degrees, so its square roots have a modulus of
$\sqrt{4} = 2$ and arguments of 90 and 270 degrees. They are
$2(\cos 90^\circ + i\sin 90^\circ) = 2i$ and
$2(\cos 270^\circ + i\sin 270^\circ) = -2i$.

You can check that $(2i)^2 = 4i^2 = -4$, and that $-2i$ gives the same.

The numbers $2i$ and $-2i$ are conjugates of each other, and that is no
accident. If the coefficients of a polynomial are real, its roots that
are not real always come in pairs $a + bi$ and $a - bi$, called
**complex conjugates**.

## How do you solve equations with complex numbers?

To solve $z^3 = 8$, you write 8 in polar form, with a modulus of 8 and
an argument of 0. The cube roots have a modulus of 2 and arguments of 0,
120 and 240 degrees. The three roots are $2$,
$2(\cos 120^\circ + i\sin 120^\circ) = -1 + 1.73i$ and $-1 - 1.73i$. As
a check, the last two multiply to $1 + 3 = 4$, and 2 times 4 is 8, as it
should be.

## Why do complex numbers matter?

With complex numbers, every polynomial equation has a solution. The
**fundamental theorem of algebra** says that a polynomial of degree $n$
has exactly $n$ complex roots, counted with multiplicity. A quadratic
equation therefore always has its two roots, and a cubic always has its
three.

In quantum mechanics, the wave function of a particle is a
complex-valued function, and the angles of those complex numbers are
what produce interference.

An alternating voltage can be written as $V = V_0e^{i\omega t}$. By
convention, the real part of that expression is the voltage in the wire
at each instant. The imaginary part comes along because it makes the
algebra easier, and electrical engineers do most of their calculations
with alternating current this way.

The same trick works for any vibration, including one that grows or dies
away. Fourier analysis, which splits a signal into simple waves, began
in the early nineteenth century with sines and cosines, and its formulas
became much shorter once they were written with complex exponentials.

## Your turn

**What is $(3 + 4i)(3 - 4i)$?** It is $3^2 + 4^2 = 25$, because a number
times its conjugate is the sum of the squares of its two parts.

**What is $(1 + i)^2$ in its simplest form?** It is
$1 + 2i + i^2 = 1 + 2i - 1$, which is $2i$.

**What are the modulus and the argument of $3 + 4i$?** The modulus is
$\sqrt{3^2 + 4^2} = 5$, and the argument is $\tan^{-1}\frac{4}{3} = 53.1$
degrees.

**Why does multiplying by $i$ rotate a point in the complex plane?**
Because $i(a + bi) = -b + ai$, and those are the coordinates of the
point turned 90 degrees counterclockwise.

**How many roots does a cubic equation have in the complex plane?** Exactly three, counted with multiplicity, by the fundamental theorem of algebra.

## What to take away

The complex numbers extend the real numbers with a number $i$ for which
$i^2 = -1$, and you calculate with them using ordinary algebra and that
one rule. A complex number is a point in a plane, and in polar form you
multiply two of them by multiplying their moduli and adding their
angles. Euler's formula links the exponential function to the sine and
the cosine. The reward for the extension is the fundamental theorem of
algebra, which gives every polynomial all of its roots.
