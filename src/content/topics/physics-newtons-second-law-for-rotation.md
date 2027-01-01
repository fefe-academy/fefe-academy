---
title: "Newton's Second Law for Rotation"
level: 4
subject: physics
unit: "D"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Force makes things speed up, and torque makes them spin up. Replace mass by moment of inertia, and the law you know works for wheels, pulleys and yo-yos."
---
Pull a sheet of toilet paper slowly and the roll turns. Yank it, and the sheet tears off. Everyone has learned this by the age of four, and hardly anyone can say why it works. And there's a second mystery. With a full roll it tears easily, but when the roll's nearly empty, it unwinds halfway across the bathroom, however hard you yank. The answer is Newton's second law, in the version for things that turn.

## The same law in other words

You know that a force on a door works best far from the hinges. The torque is $\tau = rF\sin\theta$. What does it do to a body that's free to turn? Look at a single mass $m$ at the distance $r$ from the axis, pushed along its circle. $F = ma$, and $a = \alpha r$, where $\alpha$ is the angular acceleration. Multiply by $r$: $rF = mr^2\alpha$. On the left is the torque, and on the right the moment of inertia. Add up all the pieces of the body, and it's

$$
\sum\tau = I\alpha
$$

You can translate every formula with a dictionary:

| Straight line | Rotation |
|---|---|
| $x$, $v$, $a$ | $\theta$, $\omega$, $\alpha$ |
| $m$ | $I$ |
| $F$ | $\tau$ |
| $F = ma$ | $\tau = I\alpha$ |
| $v = v_0 + at$ | $\omega = \omega_0 + \alpha t$ |
| $K = \frac{1}{2}mv^2$ | $K = \frac{1}{2}I\omega^2$ |
| $W = Fd$ | $W = \tau\theta$ |
| $P = Fv$ | $P = \tau\omega$ |

And between the columns there's a bridge, for a point at the distance $r$: $s = r\theta$, $v = r\omega$ and $a = r\alpha$. These only work in radians.

**Example 1.** A potter's wheel is a disk of 40 kg with a radius of 0.30 m. You push along its edge with 25 N. $I = \frac{1}{2} \times 40 \times 0.09 = 1.8$ kg·m² and $\tau = 0.30 \times 25 = 7.5$ N·m, so $\alpha = 4.2$ rad/s². After 5 s, it turns at 21 rad/s, or 200 turns per minute.

## Ropes and real pulleys

Until now, pulleys were "light", and the tension was the same on both sides. A pulley with mass needs a torque to speed up. So the two tensions have to be **different**.

**Example 2.** A bucket of 3.0 kg hangs from a rope wound around a wooden drum, a cylinder of 8.0 kg with a radius of 0.15 m. You let go. How fast does it fall?

Two bodies, two equations, one link:
- Bucket, positive downward: $mg - T = ma$
- Drum: $TR = \frac{1}{2}MR^2\,\alpha$
- The rope doesn't slip: $a = R\alpha$

Put the third into the second: $T = \frac{1}{2}Ma$. The radius drops out. With that,

$$
mg = \left(m + \tfrac{1}{2}M\right)a \quad\Rightarrow\quad a = \frac{3.0 \times 9.8}{3.0 + 4.0} = 4.2 \text{ m/s}^2 \qquad T = 4.0 \times 4.2 = 16.8 \text{ N}
$$

The drum acts as if it were a mass of 4.0 kg hanging in the way. And look at the tension. The bucket weighs 29.4 N, and the rope only pulls with 16.8. If it pulled with the whole weight, the bucket wouldn't accelerate at all.

![A bucket hangs from a rope wound around a drum. The bucket has two force arrows, its weight and the smaller tension, and the drum has the tension at its rim and a curved arrow for the angular acceleration.](/figures/drum-bucket.svg)

**Example 3.** Masses of 5.0 kg and 3.0 kg hang on either side of a pulley that's a disk of 4.0 kg. Now there are two tensions:
- $m_1g - T_1 = m_1a$
- $T_2 - m_2g = m_2a$
- $(T_1 - T_2)R = \frac{1}{2}MR^2\frac{a}{R}$, so $T_1 - T_2 = \frac{1}{2}Ma$

Add all three. The tensions disappear:

$$
a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac{1}{2}M} = \frac{2.0 \times 9.8}{10} = 1.96 \text{ m/s}^2
$$

$T_1 = 5.0(9.8 - 1.96) = 39.2$ N and $T_2 = 3.0(9.8 + 1.96) = 35.3$ N. The difference, 3.9 N, is what turns the pulley. With a light pulley, it'd be 2.45 m/s².

![Two different masses hang from a rope over a heavy pulley. The tension on the side of the larger mass is drawn longer than on the other side, and a curved arrow shows how the pulley turns.](/figures/heavy-pulley.svg)

## Back to the roll

When you pull slowly, the roll needs only a tiny $\alpha$, and so only a tiny force. Yank it, and the edge of the roll should suddenly have the acceleration $a$ of your hand. The force for that is $F = \frac{I\alpha}{R} = \frac{I\,a}{R^2}$, about $\frac{1}{2}Ma$. With a full roll, $M$ is large, and the paper tears before the roll has started to move. When it's nearly empty, there's hardly any mass left, so the force stays small, and the paper holds. That's how half of it ends up on the floor.

## Braking a wheel

**Example 4.** A flywheel with $I = 12$ kg·m² turns at 600 turns per minute, and it has to stop in 30 s. $\omega_0 = 62.8$ rad/s, $\alpha = -2.09$ rad/s², and the brake has to exert $\tau = 25$ N·m. Meanwhile it turns $\theta = \frac{1}{2} \times 62.8 \times 30 = 942$ rad, or 150 times. The heat in the brake is $\tau\theta = 23.7$ kJ, and that's just the $\frac{1}{2}I\omega^2$ it had.

## Your turn

**What plays the part of mass in rotation, and what the part of force?** The moment of inertia and the torque.

**A rope runs over a heavy pulley that's speeding up. Is the tension the same on both sides?** No. The difference between the tensions, times the radius, is the torque that speeds it up.

**When would it be the same?** If the pulley has no mass, or if it turns at constant speed without friction.

**You let a bucket fall on a rope that unwinds from a drum. Why doesn't it fall with $g$?** The rope holds it back, because part of the weight is used to get the drum turning.

**In which units does $a = r\alpha$ work?** With $\alpha$ in radians per second squared.

## What to take away

A net torque gives a body an angular acceleration: $\sum\tau = I\alpha$. Every formula for motion on a line has a twin for rotation, with $I$ in place of $m$ and $\tau$ in place of $F$. For ropes and pulleys, write one equation for each body, and link them with $a = R\alpha$. If a pulley has mass, the tensions on its two sides are different.
