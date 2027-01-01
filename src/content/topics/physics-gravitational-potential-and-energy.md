---
title: "Gravitational Potential and Energy"
level: 5
subject: physics
unit: "A"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A number at each point of space tells you how much energy it takes to be there. With it you calculate escape speeds and trips between planets without a single vector."
---
Adding fields means adding arrows, with components, angles and signs. Isn't there a quantity that describes the same thing with ordinary numbers? There is. It is called potential, and it is like the height on a map. If you know the height of two places, you know how much it costs to go from one to the other, whatever road you take. Around a planet, space has a shape like a well, and we live at the bottom.

## What is gravitational potential energy?

It is the energy of a mass $m$ because of its position near another, $M$:

$$
U = -G\frac{Mm}{r}
$$

It comes from integrating the force from $r$ to infinity. The zero is infinitely far away, so any nearer place is negative. $U$ grows as you move away, from very negative to zero.

Near the ground this formula gives $\Delta U = mgh$ again: $GMm\left(\frac{1}{R} - \frac{1}{R + h}\right) = GMm\frac{h}{R(R + h)} \approx m\frac{GM}{R^2}h$. But if $h$ is comparable to $R$, $mgh$ is wrong.

## What is the potential?

The potential energy per unit of mass:

$$
V = \frac{U}{m} = -G\frac{M}{r}
$$

It is a **scalar**. For several masses, just add:

$$
V = -G\left(\frac{M_1}{r_1} + \frac{M_2}{r_2} + \dots\right)
$$

**Equipotential surfaces** join points with the same potential. Around a sphere, they are spheres with the same center. The field is always **perpendicular** to them and points toward lower potential. Moving along one costs no work.

![On the left, a planet with circular equipotential lines and arrows of the field perpendicular to them. On the right, the graph of the potential, a well that rises toward zero far away.](/figures/potential.svg)

**Problem 1.** $m_1 = 5$ kg at (0, 0) and $m_2 = 8$ kg at (4, 0) m. Find the potential at $P(0, 3)$ and at $Q(2, 0)$, and the work of the field when 2 kg go from $P$ to $Q$.

$V_P = -G\left(\frac{5}{3} + \frac{8}{5}\right) = -3.27G$. $V_Q = -G\left(\frac{5}{2} + \frac{8}{2}\right) = -6.5G$.

$W = 2(V_P - V_Q) = 2 \times 3.23G = 4.31 \times 10^{-10}$ J. Positive: the masses pull it there.

Compare it with the vectors that the field needed.

### Can the field be zero and the potential not?

Yes. Halfway between two equal masses the field is zero, but the potential is $-\frac{2GM}{a}$. A zero field means that the potential is **flat** there, like the ground at the top of a hill. It doesn't mean that the height is zero.

## How do you launch something upward?

Without air resistance, mechanical energy is conserved:

$$
\frac{1}{2}mv_1^2 - \frac{GMm}{r_1} = \frac{1}{2}mv_2^2 - \frac{GMm}{r_2}
$$

**Problem 2.** With what speed must you launch an object vertically from the ground to reach a height of $h = R$?

At the top $v_2 = 0$, and $r_2 = 2R$: $\frac{1}{2}v^2 = GM\left(\frac{1}{R} - \frac{1}{2R}\right) = \frac{GM}{2R} = \frac{gR}{2}$. $v = \sqrt{gR} = 7{,}900$ m/s. With $mgh$ you would get 11,200 m/s, a serious error.

Use $GM = gR^2$ whenever the problem gives you $g$ and $R$ instead of $M$.

## What is the escape speed?

The speed with which it reaches infinity with nothing left, $E = 0$:

$$
\frac{1}{2}mv_e^2 = \frac{GMm}{R} \quad \Rightarrow \quad v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2g_0R}
$$

For the Earth, 11.2 km/s. For the Moon, 2.4 km/s, less than the speed of some gas molecules. That is why the Moon has lost its atmosphere.

**Problem 3. How small is a black hole?** If $v_e = c$, then $R = \frac{2GM}{c^2}$. With the mass of the Sun: $\frac{2 \times 6.67 \times 10^{-11} \times 2 \times 10^{30}}{9 \times 10^{16}} = 2{,}960$ m, about 3 km. This simple calculation happens to give the same result as Einstein's theory.

**Problem 4. Falling from space.** An asteroid, almost at rest very far away, falls on the Earth. It arrives with the escape speed, 11.2 km/s, since it does the same trip backward. If it already had 15 km/s, then $v = \sqrt{15^2 + 11.2^2} = 18.7$ km/s. You add the squares and not the speeds.

## Your turn

**Why is gravitational potential energy negative?** The zero is at infinity, and you have to give energy to a mass to take it there. So anywhere closer it must have less than zero.

**What advantage does the potential have over the field when there are several masses?** It is a scalar, so you add ordinary numbers and don't need components.

**How much work does it take to move a mass along an equipotential surface?** None, because the potential doesn't change. The field is perpendicular to the displacement.

**Does the escape speed depend on the mass of the rocket?** It doesn't. The mass cancels, and only that of the planet and the distance to its center matter.

**When is $mgh$ not good enough?** When the height isn't small compared with the radius of the planet, because the field changes along the way.

## What to take away

The potential energy of two masses is $-GMm/r$, zero at infinity and negative near the planet. Divide by $m$ and you have the potential, a scalar that you add for several masses. The work of the field is $m(V_A - V_B)$. For launches and falls, use the conservation of energy with $-GMm/r$. If the total energy reaches zero the object escapes, and that gives $v_e = \sqrt{2GM/R}$.
