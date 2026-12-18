---
title: "The Complex Numbers and Where They Come From"
level: 4
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The square root of minus one is not a contradiction, it is an extension. And the complex numbers turn the whole of algebra into something cleaner and stranger."
---
And there is one thing you cannot do with real numbers. And you cannot take the square root of a negative number, because every real number squared is positive or zero. And mathematicians who needed to do that in the sixteenth century found a way around it, and what they found turned out to be more useful than the problem that started it.

And a **complex number** is a number of the form $a + bi$, where $a$ and $b$ are real numbers and $i$ is the **imaginary unit**, defined by $i^2 = -1$. And $a$ is the **real part** and $b$ is the **imaginary part**, and $i$ itself is not imaginary in any misleading sense, it is simply a number that behaves differently from the real ones.

And the whole subject rests on one piece of algebra. And if you accept that $i$ is a number like any other, with $i^2 = -1$, then everything else follows.

## The arithmetic of complex numbers

And addition and subtraction work exactly as you would hope, with the real parts adding and the imaginary parts adding:

$$
(a + bi) + (c + di) = (a + c) + (b + d)i
$$

And multiplication is the ordinary rule for expanding brackets, with $i^2 = -1$ used to simplify:

$$
(a + bi)(c + di) = (ac - bd) + (ad + bc)i
$$

### Worked calculation: multiplying complex numbers

And $(2 + 3i)(1 - 2i)$. And expanding gives $2(1) + 2(-2i) + 3i(1) + 3i(-2i) = 2 - 4i + 3i - 6i^2$. And since $i^2 = -1$, the last term is $-6(-1) = 6$, and so the answer is $8 - i$.

And division is done by multiplying by the **conjugate**, which is the number with the sign of the imaginary part flipped: the conjugate of $a + bi$ is $a - bi$. And the reason is that the product of a complex number and its conjugate is always real:

$$
(a + bi)(a - bi) = a^2 + b^2
$$

### Worked calculation: dividing complex numbers

And $\frac{1 + 2i}{1 - i}$. And multiply numerator and denominator by the conjugate of the denominator, which is $1 + i$:

$$
\frac{(1 + 2i)(1 + i)}{(1 - i)(1 + i)} = \frac{1 + i + 2i + 2i^2}{1 - i^2} = \frac{-1 + 3i}{2}
$$

And so the answer is $-0.5 + 1.5i$.

## The complex plane

And here is the part that makes the subject feel less strange. And a complex number $a + bi$ corresponds exactly to the point $(a, b)$ in the plane, and the plane of these points is called the **complex plane**.

And addition then becomes addition of the points, and multiplication becomes a rotation combined with a scaling. And multiplying by $i$ turns the point 90 degrees, because $i(a + bi) = -b + ai$, and that is the coordinates of the original point turned a quarter turn.

## Polar form and Euler's formula

And there is a second way to write a complex number that turns out to be far more powerful. And in **polar form** you give the distance from the origin and the angle:

$$
z = r(\cos\theta + i\sin\theta)
$$

And then Euler's formula ties the trigonometric functions to the exponential function:

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

And the physicist Richard Feynman called it "our jewel" and "the most remarkable formula in mathematics", and it is the bridge between the two halves of the course.

And the payoff of the polar form is the multiplication rule, which becomes an addition of angles:

$$
z_1z_2 = r_1r_2(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2))
$$

And so to multiply two complex numbers you multiply their magnitudes and add their arguments, and to divide you divide the magnitudes and subtract the arguments.

### Worked calculation: multiplying in polar form

And $z_1 = 2(\cos 30^\circ + i\sin 30^\circ)$ and $z_2 = 3(\cos 45^\circ + i\sin 45^\circ)$. And the product has magnitude $2 \times 3 = 6$ and angle $30 + 45 = 75$ degrees, so $z_1z_2 = 6(\cos 75^\circ + i\sin 75^\circ) = 1.55 + 5.80i$.

## Roots of complex numbers

And the polar form pays off again when you want the square roots of a complex number. And to find the $n$th roots of $z = re^{i\theta}$ you write $z = re^{i(\theta + 2\pi k)}$, take the modulus to the $1/n$ power and divide the angle by $n$, and you get $n$ roots evenly spaced around a circle.

### Worked calculation: the square roots of a complex number

And you want the square roots of $-4$. And $-4$ has modulus 4 and argument 180 degrees, and the two square roots have modulus $\sqrt{4} = 2$ and arguments $90$ degrees and $270$ degrees. And so they are $2(\cos 90^\circ + i\sin 90^\circ) = 2i$ and $2(\cos 270^\circ + i\sin 270^\circ) = -2i$.

And the check is easy: $(2i)^2 = 4i^2 = -4$, and the other one gives the same.

And the roots of a real negative number are always of the form $a + bi$ and $a - bi$, and that is what the phrase "complex conjugates" means in practice.

## Solving equations with complex numbers

And the polar form makes some equations trivial. And to solve $z^3 = 8$ you write it as $z^3 = 8e^{i0}$, take the cube root, and get modulus 2 and arguments $0$, 120 and 240 degrees. And the three roots are $2$, $2(\cos 120^\circ + i\sin 120^\circ) = -1 + 1.73i$ and $-1 - 1.73i$, and their product is $-8$, as it must be for a monic cubic with these roots.

## Why the complex numbers matter

And the payoff is that the **fundamental theorem of algebra** holds over the complex numbers. And every polynomial of degree $n$ has exactly $n$ roots in the complex plane, counted with multiplicity, and so the quadratic equation always has its two roots and the cubic always has its three.

And in physics the complex numbers are not a convenience but a tool. And an alternating current is naturally written with $e^{i\omega t}$ because the imaginary part of that expression is exactly the oscillating quantity you want, and the rules for manipulating it are the same as for the real part. And in quantum mechanics the wavefunction is a complex-valued function, and the complex phases in it are what produce interference.

And the same trick handles the alternating current in a circuit. And an AC voltage is written $V = V_0e^{i\omega t}$, and the real part of that is the voltage you would measure on a meter, and the imaginary part is the quantity that makes the algebra work, and it is the standard way that electrical engineers do the whole of their subject.

And even the equations of physics get simpler with them. And a wave, a vibration and a growing or decaying amplitude all appear in one formula, and the Fourier techniques that analyze a wave owe their existence to the complex exponential.

## Your turn

**What is $(3 + 4i)(3 - 4i)$?** It is $3^2 + 4^2 = 25$, because a number times its conjugate is the sum of the squares of the parts.

**Simplify $(1 + i)^2$.** It is $1 + 2i + i^2 = 1 + 2i - 1 = 2i$.

**What is the argument of $3 + 4i$?** It is $\arctan(4/3) = 53.1$ degrees, and the magnitude is 5.

**Why does multiplication by $i$ rotate a point in the complex plane?** Because $i(a + bi) = -b + ai$, which is the coordinates of the point turned 90 degrees counterclockwise.

**How many roots does a cubic equation have in the complex plane?** Exactly three, counted with multiplicity, by the fundamental theorem of algebra.

## What to take away

The complex numbers extend the real numbers by adding a number $i$ with $i^2 = -1$, and the arithmetic on them is ordinary algebra with that one rule applied. And a complex number is a point in a plane, and the polar form turns multiplication into addition of angles. And Euler's formula links the exponential function to the trigonometric ones, and the fundamental theorem of algebra is the price you get for the extension.
