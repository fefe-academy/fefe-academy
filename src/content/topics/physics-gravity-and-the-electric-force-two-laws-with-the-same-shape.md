---
title: "Gravity and the Electric Force: Two Laws with the Same Shape"
level: 4
subject: physics
unit: "B"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One holds the planets, the other holds atoms. Their formulas look like twins, and yet one of them is stronger than the other by a one with 39 zeros."
---
In 1785, Charles-Augustin de Coulomb hung a thin needle from a silver wire in Paris and watched how charged balls pushed it aside. Thirteen years later, Henry Cavendish hung a wooden rod from a wire in a shed near London and watched how large lead balls pulled it. They'd never worked together. They were measuring two completely different things, with almost the same instrument. And both found the same law.

## The same shape

$$
F_g = G\,\frac{m_1m_2}{r^2} \qquad\qquad F_e = k\,\frac{|q_1q_2|}{r^2}
$$

with $G = 6.67 \times 10^{-11}$ N·m²/kg² and $k = 9.0 \times 10^9$ N·m²/C².

Look at what they share:

- The force acts at a distance, along the line between the bodies. It's a **central force**.
- It's proportional to both masses, or to both charges.
- It falls with the square of the distance. Twice as far means a quarter, and three times as far a ninth.
- The two bodies pull on each other with equal and opposite forces, however different they are.

Why the square? Imagine that something spreads out evenly from a point in all directions. At a distance $r$ it's spread over a sphere of area $4\pi r^2$. So it gets thinner with $\frac{1}{r^2}$, like the light of a lamp.

![Lines spread out from a point through one square at distance r, four squares at distance two r and nine squares at distance three r, so that each square receives a quarter and a ninth of the lines.](/figures/inverse-square.svg)

## And the differences?

| | Gravity | Electric force |
|---|---|---|
| acts on | everything with mass | only charges |
| direction | always pulls | pulls or pushes |
| can be shielded | no | yes, with a metal box |
| constant | tiny | huge |
| depends on what's in between | no | yes, in water it's 80 times weaker |

The second row changes the world. Charges come in two kinds that cancel each other. A mountain holds an unimaginable number of protons and electrons, and from outside, you don't notice any of them. Masses never cancel. They only add up, so at large scales gravity wins, although it's so weak.

## How weak is it, really?

**Example 1.** A hydrogen atom is a proton and an electron, $5.3 \times 10^{-11}$ m apart. Compare the two forces.

1. Electric: $F_e = \frac{9.0 \times 10^9 \times (1.6 \times 10^{-19})^2}{(5.3 \times 10^{-11})^2} = 8.2 \times 10^{-8}$ N.
2. Gravity: $F_g = \frac{6.67 \times 10^{-11} \times 1.67 \times 10^{-27} \times 9.11 \times 10^{-31}}{(5.3 \times 10^{-11})^2} = 3.6 \times 10^{-47}$ N.
3. The ratio is $\frac{F_e}{F_g} = 2.3 \times 10^{39}$.

The distance cancels in the ratio, so it's the same at any distance. And you can see it without a laboratory: a small magnet picks up a paper clip, and it's winning against the entire Earth.

**Example 2.** Suppose that in two people of 70 kg, one meter apart, only one electron in a billion were missing. A person has about $2.3 \times 10^{28}$ electrons, so each would have a charge of $2.3 \times 10^{19} \times 1.6 \times 10^{-19} = 3.7$ C. They'd push each other apart with $\frac{9.0 \times 10^9 \times 3.7^2}{1^2} = 1.2 \times 10^{11}$ N, which is the weight of twelve million tons. That's how well the charges in you are balanced.

## Adding several forces

If there are more than two bodies, each pair acts as if the others weren't there, and the forces add as vectors. This is called **superposition**, and it's true for both.

**Example 3.** Two charges lie on a line: $+4.0$ µC at $x = 0$ and $+1.0$ µC at $x = 30$ cm. Where can you put a third charge so that it feels no force? It has to be between them, where the two push in opposite directions, and nearer to the small one:

$$
\frac{4.0}{x^2} = \frac{1.0}{(30 - x)^2} \quad\Rightarrow\quad \frac{2}{x} = \frac{1}{30 - x} \quad\Rightarrow\quad x = 20 \text{ cm}
$$

Neither the constant $k$ nor the third charge matters. For the Earth and the Moon, the same calculation with masses gives the point where a spacecraft is pulled equally by both, nine tenths of the way there.

## What do they do to motion?

If a small body goes around a large one, either force can play the part of the centripetal force:

$$
G\frac{Mm}{r^2} = \frac{mv^2}{r} \;\Rightarrow\; v = \sqrt{\frac{GM}{r}} \qquad\qquad k\frac{e^2}{r^2} = \frac{mv^2}{r} \;\Rightarrow\; v = \sqrt{\frac{ke^2}{mr}}
$$

In the first, the mass of the satellite cancels. In the second it doesn't, because the charge and the mass of a body have nothing to do with each other. That gravity treats everything the same, a feather and a hammer, is unique to it. Einstein built a whole theory on that one fact.

## Your turn

**What do the two laws have in common?** Both act along the line between the bodies, are proportional to the product of a property of each, and fall with the square of the distance.

**Why does gravity rule among the stars if it's so much weaker?** Large bodies have as many positive charges as negative ones, so the electric forces cancel. Masses always add up.

**The distance between two charges is cut to a third. What happens to the force?** It becomes nine times as large.

**In the ratio of the electric force to gravity between two particles, what role does the distance play?** None. Both have $r^2$ below, so it cancels.

**Why does the mass of a satellite not matter for its orbit, while the mass of an electron does?** In gravity, the same mass appears in the force and in the acceleration, so it cancels. The electric force depends on the charge, which has nothing to do with the mass.

## What to take away

Gravity and the electric force have the same form: a constant times the product of two properties over the square of the distance. They differ in that charge has two signs and can cancel, while mass can't, and that the electric force is about $10^{39}$ times as strong in an atom. Several forces add as vectors. With either of them, a body can go around another one in a circle.
