---
title: "Viscosity and the Navier-Stokes Equations"
level: 5
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Every drop of water swirling down a drain is described by one line of mathematics, and the unknown in it is viscosity."
---
Why does water spiral down a drain? Water does not fall straight down a drain; it spirals, and that spiral, which you can watch in a sink or a bath, is the visible signature of a set of equations that describe every drop of water, every gust of wind and every flow of air around an aircraft.

The equations have a name: the Navier-Stokes equations. They are
built from three ingredients, of which two you already know and one you
have not met, and the unknown one is viscosity.

## What is viscosity?

**Viscosity is the measure of a fluid's resistance to flow, and it is
defined by the shear force per unit area needed to slide one layer of
fluid past another at a given speed difference.**

In symbols, for a fluid moving at velocity $v$ in the $x$ direction with
velocity changing with distance $y$ across the flow, the shear stress is

$$
\tau = \mu \frac{\partial v}{\partial y}
$$

$\mu$ is the dynamic viscosity, measured in pascal seconds, and the
whole law is Newton's law of viscosity.

The numbers are worth knowing. Water at 25 °C has a dynamic
viscosity of about 0.89 mPa·s, and at 20 °C it is almost exactly 1.00
mPa·s, and air at 25 °C and one bar is 18.5 μPa·s, which is roughly 50
times thinner than water. The range across common substances is
staggering: a 70% sugar solution is over 400 times as viscous as water, and
pitch is estimated to be 230 billion times as viscous.

Viscosity is not a strange property of liquids alone. Gases have
one too, and for gases it comes from the same molecular collisions that
produce pressure, plus the transport of momentum across a layer.

Viscosity is also what makes a fluid a fluid at all. A gas with
zero viscosity would not flow past a wall, and the boundary layer would not
exist, and drag on an aircraft wing would be a different phenomenon
entirely.

## How does molecular momentum lead to an equation?

The mechanism is simple. Picture a layer of fluid moving faster
than the layer below it. The molecules in the fast layer are randomly
moving and carry more momentum than the ones below, and they collide across
the boundary and pass on momentum to the slow layer, dragging it along.

Momentum is transported down the velocity gradient just as heat is
conducted down a temperature gradient, and the coefficient of that
transport is exactly the viscosity.

This is what produces the famous difference between laminar and
turbulent flow, and it is why the inside of a pipe does not simply behave
like a bundle of independent streamlines. When you push a fluid
through a pipe, the fast central core drags the slower near-wall layers
along, and shear spreads across the whole cross-section until, in
developed laminar flow, the velocity profile is a parabola.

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
non-linear, because the velocity appears inside a derivative of itself.

$-\nabla p$ is the pressure gradient, the push that drives the flow.
$\mu\nabla^2\mathbf{v}$ is the viscous force, which smooths out
differences in velocity. $\rho\mathbf{g}$ is the body force of
gravity.

For a compressible fluid the left-hand side is replaced by a full
continuity equation for density, and the set is strictly harder.

The deep problem here is real and famous: proving that these
equations have a unique smooth solution for arbitrary initial conditions in
three dimensions is one of the seven Millennium Prize Problems, and a
prize of a million dollars sits unclaimed.

## How do you calculate flow through a pipe?

The most useful exact solution is laminar flow in a straight pipe, known
as Hagen-Poiseuille flow. The flow rate through a pipe of radius $R$ and
length $L$, driven by a pressure difference $\Delta p$, is

$$
Q = \frac{\pi R^4 \Delta p}{8 \mu L}
$$

The remarkable feature of that formula is the $R^4$. Halving the
radius of a pipe cuts the flow rate by a factor of sixteen. This is
why intravenous lines are narrow, and why arteries matter.

### What numbers are worth knowing about viscosity?

Consider a 1.0 mm radius capillary, 0.30 m long, carrying water at
$\mu = 1.00 \times 10^{-3}$ Pa·s under a pressure difference of 2.0 kPa.

The flow rate is

$$
Q = \frac{\pi (1.0\times10^{-3})^4 (2.0\times10^{3})}{8 (1.00\times10^{-3})(0.30)}
$$

The numerator works out to $\pi \times 10^{-12} \times 2.0\times10^{3} =
6.28\times10^{-9}$, and the denominator to $2.4\times10^{-3}$, so

$$
Q = \frac{6.28\times10^{-9}}{2.4\times10^{-3}} = 2.62\times10^{-6} \text{ m}^3/\text{s}
$$

That is 2.62 microliters per second, which for a 1 mm capillary is a
perfectly reasonable physiological flow.

The mean speed follows from $Q = \pi R^2 \bar{v}$, so
$\bar{v} = 2.62\times10^{-6}/\pi\times10^{-6} = 0.83$ m/s. The profile
is parabolic, so the centerline speed is twice that, at 1.67 m/s.

## What two cautions apply to the equations?

The first caution is that the laminar solution above assumes the flow
is steady, axisymmetric, and fully developed, and it fails close to the
pipe entrance where the profile is still developing.

The second caution is that the law only holds while the flow is
laminar. Once the Reynolds number rises past a few thousand, the
velocity profile is much flatter, the pressure drop grows faster than
linearly with flow rate, and the Darcy-Weisbach equation replaces
Hagen-Poiseuille.

## Your turn

**Why does a flow rate depend on the fourth power of the pipe radius?**
Because the shear force is spread over the whole perimeter of the wall
while the driving pressure acts over the cross-section, and the resulting
balance gives the fourth power.

**A pipe of the same length carries twice the pressure difference.
What happens to the flow rate?** It doubles, because $Q$ is proportional to
$\Delta p$ in laminar flow.

**Water at 20 °C has a dynamic viscosity of about 1.00 mPa·s, and air at
25 °C has 18.5 μPa·s. How many times thicker is the water?** About 54
times.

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