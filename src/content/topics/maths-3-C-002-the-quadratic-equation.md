---
title: "The Quadratic Equation"
level: 3
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Every quadratic equation can be solved by one formula, and the formula is worth understanding rather than memorizing. It turns up in every branch of the sciences."
---
What is a quadratic equation? A **quadratic equation** is an equation that can be rearranged into the standard form $ax^2 + bx + c = 0$, where $a$ is not zero. The word comes from the Latin for square, and the idea is that a quadratic always has two roots counted with multiplicity, even when the two roots turn out to be the same number.

The solution of such an equation is given by the **quadratic formula**:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

That single line solves every quadratic that has ever been asked, and it is worth knowing where it comes from rather than treating it as a spell.

## Where does the quadratic formula come from?

The formula is the **completing the square** done properly. You start with $ax^2 + bx + c = 0$, divide through by $a$ to get $x^2 + \frac{b}{a}x = -\frac{c}{a}$, and then you add $\frac{b^2}{4a^2}$ to both sides. The left side is now a perfect square, because $x^2 + 2\left(\frac{b}{2a}\right)x + \left(\frac{b}{2a}\right)^2 = \left(x + \frac{b}{2a}\right)^2$.

You get $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$, and taking the square root of both sides and rearranging gives the formula.

### How do you solve a quadratic with the formula?

The equation is $2x^2 - 7x + 3 = 0$. $a = 2$, $b = -7$ and $c = 3$, so the discriminant is $(-7)^2 - 4(2)(3) = 49 - 24 = 25$, and the square root of 25 is 5.

$$
x = \frac{7 \pm 5}{4}
$$

The two answers are $x = \frac{12}{4} = 3$ and $x = \frac{2}{4} = 0.5$. You check them: at $x = 3$, $2(9) - 21 + 3 = 0$, and at $x = 0.5$, $2(0.25) - 3.5 + 3 = 0$.

## How does the discriminant decide the three cases?

The quantity under the square root is the **discriminant**, $\Delta = b^2 - 4ac$, and it decides everything before you start.

If $\Delta > 0$ there are two distinct real roots, and if $\Delta = 0$ there is one real root that counts twice, and if $\Delta < 0$ there are no real roots at all, and the two roots are complex conjugates of each other.

### How do you read the discriminant of a quadratic?

The equation is $x^2 + 2x + 5 = 0$. The discriminant is $4 - 20 = -16$, which is negative, so there are no real roots. In fact the roots are $\frac{-2 \pm 4i}{2} = -1 \pm 2i$, and a quick check by multiplying them out: $(-1 + 2i)(-1 - 2i) = 1 + 4 = 5$, which is the constant term, as it must be.

The name comes from the British mathematician James Joseph Sylvester, who coined the word in 1851.

## How can you solve the equation the direct way?

Before reaching for the formula it is worth seeing that the equation can be solved by other routes, and that each route tells you something different.

**Factoring** works when the factors have nice numbers. $x^2 - 7x + 12 = 0$ becomes $(x - 3)(x - 4) = 0$ and the roots are 3 and 4, and this is much quicker than the formula when the numbers are kind.

**Completing the square** is the method the formula comes from, and it is worth doing by hand at least once because it shows you what the formula is doing. For $x^2 - 6x + 5 = 0$ you rewrite it as $x^2 - 6x = -5$, and then you add 9 to both sides, because half of 6 is 3 and 3 squared is 9:

$$
x^2 - 6x + 9 = -5 + 9 \quad \Rightarrow \quad (x - 3)^2 = 4
$$

Then $x - 3 = \pm 2$, so $x = 5$ or $x = 1$. The formula is exactly this process with the numbers left in the letters.

## How do you read the quadratic formula?

It is worth knowing how to read the formula, because a formula you can read is a formula you can use on unfamiliar numbers. The numerator $-b \pm \sqrt{b^2 - 4ac}$ gives two values, one above and one below $-b/2a$, and the denominator $2a$ is twice the leading coefficient.

The two roots always straddle the axis of symmetry $x = -b/2a$, and they are equally far from it, and that is the geometric meaning of the plus and the minus.

### How do you solve a quadratic with awkward numbers?

The equation is $3x^2 - 2x - 7 = 0$. The discriminant is $4 + 84 = 88$, and the square root of 88 is 9.38. The roots are $\frac{2 \pm 9.38}{6}$, which are $\frac{11.38}{6} = 1.90$ and $\frac{-7.38}{6} = -1.23$. The check: the roots should add to $\frac{2}{3} = 0.67$, and $1.90 + (-1.23) = 0.67$, which agrees.

## What is the relation between the roots?

There is a pair of facts about the roots that save a lot of arithmetic, and they are known as **Vieta's formulas**:

$$
r_1 + r_2 = -\frac{b}{a}, \qquad r_1 r_2 = \frac{c}{a}
$$

For $2x^2 - 7x + 3 = 0$ the roots must add to $\frac{7}{2} = 3.5$ and multiply to $\frac{3}{2} = 1.5$. Our roots 3 and 0.5 add to 3.5 and multiply to 1.5, so they check out.

### How do you build a quadratic from its roots?

You want the quadratic whose roots are 2 and $-3$. The sum is $-1$ and the product is $-6$, so the quadratic is $x^2 - (-1)x + (-6) = x^2 + x - 6$. Expanding $(x - 2)(x + 3)$ gives $x^2 + x - 6$, confirming it.

## When does a quadratic have no real answer?

A negative discriminant is not a failure, it is information. In physics a negative discriminant usually means the situation described cannot happen. If you set up the equation for the time at which a projectile hits the ground and the discriminant is negative, that means it never hits the ground.

In quantum mechanics the same mathematics turns up with a different meaning, and the roots of the equation become the allowed energy levels.

A negative discriminant is also what tells you that a circuit will not oscillate, and that a beam will not focus, and those are physical facts dressed up as an algebraic condition.

The complex roots are not a failure of the mathematics either. When the discriminant is negative the two roots are of the form $p + qi$ and $p - qi$, and they are called **complex conjugates**, and they have the same real part and opposite imaginary parts. That symmetry is not an accident, because the coefficients of the equation are real and so the equation cannot distinguish between the two roots.

## How are quadratics used in the sciences?

The quadratic equation is the algebra behind the projectile. A ball launched at speed $u$ at angle $\theta$ lands at a distance $R = \frac{u^2\sin 2\theta}{g}$, and that formula comes from solving a quadratic for the time of flight.

The parabola also appears in the shape of a beam of light reflected off a curved mirror, in the design of a car suspension, and in the profile of a satellite dish. In statistics a least-squares fit of a straight line to noisy data is solved with quadratic equations, because you minimize a sum of squares.

## Your turn

**Solve $x^2 - 5x + 6 = 0$.** Factoring gives $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.

**What is the discriminant of $4x^2 + 3x - 2$ and what does it tell you?** It is $9 + 32 = 41$, which is positive, so there are two distinct real roots.

**The roots of $3x^2 + 2x - 1 = 0$ add to what?** By Vieta's formula they add to $-\frac{2}{3}$.

**Solve $2x^2 + 4x + 2 = 0$.** The discriminant is $16 - 16 = 0$, so there is one root, $x = -1$, which counts twice.

**Why does a negative discriminant mean the projectile never lands?** Because the equation for the time of flight has no real solution, and a time that is not a real number is not a time at which anything can happen.

## What to take away

Every quadratic is solved by $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, and the formula is nothing more than completing the square carried out to the end. The discriminant decides in advance whether there are two roots, one root or none. Vieta's formulas give the sum and the product of the roots directly from the coefficients, and they let you check an answer without solving anything.
