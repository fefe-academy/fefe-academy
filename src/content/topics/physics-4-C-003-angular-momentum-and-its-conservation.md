---
title: "Angular Momentum and Its Conservation"
level: 5
subject: physics
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Pull your arms in while you are spinning and you speed up. The quantity that stays the same while you do it is also the reason the Moon is drifting away."
---
What do angular momentum and its conservation explain? They explain these motions: a spinning ice skater pulls her arms in and speeds up, a spinning wheel slows down when a brake is applied, and a gyroscope in an aircraft holds its orientation against a turn that would flip anything else.

What decides all three is where a force acts as well as how strong it
is, because only a force that acts at a distance from the axis can
change a spin.

## What is the spin analog of momentum?

**Angular momentum is the rotational counterpart of linear momentum. It
is the product of a body's moment of inertia and its angular
velocity, and it has both a magnitude and a direction.**

$$
\vec{L} = I \vec{\omega}
$$

For a single particle moving in a circle, the angular momentum
about the center is:

$$
\vec{L} = \vec{r} \times m\vec{v}
$$

The direction of $\vec{L}$ is set by the right-hand rule: curl the
fingers of your right hand in the direction of rotation and the thumb
points along the angular momentum. That direction is conserved
too.

**The law of conservation of angular momentum is the statement
that when the net external torque on a system is zero, the total
angular momentum of that system does not change.**

Torque plays exactly the role that force plays in the linear
case:

$$
\vec{\tau} = \vec{r} \times \vec{F} \qquad\text{and}\qquad \vec{\tau} = \frac{d\vec{L}}{dt}
$$

Like linear momentum, it is conserved because of a symmetry.
**Noether's theorem states that every conservation law is associated
with a symmetry of the underlying physics, and the symmetry associated
with angular momentum is rotational invariance.** The physics of a
system is unchanged if you rotate it by any angle about any axis, and
that symmetry is what forces angular momentum to be conserved.

## How do you work through the ice skater example?

A skater is spinning at 1.5 revolutions per second with her arms and one
leg stretched out, and her moment of inertia is $3.0$ kg·m². She pulls
everything in, and her moment of inertia becomes $1.0$ kg·m². The
question is: how fast is she spinning now?

**Step one, write the conservation law.** There is very little
external torque on a spinning skater, so:

$$
L_{\text{before}} = L_{\text{after}}
$$

$$
I_1 \omega_1 = I_2 \omega_2
$$

**Step two, substitute.**

$$
3.0 \times 1.5 = 1.0 \times \omega_2
$$

$$
\omega_2 = \frac{3.0 \times 1.5}{1.0} = 4.5 \text{ rev/s}
$$

**She has tripled her spin rate.** The reason is worth spelling out,
because it is not that she has somehow created energy. Pulling mass inward
cut her moment of inertia to a third. Her angular momentum had to stay the same, so her angular velocity had to triple. The kinetic energy went up as well,
and that energy came from her muscles, which did work as they pulled her
arms inward. Top skaters really do reach 5 turns a second or a little
more.

**The same argument works for a planet and its moon.** The Moon raises
tides on the Earth, the turning Earth carries the bulges slightly ahead
of the Moon, and the pull between the bulges and the Moon passes angular
momentum from the Earth's rotation to the Moon's orbit. **As a result
the Earth's day gets about 65.7 nanoseconds longer every day, and the
Moon's orbit grows by about 3.82 centimeters per year.** That is a real,
measured effect. If it could run for long enough, the day and the month
would end up the same length, and the exchange would stop.

## What happens to angular momentum in collisions?

The reason angular momentum is worth keeping as a separate quantity
is that it is often conserved when energy is not, and it is conserved
in a different set of situations.

**The classic demonstration is a ball on a string.** Thread the string
down through a tube, swing the ball in a horizontal circle above it, and
then pull the string down from below. The ball speeds up dramatically.
The pull points straight at the axis, so it exerts no torque about it,
the angular momentum stays the same, and as the radius shrinks the ball
must speed up to compensate.

**Another famous demonstration uses a spinning wheel and a turntable.**
Someone stands on the turntable holding a spinning bicycle wheel with
its axle upright, and then turns the wheel over. The turntable begins to
turn. The wheel's angular momentum has been flipped, and the person and
the turntable have to pick up the difference, so that the total stays
exactly what it was at the start.

In collisions, the same pattern holds. **A spinning ball can pass spin
to another object, and the total angular momentum about any axis with no
external torque stays the same.** When a spinning cue ball hits an
object ball in a game of pool, the friction where they touch passes on a
little of that spin.

## How do the conservation laws work together?

It is worth putting the three conservation laws side by side,
because the pattern is the same in each case.

- **Linear momentum** is conserved when the net external force is zero, and it comes from translational symmetry.
- **Angular momentum** is conserved when the net external torque is zero, and it comes from rotational symmetry.
- **Energy** is conserved in every isolated system, and it comes from symmetry under time translation.

All three are not accidents of how the universe happens to be
built. They are consequences of the fact that the laws of physics are
the same everywhere, in every direction, and at every moment.

The practical consequence is enormous. **When a problem has more
unknowns than equations, you look for another conservation law.** In a
collision problem you almost always find one, because the forces during
the collision are enormous and last an incredibly short time, and
working out what those forces are would be hopeless.

## Your turn

**A skater spinning at 1.2 rev/s with a moment of inertia of 3.2 kg·m²
pulls her arms in, which brings it down to 0.80 kg·m². What is her new
spin rate?** $\omega_2 = 3.2 \times 1.2 / 0.80 = 4.8$ rev/s.

**A 2 kg ball on a 0.5 m string is whirled at 4 rev/s. What is its
angular momentum?** $L = mr^2\omega = 2 \times 0.5^2 \times 2\pi \times 4
= 12.6$ kg·m²/s.

**A ball on a string is whirled at 2 rev/s with a radius of 1 m and
the string is pulled in to 0.5 m. What is the new rotation rate?**
Since $L$ is conserved and $L = mr^2\omega$, the rate scales as
$1/r^2$, so the new rate is $2 \times (1/0.5)^2 = 8$ rev/s.

**A skater spins faster when she pulls her arms in. Where does the extra
kinetic energy come from?** From her muscles. They do work as they pull
her arms inward, and that work becomes kinetic energy while her angular
momentum stays the same.

**Why does a spinning top stay up when a still one falls over?** Its
angular momentum points along its axis, and the small torque from
gravity can only swing that direction slowly around. The top wobbles in a
circle instead of toppling, until friction has taken most of its spin.

## What to take away

Angular momentum is the rotational counterpart of linear momentum, and
it is conserved whenever the external torque is zero, for the same
reason that linear momentum is conserved when the external force is
zero. That conservation is what lets a skater triple her spin rate
and lets the Earth and Moon trade rotation for orbital size. The
three conservation laws together are the practical toolkit for
collisions, where the forces are too large and too brief to calculate.
