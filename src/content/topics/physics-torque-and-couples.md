---
title: "Torque and Couples"
level: 4
subject: physics
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Pushing a door near the hinges is hard, and pushing it at the edge is easy. Torque measures how well a force can turn something, with a vector product behind it."
---
Try to open a door by pushing 5 cm from the hinges. You can do it, but you need ten times as much force as at the handle. Now push on the handle, but toward the hinges. Nothing moves at all. The force is the same each time. To know if something will turn, it isn't enough to know how hard you push. It also matters where, and in what direction.

## What is torque?

It is the ability of a force to make an object turn around a point $O$:

$$
\tau = r\,F\sin\theta
$$

Here $r$ is the distance from $O$ to the point where the force acts, and $\theta$ the angle between $\vec{r}$ and $\vec{F}$. The letter $\tau$ is the Greek tau. It is measured in N·m. That isn't called a joule, because it isn't an energy.

There are two ways to read the formula, and each one is useful in a different problem.

- $\tau = r \cdot (F\sin\theta)$: the distance times the **perpendicular part** of the force.
- $\tau = F \cdot (r\sin\theta) = F \cdot d$: the force times its **lever arm** $d$, the perpendicular distance from $O$ to the line along which the force acts.

![A wrench on a bolt with a force at its end, at an angle. On the left the force is split into two parts. On the right the line of the force is extended and the lever arm is drawn perpendicular to it.](/figures/torque.svg)

**Problem 1. The wrench.** You push with 150 N at the end of a wrench 25 cm long. Find the torque (a) if you push at a right angle, (b) at 60° to the wrench.

(a) $0.25 \times 150 = 37.5$ N·m. (b) $37.5\sin 60° = 32.5$ N·m.

If you push **along** the wrench, $\sin 0° = 0$. If the line of the force passes through the axis, it doesn't make anything turn.

### What sign does it have?

In a plane, a torque is **positive** if it tends to turn the object counterclockwise and **negative** if clockwise. When there are several forces, add their torques with their signs.

## Why is it a vector product?

In space, the turn has an axis, and the axis has a direction:

$$
\vec{\tau} = \vec{r} \times \vec{F}
$$

Its magnitude is $rF\sin\theta$, and its direction follows the **right-hand rule**. Curl the fingers of your right hand from $\vec{r}$ to $\vec{F}$, and your thumb points along $\vec{\tau}$, the axis of the turn. A bottle cap that you turn counterclockwise moves toward you, like the thumb.

**Problem 2.** A force $\vec{F} = 3\,\hat{\imath} + 4\,\hat{\jmath}$ N acts at $\vec{r} = 2\,\hat{\imath} - 1\,\hat{\jmath}$ m. Find its torque about the origin.

$$
\vec{\tau} = \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ 2 & -1 & 0 \\ 3 & 4 & 0 \end{vmatrix} = (8 + 3)\,\hat{k} = 11\,\hat{k} \text{ N·m}
$$

In a plane, only the component $xF_y - yF_x$ remains. It is positive, so it turns counterclockwise.

## What is a couple?

It is a pair of forces that are equal, parallel and opposite, on different lines. Their sum is **zero**, so they don't push the object anywhere. But they turn it.

$$
\tau = F \cdot d
$$

where $d$ is the distance between their lines. The curious thing is that this torque is the same about **any** point. You make a couple with your two hands on a steering wheel, with your fingers on a faucet, or with a screwdriver.

**Problem 3.** The hands on a steering wheel with a diameter of 38 cm push with 20 N each, one up and the other down. $\tau = 20 \times 0.38 = 7.6$ N·m. With a single hand you need 40 N for the same turn, and the axle also receives a push of 40 N to one side.

A couple can only be balanced with another couple. No single force can do it.

## What does torque do?

It is to turning what force is to motion along a line. A net torque produces an angular acceleration:

$$
\sum\tau = I\alpha
$$

$I$ is the **moment of inertia**, which measures how hard it is to change the turn. It depends on the mass and above all on how far it is from the axis. For a small mass, $I = mR^2$. For a uniform disc, $\frac{1}{2}mR^2$. A tightrope walker carries a long pole because its large $I$ makes any fall slow, and that gives time to correct it.

**Problem 4.** A grinding wheel, a disc of 6 kg with a radius of 15 cm, must reach 300 rpm in 4 s. What torque does it need? $I = \frac{1}{2} \times 6 \times 0.0225 = 0.0675$ kg·m². $\alpha = \frac{31.4}{4} = 7.85$ rad/s². $\tau = 0.53$ N·m.

## Your turn

**What is the lever arm of a force?** The perpendicular distance from the axis to the line along which the force acts.

**Why does a door not turn if you push its edge toward the hinges?** The line of the force passes through the axis. Its lever arm is zero, and so is its torque.

**What does a couple do to an object?** It makes the object turn without pushing it in any direction, because the sum of its two forces is zero.

**In which direction does the torque vector point when something turns counterclockwise in the plane of the paper?** Out of the paper, toward you, according to the right-hand rule.

**Why does the torque of a couple not depend on the point you choose?** If you move away from one of the forces you get closer to the other, and the sum of both torques is always $F \cdot d$.

## What to take away

Torque measures how well a force turns an object: $rF\sin\theta$, or force times lever arm. Counterclockwise is positive. As a vector it is $\vec{r} \times \vec{F}$, along the axis of the turn. A force whose line passes through the axis produces none. A couple, two opposite forces on parallel lines, turns without pushing, with a torque $Fd$ about any point. A net torque produces an angular acceleration.
