---
title: "Turbulence and the Reynolds Number"
level: 5
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "One dimensionless number decides whether a fluid flows smoothly or churns, and it lets engineers learn about a full-size aircraft from a small model."
---
Why does water from a barely open faucet run as a smooth, clear thread,
while the same faucet opened wide gives a rough, cloudy stream? The
water is the same. What has changed is the balance between two forces
that are always present in a moving fluid.

That balance can be written as a single number, the Reynolds number. It
is one of the most useful quantities in engineering, because it lets you
predict the behavior of a flow without solving any equations.

## What does the Reynolds number measure?

**The Reynolds number is the ratio of inertial forces to viscous forces
in a moving fluid.**

In symbols, with $\rho$ the density of the fluid, $u$ a characteristic
flow speed, $L$ a characteristic length and $\mu$ the dynamic viscosity:

$$
Re = \frac{\rho u L}{\mu}
$$

You can also write it with the kinematic viscosity $\nu = \mu/\rho$, in
which case $Re = uL/\nu$. All the units cancel, so the Reynolds number
is dimensionless, which is exactly what you want from a number whose job
is to compare one situation with another.

The physics it expresses is simple. Inertia is what keeps a fluid
moving in a straight line once it has been pushed, and viscosity is what
slows it down by dragging it against nearby layers and against the walls.
When inertia wins, the flow goes turbulent.

## What are the Reynolds number thresholds?

The thresholds are best known for a straight pipe. Once the flow is
fully developed, it stays laminar while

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

These numbers cover a huge range of real cases. Blood flow in the brain
is around $10^2$ and in the aorta around $10^3$, both below the pipe
threshold. A fast baseball pitch is about $2 \times 10^5$, a person
swimming is about $4 \times 10^6$, and the Queen Elizabeth 2 at speed is
about $5 \times 10^9$. At the other end, a single-celled ciliate swims
at around $10^{-1}$, a bacterium at around $10^{-4}$, and the slime mold
amoeba *Dictyostelium* creeps along at around $10^{-6}$. They are so
small that viscosity dominates their entire lives, and if they stop
pushing they stop moving almost at once.

## Where does the Reynolds number come from?

George Stokes used the ratio in 1851, but it became famous through an
1883 paper by Osborne Reynolds, whose experiment was beautifully simple.
He used water in a large glass pipe with a valve at the end to vary the
speed, and he injected a thin stream of dyed water into the center of
the flow.

At low speed the dye stayed as a distinct line all the way down the
pipe. As he opened the valve, the line began to wander, and then broke
up completely and the dye spread across the whole cross-section. The
velocity at which that happened was the transition point.

In a later paper, published in 1895, Reynolds introduced the idea of
splitting a turbulent velocity into a mean part and a fluctuating part,
which is still the standard way of describing turbulence statistically.
Arnold Sommerfeld named the number after him in 1908.

## How do you calculate whether a flow is turbulent?

A garden hose of internal diameter 10 mm pushes water at 2.0 m/s. Water
at 20 °C has $\rho = 998$ kg/m³ and $\nu = 1.00\times10^{-6}$ m²/s.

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

### How do engineers match a small model to the real thing?

If you want to know how a model behaves in a wind tunnel, you need the
model's Reynolds number to match the full-size one, and you match it by
adjusting the speed or the fluid. For a car 4.0 m long moving at 30 m/s
through air, whose kinematic viscosity is about $1.5\times10^{-5}$ m²/s,

$$
Re = \frac{(30)(4.0)}{1.5\times10^{-5}} = 8.0\times10^{6}
$$

To match that with a half-size model, 2.0 m long, you would need a speed
of

$$
u = \frac{Re \cdot \nu}{L} = \frac{(8.0\times10^{6})(1.5\times10^{-5})}{2.0} = 60 \text{ m/s}
$$

A good wind tunnel can reach that. A one-tenth model would need 300 m/s,
close to the speed of sound, where air behaves differently, so engineers
use large models or tunnels filled with dense, pressurized air. Ship
designers face another problem, because the waves a ship makes matter
more than viscosity does. They tow their models at the speed that
reproduces the waves and correct for the Reynolds number afterward.

## Where does turbulence appear in the real world?

Turbulence is often useful. The mixing it produces is what makes a power
station burn fuel evenly, a river carry sediment to the sea, and a jet
engine mix its fuel and air properly.

It is also why the boundary layer on a golf ball matters. A smooth
sphere develops a laminar boundary layer that separates early and leaves
a wide, low-pressure wake behind it. Dimples on the surface of a golf
ball trip the boundary layer into turbulence. A turbulent boundary layer
stays attached much longer, so the wake is narrower, the pressure drag
is smaller and the ball travels further.

The same physics is put to work on aircraft, where small strips or vanes
on the wing trip the boundary layer on purpose, so that the air stays
attached at high angles of attack.

## Your turn

**What happens to the Reynolds number if you double the flow speed?**
It doubles, because $Re$ is linear in $u$.

**A flow has $Re = 2500$ in a pipe. Is it definitely laminar?** No.
That is in the intermittent band between 2300 and 2900, where the flow
switches between the two regimes.

**Why does the Reynolds number have no units?** Density, speed and
length multiplied together have the same units as viscosity, so in
$\rho uL/\mu$ everything cancels. That is what lets you compare a
bacterium with a ship.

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
