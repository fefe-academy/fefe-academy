---
title: "Refraction in Plates and Prisms"
level: 5
subject: physics
unit: "G"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Light enters a piece of glass, bends, crosses it and bends again. Follow the ray angle by angle through windows, prisms and fibers."
---
Look at the edge of a thick window, or at a pencil behind a glass block. The world seems cut and shifted. Now look through a triangular prism, and besides moving, the edges of things have colors. In both cases the light has done the same: refraction on the way in and refraction on the way out. The difference is only whether the two faces are parallel.

## What do you need?

**Snell's law**, on each surface:

$$
n_1\sin\theta_1 = n_2\sin\theta_2
$$

with angles from the **normal**. $n = \frac{c}{v}$. Entering a medium with a larger $n$, the ray moves toward the normal. The frequency doesn't change, and $\lambda = \frac{\lambda_0}{n}$.

If the light goes from a larger $n$ to a smaller one, there is a **critical angle** beyond which it can't leave, and everything is reflected:

$$
\sin\theta_c = \frac{n_2}{n_1}
$$

For glass with $n = 1.5$ in air, $\theta_c = 41.8°$.

## What happens in a plate with parallel faces?

The angle of refraction at the first face is the angle of incidence at the second, because the normals are parallel. So the ray leaves with the **same angle** with which it entered. It isn't deflected, only **shifted**.

![A ray enters a glass plate with parallel faces, bends toward the normal, crosses it and leaves parallel to its original direction, displaced sideways by a distance d.](/figures/plate.svg)

The shift: inside, the ray travels $L = \frac{e}{\cos\theta_2}$, where $e$ is the thickness, and it is $\theta_1 - \theta_2$ away from its first direction:

$$
d = \frac{e\sin(\theta_1 - \theta_2)}{\cos\theta_2}
$$

**Problem 1.** A ray hits a glass plate 5 cm thick with $n = 1.5$ at 60°. Find the angles, the shift and the time to cross it.

$\sin\theta_2 = \frac{0.866}{1.5} = 0.577$: $\theta_2 = 35.3°$. It leaves at 60°. $L = \frac{5}{\cos 35.3°} = 6.12$ cm. $d = 6.12\sin 24.7° = 2.56$ cm. $t = \frac{nL}{c} = \frac{1.5 \times 0.0612}{3 \times 10^8} = 3.1 \times 10^{-10}$ s.

**Several layers.** Water on glass, with parallel faces: $n_1\sin\theta_1 = n_2\sin\theta_2 = n_3\sin\theta_3$. The product stays the same through all the layers, so the last angle doesn't depend on those in between.

## And in a prism?

The faces make an angle $A$, the **angle of the prism**. Inside, by geometry of the triangle:

$$
A = r_1 + r_2
$$

where $r_1$ is the angle of refraction at the first face and $r_2$ that of incidence at the second. The total deviation, with an entry angle $i_1$ and an exit angle $i_2$:

$$
\delta = i_1 + i_2 - A
$$

![A prism with an angle A at the top. A ray enters on the left and is bent toward the base, crosses the prism and is bent again toward the base as it leaves. The angles of each face and the total deviation are marked.](/figures/prism.svg)

**The method:** Snell at the first face, $r_2 = A - r_1$, check whether there is total reflection, Snell at the second face, deviation.

**Problem 2.** A prism with $A = 60°$ and $n = 1.5$ receives a ray at 45°. Find the exit angle and the deviation.

$\sin r_1 = \frac{\sin 45°}{1.5} = 0.471$: $r_1 = 28.1°$. $r_2 = 31.9°$, below 41.8°, so it leaves. $\sin i_2 = 1.5\sin 31.9° = 0.792$: $i_2 = 52.4°$. $\delta = 45 + 52.4 - 60 = 37.4°$.

**Minimum deviation.** If you turn the prism, $\delta$ passes through a minimum when the path is symmetrical: $i_1 = i_2$, $r_1 = r_2 = \frac{A}{2}$. Then

$$
n = \frac{\sin\frac{A + \delta_m}{2}}{\sin\frac{A}{2}}
$$

It is one of the most precise ways of measuring $n$. For the prism above, $i = \sin^{-1}(1.5 \times 0.5) = 48.6°$ and $\delta_m = 37.2°$.

**Problem 3. The ray that can't leave.** With what angle must it enter the prism of problem 2 so as not to leave through the second face? $r_2 \geq 41.8°$, so $r_1 \leq 18.2°$: $\sin i_1 \leq 1.5\sin 18.2° = 0.468$, $i_1 \leq 27.9°$.

**Problem 4. Mirrors without silver.** In a prism of glass with angles of 45°, 45° and 90°, a ray enters perpendicular to a short side and hits the long one at 45° > 41.8°. Total reflection. It turns by 90° without losing light. Binoculars and cameras use this.

### Where do the colors come from?

The index depends a little on the color. In a common glass, $n = 1.513$ for red and $1.532$ for violet. In a plate, all colors leave parallel and overlap. In a prism, each leaves in its own direction: **dispersion**. For $A = 60°$ and an entry at 45°, red is deflected 38.5° and violet 40.1°. Raindrops do it too, and you get a rainbow.

## Your turn

**How does a ray leave a plate with parallel faces?** Parallel to its original direction, only shifted sideways.

**How are the two angles inside a prism related to its own angle?** They add up to the angle of the prism: $r_1 + r_2 = A$.

**What must you check before you calculate the exit angle from a prism?** Whether the angle inside is larger than the critical one. If it is, the ray is totally reflected.

**Why does a prism separate the colors, and a window doesn't?** Each color has its own index. In a window all leave parallel, and in a prism each leaves at a different angle.

**When is the deviation of a prism smallest?** When the ray crosses it symmetrically, with equal entry and exit angles.

## What to take away

Use Snell's law at each face, with angles from the normal, and geometry between them. In a plate, the ray leaves parallel to how it came, shifted by a distance that depends on the thickness. In a prism, $r_1 + r_2 = A$, and the deviation is $i_1 + i_2 - A$, smallest when the path is symmetrical. Whenever light goes toward a smaller index, compare the angle with the critical one. As the index depends on the color, prisms spread white light.
