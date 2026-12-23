---
title: "Viscosity and the Navier-Stokes Equations"
level: 5
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Every drop of water swirling down a drain is described by one line of mathematics, and the ingredient most people have never met is viscosity."
---
Why does water spiral down a drain? The water in a sink is almost always
turning a little before you pull the plug. As it moves in toward the
drain it has to turn faster, for the same reason a skater speeds up when
she pulls her arms in, and you see a spiral. The equations that describe
it also describe every gust of wind and every flow of air around an
aircraft.

They are called the Navier-Stokes equations. They are built from
Newton's second law, from pressure, and from one ingredient you may not
have met yet, which is viscosity.

## What is viscosity?

**Viscosity is a measure of a fluid's resistance to flow. It is the
shear force per unit area needed to slide one layer of fluid past
another, divided by how quickly the speed changes from layer to layer.**

In symbols, for a fluid moving at velocity $v$ in the $x$ direction with
velocity changing with distance $y$ across the flow, the shear stress is

$$
\tau = \mu \frac{\partial v}{\partial y}
$$

$\mu$ is the dynamic viscosity, measured in pascal seconds, and the
whole law is Newton's law of viscosity.

The numbers are worth knowing. Water has a dynamic viscosity of about 0.89 mPa·s
at 25 °C and almost exactly 1.00 mPa·s at 20 °C. Air at 25 °C and one bar has 18.5 μPa·s, roughly 50 times less than water. The range across common substances is staggering: a 70% sugar
solution is over 400 times as viscous as water, and pitch is estimated
to be 230 billion times as viscous.

Viscosity is not a strange property of liquids alone. Gases have it too,
and in a gas it comes from molecules wandering from one layer to the
next and carrying their momentum with them.

Viscosity is also what makes a fluid stick to a wall. A fluid with no
viscosity would slip freely past a surface, no slow boundary layer would
form beside it, and in a steady flow it would produce no drag at all.

## How does molecular momentum lead to an equation?

The mechanism is simple. Picture a layer of fluid moving faster
than the layer below it. The molecules in the fast layer are randomly
moving and carry more momentum than the ones below, and they collide across
the boundary and pass on momentum to the slow layer, dragging it along.

Momentum is transported down the velocity gradient just as heat is
conducted down a temperature gradient, and the coefficient of that
transport is exactly the viscosity.

This is why the fluid in a pipe does not move as one solid plug. The
wall holds the layer beside it still, each layer slows down the next
one, and the slowing spreads inward until, in fully developed laminar
flow, the velocity profile is a parabola.

## What are the Navier-Stokes equations?

The equations themselves are a statement of Newton's second law for a
small element of fluid. In their most common form for an incompressible
fluid of constant density $\rho$ and constant viscosity $\mu$:

$$
\rho\left(\frac{\partial \mathbf{v}}{\partial t} + (\mathbf{v}\cdot\nabla)\mathbf{v}\right) = -\nabla p + \mu\nabla^2\mathbf{v} + \rho \mathbf{g}
$$

Every term has a meaning. $\rho \frac{\partial \mathbf{v}}{\partial
t}$ is the rate of change of momentum, the inertia of the fluid. 
$\rho(\mathbf{v}\cdot\nabla)\mathbf{v}$ is the advection of momentum by the
fluid's own motion, and it is the term that makes the equations
nonlinear, because the velocity appears inside a derivative of itself.

$-\nabla p$ is the pressure gradient, the push that drives the flow.
$\mu\nabla^2\mathbf{v}$ is the viscous force, which smooths out
differences in velocity. $\rho\mathbf{g}$ is the body force of
gravity.

A compressible fluid, such as air close to the speed of sound, needs
more: the full continuity equation for the density,
$\partial\rho/\partial t + \nabla\cdot(\rho\mathbf{v}) = 0$, an extra
viscous term, and usually an equation for the energy. The set is
strictly harder.

The deep question here is real and famous: if a flow in three dimensions
starts out smooth, does it always stay smooth? It is one of the seven
Millennium Prize Problems, and a proof either way is worth a million
dollars. In 2026 two groups announced proofs that the answer is no, and
at the end of the year neither of them had been accepted yet.

## How do you calculate flow through a pipe?

The most useful exact solution is laminar flow in a straight pipe, known
as Hagen-Poiseuille flow. The flow rate through a pipe of radius $R$ and
length $L$, driven by a pressure difference $\Delta p$, is

$$
Q = \frac{\pi R^4 \Delta p}{8 \mu L}
$$

The remarkable feature of that formula is the $R^4$. Halving the radius
of a pipe cuts the flow rate by a factor of sixteen. This is why doctors
choose a short, wide tube when someone needs fluid quickly, and why an
artery that has narrowed a little can carry far less blood.

### How fast does water flow through a narrow tube?

Consider a narrow tube with a radius of 1.0 mm, 0.30 m long, carrying
water at $\mu = 1.00 \times 10^{-3}$ Pa·s under a pressure difference of
2.0 kPa.

The flow rate is

$$
Q = \frac{\pi (1.0\times10^{-3})^4 (2.0\times10^{3})}{8 (1.00\times10^{-3})(0.30)}
$$

The numerator works out to $\pi \times 10^{-12} \times 2.0\times10^{3} =
6.28\times10^{-9}$, and the denominator to $2.4\times10^{-3}$, so

$$
Q = \frac{6.28\times10^{-9}}{2.4\times10^{-3}} = 2.62\times10^{-6} \text{ m}^3/\text{s}
$$

That is 2.62 milliliters per second, or about half a teaspoon.

The mean speed follows from $Q = \pi R^2 \bar{v}$, so
$\bar{v} = 2.62\times10^{-6}/(\pi\times10^{-6}) = 0.83$ m/s. The profile
is parabolic, so the centerline speed is twice that, at 1.67 m/s.

## What two cautions apply to the pipe formula?

The first caution is that the laminar solution above assumes the flow
is steady, axisymmetric, and fully developed. It fails close to the pipe entrance, where the profile is still developing.

The second caution is that the law only holds while the flow is
laminar. Once the Reynolds number rises past a few thousand, the
velocity profile is much flatter, the pressure drop grows faster than
linearly with flow rate, and the Darcy-Weisbach equation replaces
Hagen-Poiseuille.

## Your turn

**Why does the flow rate depend on the fourth power of the pipe
radius?** Two powers come from the area of the pipe. The other two come
from the speed, because the fluid in the middle of a wide pipe is
further from the walls that hold it back.

**A pipe of the same length carries twice the pressure difference.
What happens to the flow rate?** It doubles, because $Q$ is proportional to
$\Delta p$ in laminar flow.

**Water at 20 °C has a dynamic viscosity of about 1.00 mPa·s, and air at
25 °C has 18.5 μPa·s. How many times more viscous is the water?** About
54 times.

**Why is viscosity a form of momentum transport?** Fast molecules
collide with slow ones across the boundary and hand over momentum, which
drags the slow layer forward.

**What happens to the flow rate in a pipe if its radius is halved, with
everything else fixed?** It falls to one sixteenth.

## What to take away

Viscosity is the internal friction of a fluid, and it works by transporting
momentum from fast layers to slow ones. The Navier-Stokes equations are
Newton's second law written for a fluid element, and they contain inertia,
pressure, viscosity and gravity all in one line. Their simplest exact
solution, Hagen-Poiseuille flow, shows how strongly the geometry of a pipe
controls how much fluid moves through it.
