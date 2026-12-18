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
A canoe moving through still water leaves a smooth V-shaped wake. And the
same canoe on a fast river leaves a churning mess of eddies behind it. And
nothing about the canoe changed, only the ratio of two forces that are
always present in a moving fluid.

And that ratio has a number, and the number is the Reynolds number. And it
is one of the most useful quantities in engineering, because it lets you
predict the behavior of a flow without solving any equations.

## What the Reynolds number measures

**The Reynolds number is the ratio of inertial forces to viscous forces
within a fluid that is subjected to relative internal movement due to
different fluid velocities.**

And in symbols, with $\rho$ the density of the fluid, $u$ a characteristic
flow speed, $L$ a characteristic length and $\mu$ the dynamic viscosity:

$$
Re = \frac{\rho u L}{\mu}
$$

And you can also write it with the kinematic viscosity $\nu = \mu/\rho$, in
which case $Re = uL/\nu$. And because $\rho$ and $\mu$ are properties of
the fluid alone while $u$ and $L$ belong to the problem, the Reynolds
number is dimensionless, which is exactly what you want from a number
whose job is to compare one situation with another.

And the physics it expresses is simple. And inertia is what keeps a fluid
moving in a straight line once it has been pushed, and viscosity is what
slows it down by dragging it against nearby layers and against the walls.
And when inertia wins, the flow goes turbulent.

## The thresholds

And the thresholds are known and they are sharp. And for fully developed
flow in a straight pipe, laminar flow persists while

$$
Re_D < 2300
$$

And fully turbulent flow is established once

$$
Re_D > 2900
$$

And in between, the flow alternates unpredictably, a state called
intermittent flow, in which laminar streaks and turbulent patches coexist
and the flow sometimes appears to revert. And the critical Reynolds number
depends on the geometry, so 2300 and 2900 are pipe-specific numbers.

And for a boundary layer growing along a flat plate, the transition happens
much later, at $Re_x \approx 5 \times 10^5$, where $x$ is the distance from
the leading edge.

And these thresholds carry a list of real cases. And blood flow in the
brain is around $10^2$ and in the aorta around $10^3$, both safely
laminar. And a fast baseball pitch is about $2 \times 10^5$, and a person
swimming is about $4 \times 10^6$, and the Queen Elizabeth 2 at speed is
about $5 \times 10^9$. And a bacterium is around $10^{-4}$ and the ciliate
Dictyostelium amoeba is around $10^{-6}$, both so small that viscosity
dominates their entire lives, which is why the world of the very small is
governed by different rules.

## The experiment that named it

And the number comes from a 1883 paper by Osborne Reynolds, and the
experiment was beautifully simple. And he used water in a large glass pipe
with a valve at the end to vary the speed, and he injected a thin stream of
dyed water into the center of the flow.

And at low speed the dye stayed as a distinct line all the way down the
pipe. And as he opened the valve, the line began to wander, and then broke
up completely and the dye spread across the whole cross-section. And the
velocity at which that happened was the transition point.

And the same paper introduced the idea of splitting a turbulent velocity
into a mean part and a fluctuating part, which is still the standard way of
describing turbulence statistically.

## Worked calculation: does it go turbulent?

And a garden hose of internal diameter 10 mm pushes water at 2.0 m/s. And
water at 20 °C has $\rho = 998$ kg/m³ and $\nu = 1.00\times10^{-6}$ m²/s.

And the Reynolds number is

$$
Re = \frac{uL}{\nu} = \frac{(2.0)(0.010)}{1.00\times10^{-6}} = 2.0\times10^{4}
$$

And $2 \times 10^4$ is well above 2900, so this flow is fully turbulent.

And now take the same water and the same speed down a 0.5 mm needle. And

$$
Re = \frac{(2.0)(5.0\times10^{-4})}{1.00\times10^{-6}} = 1000
$$

And 1000 is below 2300, so the flow in the needle is laminar. And the
difference between the hose and the needle was nothing but diameter.

### The same flow, the same Reynolds number

And here is the real payoff of the number. And if you want to know how a
model behaves in a wind tunnel, you need the model's Reynolds number to
match the full-size one, and matching it is done by adjusting the speed or
the fluid. And for a submarine in water at 10 m/s with a characteristic
length of 5 m,

$$
Re = \frac{(10)(5)}{1.00\times10^{-6}} = 5.0\times10^{7}
$$

And to match that in a 1 m model you would need a speed of

$$
u = \frac{Re \cdot \nu}{L} = \frac{(5.0\times10^{7})(1.00\times10^{-6})}{1} = 50 \text{ m/s}
$$

And that is a wind tunnel speed, and it is why tank testing at scale is
standard practice in ship design.

## Turbulence in the real world

And turbulence is not a defect. And the mixing it produces is exactly what
makes a power station burn fuel evenly, and a river carry sediment to the
sea, and a jet engine mix its fuel and air properly.

And it is also why the boundary layer on a golf ball matters. And a
smooth sphere develops a laminar boundary layer that separates early and
leaves a wide, low-pressure wake behind it. And dimples on the surface of
a golf ball trip the boundary layer into turbulence, and a turbulent
boundary layer stays attached much longer, and the wake is narrower, and
the pressure drag is smaller, and the ball travels further.

And the same physics is deliberately put to work in aircraft, where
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
turbulent; in between it alternates unpredictably. And because matching
the Reynolds number reproduces the flow pattern, it is the key to scaling
experiments from a wind tunnel to an aircraft.