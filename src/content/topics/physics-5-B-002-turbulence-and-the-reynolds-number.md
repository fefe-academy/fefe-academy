---
title: "Turbulence and the Reynolds Number"
level: 5
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "One dimensionless number decides whether a fluid flows smoothly or churns, and it lets engineers test a full-size aircraft in a small tunnel."
---
Why does a canoe moving through still water leave a smooth V-shaped wake while the same canoe on a fast river leaves a churning mess of eddies? Nothing about the canoe changed; only the ratio of two forces that are always present in a moving fluid changed.

That ratio has a number, and the number is the Reynolds number. It
is one of the most useful quantities in engineering, because it lets you
predict the behavior of a flow without solving any equations.

## What does the Reynolds number measure?

**The Reynolds number is the ratio of inertial forces to viscous forces
within a fluid that is subjected to relative internal movement due to
different fluid velocities.**

In symbols, with $\rho$ the density of the fluid, $u$ a characteristic
flow speed, $L$ a characteristic length and $\mu$ the dynamic viscosity:

$$
Re = \frac{\rho u L}{\mu}
$$

You can also write it with the kinematic viscosity $\nu = \mu/\rho$, in
which case $Re = uL/\nu$. Because $\rho$ and $\mu$ are properties of
the fluid alone while $u$ and $L$ belong to the problem, the Reynolds
number is dimensionless, which is exactly what you want from a number
whose job is to compare one situation with another.

The physics it expresses is simple. Inertia is what keeps a fluid
moving in a straight line once it has been pushed, and viscosity is what
slows it down by dragging it against nearby layers and against the walls.
When inertia wins, the flow goes turbulent.

## What are the Reynolds number thresholds?

The thresholds are known and they are sharp. For fully developed
flow in a straight pipe, laminar flow persists while

$$
Re_D < 2300
$$

Fully turbulent flow is established once

$$
Re_D > 2900
$$

In between, the flow alternates unpredictably, a state called
intermittent flow, in which laminar streaks and turbulent patches coexist
and the flow sometimes appears to revert. The critical Reynolds number
depends on the geometry, so 2300 and 2900 are pipe-specific numbers.

For a boundary layer growing along a flat plate, the transition happens
much later, at $Re_x \approx 5 \times 10^5$, where $x$ is the distance from
the leading edge.

These thresholds carry a list of real cases. Blood flow in the
brain is around $10^2$ and in the aorta around $10^3$, both safely
laminar. A fast baseball pitch is about $2 \times 10^5$, and a person
swimming is about $4 \times 10^6$, and the Queen Elizabeth 2 at speed is
about $5 \times 10^9$. A bacterium is around $10^{-4}$ and the ciliate
Dictyostelium amoeba is around $10^{-6}$, both so small that viscosity
dominates their entire lives, which is why the world of the very small is
governed by different rules.

## What experiment named the Reynolds number?

The number comes from a 1883 paper by Osborne Reynolds, and the
experiment was beautifully simple. He used water in a large glass pipe
with a valve at the end to vary the speed, and he injected a thin stream of
dyed water into the center of the flow.

At low speed the dye stayed as a distinct line all the way down the
pipe. As he opened the valve, the line began to wander, and then broke
up completely and the dye spread across the whole cross-section. The
velocity at which that happened was the transition point.

The same paper introduced the idea of splitting a turbulent velocity
into a mean part and a fluctuating part, which is still the standard way of
describing turbulence statistically.

## How do you calculate whether a flow is turbulent?

A garden hose of internal diameter 10 mm pushes water at 2.0 m/s. 
water at 20 °C has $\rho = 998$ kg/m³ and $\nu = 1.00\times10^{-6}$ m²/s.

The Reynolds number is

$$
Re = \frac{uL}{\nu} = \frac{(2.0)(0.010)}{1.00\times10^{-6}} = 2.0\times10^{4}
$$

$2 \times 10^4$ is well above 2900, so this flow is fully turbulent.

Now take the same water and the same speed down a 0.5 mm needle.

$$
Re = \frac{(2.0)(5.0\times10^{-4})}{1.00\times10^{-6}} = 1000
$$

1000 is below 2300, so the flow in the needle is laminar. The
difference between the hose and the needle was nothing but diameter.

### Does the same flow have the same Reynolds number?

Here is the real payoff of the number. If you want to know how a
model behaves in a wind tunnel, you need the model's Reynolds number to
match the full-size one, and matching it is done by adjusting the speed or
the fluid. For a submarine in water at 10 m/s with a characteristic
length of 5 m,

$$
Re = \frac{(10)(5)}{1.00\times10^{-6}} = 5.0\times10^{7}
$$

To match that in a 1 m model you would need a speed of

$$
u = \frac{Re \cdot \nu}{L} = \frac{(5.0\times10^{7})(1.00\times10^{-6})}{1} = 50 \text{ m/s}
$$

That is a wind tunnel speed, and it is why tank testing at scale is
standard practice in ship design.

## Where does turbulence appear in the real world?

Turbulence is not a defect. The mixing it produces is exactly what
makes a power station burn fuel evenly, and a river carry sediment to the
sea, and a jet engine mix its fuel and air properly.

It is also why the boundary layer on a golf ball matters. A
smooth sphere develops a laminar boundary layer that separates early and
leaves a wide, low-pressure wake behind it. Dimples on the surface of
a golf ball trip the boundary layer into turbulence, and a turbulent
boundary layer stays attached much longer, and the wake is narrower, and
the pressure drag is smaller, and the ball travels further.

The same physics is deliberately put to work in aircraft, where
turbulators on the wing deliberately trip the boundary layer so that it
stays attached at high angles of attack.

## Your turn

**What happens to the Reynolds number if you double the flow speed?**
It doubles, because $Re$ is linear in $u$.

**A flow has $Re = 2500$ in a pipe. Is it definitely laminar?** No.
That is in the intermittent band between 2300 and 2900, where the flow
switches between the two regimes.

**Why must the density and viscosity of the fluid cancel out of the
Reynolds number?** Because a number whose job is to compare different
fluids and different geometries should depend only on the physics that
matters, and the density cancels when you use the kinematic viscosity.

**A model aircraft in a tunnel must match the Reynolds number of the
full-size aircraft. What happens to the tunnel speed if the model is made
smaller?** It has to increase, because $Re = uL/\nu$ and a smaller $L$
needs a larger $u$ to compensate.

**Why do dimples on a golf ball help it go further?** They make the
boundary layer turbulent, so it stays attached longer and leaves a
narrower wake with less pressure drag.

## What to take away

The Reynolds number is the ratio of inertia to viscosity in a moving fluid,
and it is dimensionless, so it can be compared across any situation. Below
about 2300 in a pipe, flow is laminar and orderly; above 2900 it is fully
turbulent; in between it alternates unpredictably. Because matching
the Reynolds number reproduces the flow pattern, it is the key to scaling
experiments from a wind tunnel to an aircraft.