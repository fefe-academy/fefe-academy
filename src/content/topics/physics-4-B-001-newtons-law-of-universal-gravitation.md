---
title: "Newton's Law of Universal Gravitation"
level: 4
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "One rule for the whole universe: an inverse-square pull between every pair of masses, so weak that two kilogram weights a meter apart attract each other less than a grain of fine dust weighs."
---
How strong is the pull between two masses, how does it change with
distance, and what does it have to do with falling objects and the
orbits you can see in the sky? Every mass in the universe pulls on every
other mass, and until 1687 nobody had a rule that answered all three
questions at once.

Newton found that rule, and it turned out to be simple enough to
write on one line.

## What does Newton's law of universal gravitation state?

**Newton's law of universal gravitation states that two bodies attract
each other with a force that is directly proportional to the product
of their masses and inversely proportional to the square of the
distance between them.**

Written out, with $r$ being the distance between the centers of the
two bodies:

$$
F = \frac{G m_1 m_2}{r^2}
$$

**The constant $G$ is the Newtonian constant of gravitation, with the
value $6.67430 \times 10^{-11}$ m³ kg⁻¹ s⁻².** It is a tiny number in
everyday units, and gravity really is a feeble force. Two electrons push
each other apart electrically about $10^{42}$ times more strongly than
their masses pull them together.

The law has a remarkable property: it is exactly the same for every pair
of masses in the universe. Two lead balls on a laboratory bench are
governed by the same rule as the Moon in its orbit.

**The inverse square is the part that makes it distinctive.** Double the
distance and the force drops to a quarter. Triple the distance and it
drops to a ninth. Newton proved something useful about it as well: a
solid ball pulls on everything outside it exactly as if all of its mass
were packed at its center. That is why you can treat the whole Earth as
a single point when you work out an orbit.

## How do you calculate the force between two masses?

Now some numbers, because the scale of $G$ is hard to feel.

Two lead spheres, each of mass 1.0 kg, sit 1.0 m apart on a bench.

$$
F = \frac{G m_1 m_2}{r^2} = \frac{6.67430 \times 10^{-11} \text{ m}^3\text{kg}^{-1}\text{s}^{-2} \times 1.0 \text{ kg} \times 1.0 \text{ kg}}{(1.0 \text{ m})^2} = 6.67 \times 10^{-11} \text{ N}
$$

**That force is about a 150-millionth of the weight of a one-gram
paperclip.** Henry Cavendish managed to measure the pull between lead
balls in 1798 all the same. He used two big ones of about 158 kg each
and a very delicate torsion balance, and the first good value of $G$
came out of his numbers.

The same law on a larger scale gives the weight you feel. The
Earth has a mass of $5.9722 \times 10^{24}$ kg and a mean radius of
$6.371 \times 10^6$ m, so a 70 kg person standing on the surface is
being pulled by:

$$
F = \frac{G M m}{R^2} = \frac{6.67430 \times 10^{-11} \times 5.9722 \times 10^{24} \times 70}{(6.371 \times 10^6)^2} = 687 \text{ N}
$$

687 N divided by 70 kg is 9.81 m/s², which is $g$. That is
the whole story of the weight on your feet: it is Newton's law with
the Earth's numbers plugged in.

## What are gravitational field strength and potential?

It is worth introducing two ideas that make gravity much easier to
think about.

**The gravitational field strength $g$ at a point is the force per unit
mass on a small test mass placed there.** For a spherical body
outside its surface, it is:

$$
g = \frac{GM}{r^2}
$$

The field strength is a vector, pointing toward the body, and its
units are newtons per kilogram, which are the same as m/s².

**The gravitational potential energy of a mass $m$ at distance $r$
from the center of a body of mass $M$ is:**

$$
U = -\frac{GMm}{r}
$$

The minus sign is not decoration. It says that the potential energy is
zero when the mass is infinitely far away, and that it drops further and
further below zero as the mass falls inward. That choice of zero is
arbitrary but harmless, because only differences in potential energy
ever show up in a calculation.

