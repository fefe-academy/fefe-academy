---
title: "Energy Diagrams: Reading a Potential Curve"
level: 4
subject: physics
unit: "E"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Draw the potential energy against the position, add one horizontal line, and you can see where a body can go, where it turns back and where it will stay."
---
Lay a marble in a soup bowl, and it stays there. Put it on top of an upside-down bowl, and with a lot of patience it stays there too, until somebody in the next room closes a door. On the table, it just lies wherever you put it. In all three places, the marble is at rest and the forces on it cancel. But nobody would say that the three are the same. What's different can be read off a drawing in two seconds.

## A landscape of energy

When all the forces are conservative, a body has a potential energy $U$ that depends only on where it is. Draw $U$ against $x$. For a marble on a track, that curve looks just like the track itself, because $U = mgh$. But you can draw the same thing for a spring, for two atoms or for a planet, where there's no track to see.

Now draw the total energy $E$ as a **horizontal line**. It's horizontal because it's conserved. And then you can read everything off:

$$
K = E - U(x)
$$

- The **gap** between the line and the curve is the kinetic energy. A large gap means fast, and a small one means slow.
- Where the curve meets the line, $K = 0$. The body stops there and turns back. It's a **turning point**.
- Where the curve is above the line, $K$ would be negative. The body can't get there. It's a **forbidden region**.

![A wavy potential energy curve with a horizontal line for the total energy. The places where they cross are marked as turning points, the gap between them is the kinetic energy, and the region where the curve rises above the line is shaded as forbidden.](/figures/energy-landscape.svg)

**Example 1.** A cart of 2.0 kg rolls on a track with hills. At $x = 0$ it has $U = 10$ J and $v = 5.0$ m/s. So $E = 10 + 25 = 35$ J. Farther on come a valley with $U = 4$ J, a hill with $U = 30$ J and another with $U = 50$ J.
- In the valley: $K = 31$ J, $v = 5.6$ m/s.
- On the first hill: $K = 5$ J, $v = 2.2$ m/s. It just gets over it.
- It never gets over the second one. It turns back where the curve reaches 35 J.

## Where's the force?

The force is hidden in the **slope**. To move a body by $\Delta x$ against a force, you need the energy $\Delta U = -F\,\Delta x$. So

$$
F = -\frac{dU}{dx}
$$

The minus sign says that the force points **downhill**. If the curve rises to the right, it pushes to the left. The steeper it is, the stronger. Check it with what you know: for a spring, $U = \frac{1}{2}kx^2$ gives $F = -kx$, which is Hooke's law.

**Example 2.** A particle has $U = 3x^2 - x^3$ in joules. The force is $F = -6x + 3x^2$. At $x = 1$ m it's $-3$ N, so it's pushed back to the left. At $x = 3$ m it's $+9$ N, and it's pushed away to the right.

## Three kinds of rest

A body can stay at rest where $F = 0$, so where the curve is flat. There are three cases:

| Shape of the curve | Push it a little, and | Equilibrium |
|---|---|---|
| bottom of a valley | it comes back | stable |
| top of a hill | it goes away | unstable |
| level | it stays at the new place | neutral |

In the second example, $F = 0$ at $x = 0$ and at $x = 2$ m. The second derivative, $U'' = 6 - 6x$, is $+6$ at the first and $-6$ at the second. So the first one is a valley and the second one a peak, with a height of $U(2) = 4$ J. With less than 4 J, the particle swings back and forth in the valley. With more, it gets over the hill and never comes back.

![Three marbles: one at the bottom of a bowl, one on top of an upside-down bowl and one on a flat table, each with arrows that show what happens after a small push.](/figures/three-rests.svg)

## Two atoms

This is the most important curve in chemistry. Bring two atoms together. From far away they attract each other, so the curve goes down. When they're too close, they push each other apart, and it goes up like a wall. In between there's a valley.

![The potential energy of two atoms against their distance. A steep wall on the left, a deep valley at the bond length and a slow rise to zero on the right. A horizontal line near the bottom shows the energy of a molecule that vibrates.](/figures/atom-valley.svg)

The place of the lowest point is the **bond length**, and its depth is the **bond energy**. For hydrogen, that's $7.4 \times 10^{-11}$ m and $7.2 \times 10^{-19}$ J, or 4.5 eV. To break the molecule, you have to lift it out of the valley.

And now look at the shape. On the left it's steep, and on the right gentle. So if you heat a solid, its atoms swing farther, and the middle of the swing moves to the right, where there's more room. That's why things get longer when they're warm. The expansion joint in a bridge is there because a curve is lopsided.

## Your turn

**What's the gap between the line of the total energy and the curve?** The kinetic energy at that place.

**What happens at a turning point?** The body stops for an instant and goes back, because all its energy is potential there.

**The curve of $U$ rises steeply to the right. Which way does the force point?** To the left, downhill, and it's strong.

**How do you recognize a stable equilibrium on the curve?** It's the bottom of a valley. After a small push, the force brings the body back.

**Can a body be found where $U$ is greater than $E$?** Not in the physics of large things. Its kinetic energy would have to be negative.

## What to take away

In an energy diagram, the curve is $U(x)$ and the total energy is a horizontal line. The gap is the kinetic energy, the crossings are the turning points, and the body can't go where the curve lies above the line. The force is minus the slope of the curve. Valleys are stable places and peaks are unstable ones. The curve for two atoms shows how long and how strong their bond is.
