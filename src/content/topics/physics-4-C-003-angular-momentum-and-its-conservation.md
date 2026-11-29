---
title: "Angular Momentum and Its Conservation"
level: 4
subject: physics
unit: "C"
order: 3
status: "available"
video: null
duration: null
cover: "Pull your arms in while spinning and you speed up. The reason is a conserved quantity that most people never meet, and it is the same reason the Moon is drifting away."
---
A spinning ice skater pulls her arms in and speeds up. A spinning
wheel slows down when a brake is applied. A gyroscope in an aircraft
holds its orientation against a turn that would flip anything else.

And none of that involves a force in the ordinary sense.

## The spin analogue of momentum

**Angular momentum is the rotational counterpart of linear momentum. It
is the product of a body's moment of inertia and its angular
velocity, and it has both a magnitude and a direction.**


$$
\vec{L} = I \vec{\omega}
$$


And for a single particle moving in a circle, the angular momentum
about the center is:


$$
\vec{L} = \vec{r} \times m\vec{v}
$$


And the direction of $\vec{L}$ is set by the right-hand rule: curl the
fingers of your right hand in the direction of rotation and the thumb
points along the angular momentum. And that direction is conserved
too.

**And the law of conservation of angular momentum is the statement
that when the net external torque on a system is zero, the total
angular momentum of that system does not change.**

And torque plays exactly the role that force plays in the linear
case:


$$
\vec{\tau} = \vec{r} \times \vec{F} \qquad\text{and}\qquad \vec{\tau} = \frac{d\vec{L}}{dt}
$$


And like linear momentum, it is conserved because of a symmetry.
**Noether's theorem states that every conservation law is associated
with a symmetry of the underlying physics, and the symmetry associated
with angular momentum is rotational invariance.** The physics of a
system is unchanged if you rotate it by any angle about any axis, and
that symmetry is what forces angular momentum to be conserved.

## A worked example: the ice skater

And now the classic, and it is worth doing properly because the
arithmetic is so clean.

A skater is spinning at 5.0 revolutions per second with her arms
extended, and her moment of inertia is $1.2$ kg·m². And she pulls
her arms in, and her moment of inertia becomes $0.40$ kg·m². And the
question is: how fast is she spinning now?

**Step one, write the conservation law.** There is very little
external torque on a spinning skater, so:


$$
L_{before} = L_{after}
$$



$$
I_1 \omega_1 = I_2 \omega_2
$$


**Step two, substitute.**


$$
1.2 \times 5.0 = 0.40 \times \omega_2
$$



$$
\omega_2 = \frac{1.2 \times 5.0}{0.40} = 15.0 \text{ rev/s}
$$


**And she has tripled her spin rate.** And the reason is worth
spelling out, because it is not that she has somehow created energy.
She has pulled mass inward, and the moment of inertia went down by a
factor of three, and the angular momentum had to stay the same, so
the angular velocity had to go up by a factor of three. And the
kinetic energy went up as well, and that energy came from her muscles
doing work against the centrifugal tendency.

**And the same argument runs the other way.** And that is what happens
when a spinning body sheds mass. A spinning wheel with a hole in the
rim slows down as the hole is drilled out, because the moment of
inertia goes down while the angular momentum has to stay constant. And
the same thing happens to the Earth-Moon system: the Moon raises tides
on the Earth, and by Newton's third law the Earth raises tides on the
Moon, and the torque from those tides transfers angular momentum from
the Earth's rotation to the Moon's orbit. **And as a result the Earth's
day lengthens by about 65.7 nanoseconds per day, and the Moon's orbit
grows by about 3.82 centimeters per year.** And that is a real,
measured effect, and it is why the Moon will eventually stop receding
and the rotation will stop slowing.

## Angular momentum in collisions

And the reason angular momentum is worth keeping as a separate quantity
is that it is often conserved when energy is not, and it is conserved
in a different set of situations.

**And the classic demonstration is a ball on a string.** Take a heavy
ball on a string, set it swinging in a horizontal circle, and then let
the string wind up onto the stick. The ball speeds up dramatically, and
it does so because the tension force pulls inward, and the inward
force exerts a torque about the axis of the stick, but that torque has
no component along the vertical axis. And so the component of angular
momentum along the vertical axis is unchanged, and as the radius
shrinks the ball must speed up to compensate.

**And the same thing happens with a spinning person and a mass on a
rope.** And there is a famous demonstration in which a student stands
on a platform holding a spinning wheel, and the platform turns the
other way when the wheel is turned. And the total angular momentum of
the system stays at zero.

And in collisions, the same pattern holds. **A spinning ball can
transfer spin to another object, and the total angular momentum about
any axis with no external torque stays the same.** And that is why a
cue ball striking an object ball off-center imparts spin to the
object ball, which is why a masse shot curves.

## The conservation laws together

And it is worth putting the three conservation laws side by side,
because the pattern is the same in each case.

- **Linear momentum** is conserved when the net external force is zero, and it comes from translational symmetry.
- **Angular momentum** is conserved when the net external torque is zero, and it comes from rotational symmetry.
- **Energy** is conserved in every closed system, and it comes from symmetry under time translation.

And all three are not accidents of how the universe happens to be
built. They are consequences of the fact that the laws of physics are
the same everywhere, in every direction, and at every moment.

And the practical consequence is enormous. **When a problem has more
unknowns than equations, you look for another conservation law.** And
in a collision problem you almost always find one, because the forces
during the collision are enormous and last an incredibly short time,
and working out what those forces are would be hopeless.

## Your turn

**A: a skater spinning at 4.0 rev/s with a moment of inertia of 0.80
kg·m² pulls her arms in to 0.20 kg·m². What is her new spin rate?**
$\omega_2 = 0.80 \times 4.0 / 0.20 = 16$ rev/s.

**A: a 2 kg ball on a 0.5 m string is whirled at 4 rev/s. What is its
angular momentum?** $L = mr^2\omega = 2 \times 0.5^2 \times 2\pi \times 4
= 12.6$ kg·m²/s.

**A: a ball on a string is whirled at 2 rev/s with a radius of 1 m and
the string is pulled in to 0.5 m. What is the new rotation rate?**
Since $L$ is conserved and $L = mr^2\omega$, the rate scales as
$1/r^2$, so the new rate is $2 \times (1/0.5)^2 = 8$ rev/s.

**A: why does a spinning skater's breathing matter when she pulls her
arms in?** Because her diaphragm and her chest muscles exert a torque
on the rest of her body, and that torque has a component along the
vertical axis, which changes the angular momentum of the parts but not
of the whole.

**A: a tall ladder falls over. Which way does the center of mass go
after it hits the ground?** It comes to rest lower than where it
started, because some of the potential energy became heat and sound
and deformation, and the angular momentum about the point of contact
was carried away by the ground.

## What to take away

Angular momentum is the rotational counterpart of linear momentum, and
it is conserved whenever the external torque is zero, for the same
reason that linear momentum is conserved when the external force is
zero. And that conservation is what lets a skater triple her spin rate
and lets the Earth and Moon trade rotation for orbital size. And the
three conservation laws together are the practical toolkit for
collisions, where the forces are too large and too brief to calculate.