The potential itself, per unit mass, is $\Phi = -GM/r$, and the
work done by gravity in moving a mass from one radius to another is
just the difference in potential energy.

## How do you calculate the Moon's pull on Earth?

The Moon orbits the Earth at a mean distance of $3.844 \times 10^8$ m,
and the Earth orbits the Sun at $1.496 \times 10^{11}$ m. The Sun pulls
on the Earth with:

$$
F_{\text{sun}} = \frac{G M_{\text{sun}} m_{\text{earth}}}{r^2} = \frac{6.67430 \times 10^{-11} \times 1.9885 \times 10^{30} \times 5.9722 \times 10^{24}}{(1.496 \times 10^{11})^2} = 3.54 \times 10^{22} \text{ N}
$$

The Moon pulls on the Earth with:

$$
F_{\text{moon}} = \frac{G M_{\text{moon}} m_{\text{earth}}}{r^2} = \frac{6.67430 \times 10^{-11} \times 7.342 \times 10^{22} \times 5.9722 \times 10^{24}}{(3.844 \times 10^8)^2} = 1.98 \times 10^{20} \text{ N}
$$

**The Sun's pull is about 180 times stronger than the Moon's.** Yet the
tides follow the Moon more than the Sun. The reason is that a tide is
not about the strength of the pull but about the difference in the pull
across the Earth. That difference falls off much faster than the pull
itself, and it is the subject of the lesson on escape velocity and
tides.

## What is the inverse square in one line?

The scaling law has a compact form, and it is the one that makes the
worked questions easy:

$$
\frac{F_2}{F_1} = \left(\frac{r_1}{r_2}\right)^2
$$

A 70 kg person weighs 687 N at sea level, and the summit of Everest is
8,849 m higher.

*Step one, find the question:* the weight at the summit, in newtons.

*Step two, the givens:* the weight at sea level is 687 N, the radius of
the Earth is $6.371 \times 10^6$ m, and the summit is at
$6.3798 \times 10^6$ m from the center.

*Step three, the equation:* $F_2 = F_1 \left(r_1/r_2\right)^2$.

*Step four, the arithmetic:* $6.371/6.3798 = 0.99862$.
$0.99862^2 = 0.99724$. $687 \times 0.99724 = 685.1$ N.

*Step five, the check:* the radius grew by 0.138%, so the force should
fall by about twice that, and 687 N down to 685.1 N is a fall of 0.276%.
The highest mountain on Earth changes your weight by under 2 N.

## What can the law not tell you?

The law tells you how hard two masses pull and nothing else. It
says nothing about why mass attracts mass, and nothing about how fast the
pull travels.

The mistake people make is measuring $r$ from the surface instead of
from the center. A satellite 400 km up is 6,771 km from the center,
and that difference is the whole calculation.

## Your turn

**The distance between two masses is doubled. By what factor does
the gravitational force change?** It falls to one quarter, because the
force goes as $1/r^2$ and $1/2^2 = 1/4$.

**One mass is tripled. By what factor does the force change?** It
triples, because the force is proportional to the product of the
masses.

**Two spheres of mass 5 kg and 3 kg are 2 m apart. What force do
they exert on each other?** $F = 6.67430 \times 10^{-11} \times 5 \times 3
/ 4 = 2.5 \times 10^{-10}$ N.

**The gravitational field strength at the Earth's surface is 9.81
m/s². At twice the Earth's radius, what is it?** One quarter of it,
$2.45$ m/s², because the field goes as $1/r^2$ outside a spherical
body.

**Why does the potential energy of a mass near a planet carry a
minus sign?** Because the zero is chosen at infinity, so as the mass
falls inward the potential energy decreases and the kinetic energy
increases by the same amount.

## What to take away

Gravity is one rule for the whole universe: an inverse-square force
proportional to the product of two masses, with a constant
$G = 6.67430 \times 10^{-11}$ m³ kg⁻¹ s⁻². The same equation, with the
Earth's mass and radius, gives your weight, and with the Sun's gives the
orbit of the Earth. The pull grows with both masses and nothing ever
cancels it, so gravity is too weak to notice between small objects and
rules everything the size of a planet or a star.
