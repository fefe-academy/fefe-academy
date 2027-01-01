---
title: "Charges Moving in a Uniform Electric Field"
level: 5
subject: physics
unit: "B"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Between two plates, a charge moves like a stone in the air. Reuse everything about falls and throws to aim an electron beam."
---
Before flat screens, every television had a gun pointed at you. It fired electrons that crossed the tube, and electric fields or magnets bent the beam so that it struck exactly the right point, millions of times per second. To design it, engineers used the same equations that describe a ball thrown from a balcony. They only changed the 9.8.

## Why is it like gravity?

In a uniform field the force is constant, $\vec{F} = q\vec{E}$, so the acceleration is too:

$$
\vec{a} = \frac{q\vec{E}}{m}
$$

There are two differences. Here the acceleration depends on the particle, since the mass doesn't cancel. And negative charges "fall upward", against the field.

**Can you ignore the weight?** For an electron in a modest 1,000 V/m, $a = \frac{1.6 \times 10^{-19} \times 1{,}000}{9.1 \times 10^{-31}} = 1.76 \times 10^{14}$ m/s². Next to that, 9.8 is nothing. With droplets of oil or charged dust, you do have to include it.

## What if it moves along the field?

It is a straight-line motion with constant acceleration. Often energy is faster:

$$
\frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 = q(V_1 - V_2)
$$

**Problem 1. Stopping an electron.** An electron enters a field of 500 V/m at $4 \times 10^6$ m/s, moving in the direction of the field. How far does it get?

The force on it is backward. $\frac{1}{2}mv^2 = eEd$: $d = \frac{9.1 \times 10^{-31} \times 1.6 \times 10^{13}}{2 \times 1.6 \times 10^{-19} \times 500} = 0.091$ m. It stops after 9.1 cm and returns the way it came. $\Delta V = 45.5$ V, the **stopping potential**.

## What if it enters perpendicular to the field?

It is a horizontal throw. The x-axis goes along the initial velocity and the y-axis along the force:

$$
x = v_0t \qquad y = \frac{1}{2}\frac{|q|E}{m}t^2 \quad \Rightarrow \quad y = \frac{|q|E}{2mv_0^2}\,x^2
$$

A **parabola**.

![An electron enters between two horizontal plates and follows a parabola toward the positive one. After leaving, it goes on in a straight line to a screen. The deflections inside and outside are marked.](/figures/deflection.svg)

**Problem 2. The electron gun.** An electron is accelerated from rest with 1,200 V and enters halfway between two horizontal plates 6 cm long and 2 cm apart, with 100 V between them. (a) With what speed does it enter? (b) How much is it deflected inside? Does it hit a plate? (c) At what angle does it leave? (d) Where does it hit a screen 20 cm behind the plates?

**(a)** $v_0 = \sqrt{\frac{2eV_0}{m}} = \sqrt{\frac{2 \times 1.6 \times 10^{-19} \times 1{,}200}{9.1 \times 10^{-31}}} = 2.05 \times 10^7$ m/s.

**(b)** $E = \frac{100}{0.02} = 5{,}000$ V/m. $a = 8.79 \times 10^{14}$ m/s². $t = \frac{0.06}{2.05 \times 10^7} = 2.92 \times 10^{-9}$ s. $y = \frac{1}{2}at^2 = 3.75 \times 10^{-3}$ m. It has 1 cm of room, so it gets out.

**(c)** $v_y = at = 2.57 \times 10^6$ m/s. $\tan\theta = \frac{v_y}{v_0} = 0.125$: 7.1°.

**(d)** Outside there is no field, and it moves in a **straight line**: $20\tan\theta = 2.5$ cm more. In all, $0.375 + 2.5 = 2.88$ cm from the center.

There is a surprise if you do it with letters:

$$
y = \frac{V L^2}{4dV_0}
$$

Neither the charge nor the mass appears. A proton would follow the same path, only more slowly and to the other side.

### Why does it seem to come from the center of the plates?

Extend the final straight line backward: $\frac{y}{\tan\theta} = \frac{0.375}{0.125} = 3$ cm. It cuts the axis exactly in the **middle** of the plates. It is a property of the parabola. So you can calculate the point on the screen in one step: $(3 + 20) \times 0.125 = 2.88$ cm.

## What if it enters at an angle?

An angled throw, and nothing more. If the force is opposite to the vertical component of the velocity, there is a highest point and a range.

**Problem 3.** An electron leaves the lower, positive plate at 45° and $5 \times 10^6$ m/s. $E = 2{,}000$ V/m upward. How far away does it fall? $a = 3.52 \times 10^{14}$ m/s², downward. $R = \frac{v_0^2\sin 90°}{a} = \frac{2.5 \times 10^{13}}{3.52 \times 10^{14}} = 7.1$ cm. The height is a quarter of that, 1.8 cm, so the plates have to be farther apart.

## Your turn

**Why does an electron not follow the direction of the electric field?** Its charge is negative, so the force and the acceleration are opposite to the field.

**What kind of path does a charge follow if it enters perpendicular to a uniform field?** A parabola, because it advances at a constant speed while it accelerates along the field.

**What happens to the beam once it leaves the plates?** It moves in a straight line at constant velocity, along the direction it had at the exit.

**Why do electrons and protons that were accelerated by the same voltage follow equal curves between plates?** The deflection depends only on the voltages and on the geometry. The charge and the mass cancel.

**When can you not ignore the weight of a charged particle?** When its mass is large compared with its charge, as with droplets or dust, and $mg$ is comparable to $qE$.

## What to take away

In a uniform field a charge has a constant acceleration $q\vec{E}/m$, so you can use the equations of falls and throws. Along the field, energy is the shortest way: $q\Delta V$ is the change of kinetic energy. Across the field the path is a parabola, and after the plates, a straight line that seems to come from their middle. The deflection doesn't depend on the particle if the same voltage accelerated it.
