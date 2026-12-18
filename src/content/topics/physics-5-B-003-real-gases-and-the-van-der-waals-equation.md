---
title: "Real Gases and the van der Waals Equation"
level: 5
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "The ideal gas law works almost everywhere. Two corrections to it explain liquefaction, the critical point and how to cool a gas with no machinery at all."
---
How well does the ideal gas law work? The ideal gas law is one of the most successful pieces of mathematics in physics: for most gases at most temperatures and most pressures, it works almost perfectly, which is why it gets used so much and taught so early.

There are two things it cannot do. It cannot explain why a gas
liquefies when you squeeze it, and it cannot explain why a real gas has a
temperature at which its behavior changes in a way no ideal gas can have.

The fix is to add two corrections, one for the size of the molecules
and one for their attraction to each other.

## Where does the ideal gas law fail?

The failures are easy to see. At high pressure the volume of the
molecules themselves becomes significant, because the particles are not
points after all, they occupy space. At low temperature the
attractions between molecules matter, because a molecule sitting near the
wall can be pulled inward by its neighbors, and so the pressure on the
wall is less than the ideal law predicts.

The second failure is the dramatic one. Above a certain
temperature there is no liquid phase at all, and the isotherms of a real
gas develop an S-shaped wiggle that the ideal gas can never produce.

## What is the van der Waals equation?

Johannes van der Waals wrote the correction in 1873, and the equation
is

$$
\left(p + \frac{a}{v^2}\right)(v - b) = RT
$$

$p$ is the pressure, $T$ the absolute temperature, $R$ the gas
constant, and $v$ the molar volume. The two constants $a$ and $b$ are
specific to each substance and have to be measured.

The meaning of $b$ is the excluded volume. Van der Waals modeled
molecules as hard spheres, and the total volume they exclude is four times
the volume of the spheres themselves, because one sphere's excluded region
is shared with its neighbors, and so $b$ has the dimension of a molar
volume.

$a$ has the dimension of pressure times molar volume squared.

The meaning of $a$ is the strength of the attraction between
molecules.

In the limit where the molar volume is much larger than $b$, and the
density is low enough that $a/v^2$ is negligible, the equation reduces
exactly to the ideal gas law $pv = RT$.

## What is the critical point?

The critical point is where the liquid and the gas become the same
thing. It can be found analytically by setting both the first and
second derivatives of pressure with respect to volume to zero:

$$
v_c = 3b, \quad T_c = \frac{8a}{27Rb}, \quad p_c = \frac{a}{27b^2}
$$

Above the critical temperature there is no liquid phase at all, and
no matter how hard you squeeze the gas it will not condense. Below the
critical temperature the isotherms develop the characteristic S-shape, where
the middle portion is unphysical because it would mean the pressure
decreasing as you compress the material, and Maxwell's construction of a
horizontal line across the wiggle replaces it and gives the liquid-vapor
transition.

### How do you calculate a real gas's critical point?

Take nitrogen, for which $a = 0.137$ Pa·m⁶/mol² and
$b = 3.87\times10^{-5}$ m³/mol.

The critical temperature is

$$
T_c = \frac{8 \times 0.137}{27 \times 8.314 \times 3.87\times10^{-5}} = \frac{1.096}{8.69\times10^{-3}} = 126 \text{ K}
$$

The critical pressure is

$$
p_c = \frac{0.137}{27 \times (3.87\times10^{-5})^2} = \frac{0.137}{4.04\times10^{-8}} = 3.39\times10^{6} \text{ Pa}
$$

That is 3.39 MPa, or 33.9 bar.

The measured critical temperature of nitrogen is 126.2 K, so the
equation gets this right to better than a degree.

### What is the compressibility factor?

A convenient way to measure how far a real gas is from ideal is the
compressibility factor

$$
Z = \frac{pv}{RT}
$$

$Z = 1$ is the ideal gas. For a van der Waals fluid, $Z$ can be
below 1 at moderate density, where attractions dominate, and above 1 at
high density, where the excluded volume dominates.

At the critical point itself, the van der Waals equation gives

$$
Z_c = \frac{3}{8} = 0.375
$$

The real measured value for nitrogen is about 0.318, so the equation
predicts the right behavior and gets the number roughly right.

## What is the Joule-Thomson effect?

There is a way to cool a gas without any machinery at all, and it is
one of the strangest results in thermodynamics. If you force a real
gas through a narrow restriction, like a porous plug, at constant enthalpy,
its temperature changes, and the change is measured by the Joule-Thomson
coefficient.

When the coefficient is positive the gas cools, and when it is
negative it heats up. For most gases at room temperature and low
pressure the coefficient is positive, so the gas cools. Helium at room
temperature is the famous exception, and it heats up, which is why helium
must be cooled below about 40 K before it can be liquefied by expansion.

The equation that decides it comes from the van der Waals expression
for thermal expansion:

$$
\mu_{JT} = v\left(\frac{\alpha}{T} - 1\right)c_p
$$

The inversion curve, where $\mu_{JT} = 0$, follows from setting
$\alpha/T = 1$, which gives $2a(v-b)^2 = bTv^2$. For $v \gg b$ this
reduces to the useful rule of thumb that a gas cools on throttling when
$T < \frac{27}{4}T_c$, which for nitrogen with $T_c = 126$ K is about
850 K.

## What is the other side of the real-engine coin?

The apparatus of real-gas thermodynamics exists because engineering
places enormous demands on it. A power station cannot simply burn gas
and turn the heat into work, because the second law of thermodynamics
forbids that. The Carnot engine sets the ceiling, and its efficiency
is

$$
\eta = 1 - \frac{T_C}{T_H}
$$

A Carnot engine working between 373 K and 273 K is only 27%
efficient, and the 73% that goes to the cold sink is a tax that nature
charges on every conversion of heat into work.

A real engine falls well below that. The highest thermal
efficiency ever certified was 63.62%, achieved at the Joetsu Thermal
Power Station No 1 in Japan in 2022 and recorded by Guinness World
Records, and that is a combined-cycle gas turbine. A modern
supercritical coal plant runs at an inlet pressure of 24.1 MPa and an
inlet temperature between 538 °C and 566 °C, reaching about 40%
efficiency, and 31 MPa and 600 °C gives about 42%.

## Your turn

**What happens to a van der Waals gas as its molar volume approaches
$b$?** The $(v-b)$ factor drives the pressure without limit, which is the
equation's way of saying that the molecules cannot be compressed past their
own size.

**What is the compressibility factor of an ideal gas?** $Z = 1$, always.

**A gas is throttled and its Joule-Thomson coefficient is negative.
Does it cool or warm?** It warms, because a negative coefficient means the
temperature rises through the restriction.

**Why does helium have to be cooled before it can be liquefied by
expansion?** Because helium's Joule-Thomson coefficient is positive only
below roughly 40 K, and above that it heats up when expanded.

**A Carnot engine works between 500 K and 300 K. What is its maximum
efficiency?** $\eta = 1 - 300/500 = 0.40$, so 40%.

## What to take away

The van der Waals equation corrects the ideal gas law in two ways: the
excluded volume $b$ accounts for the finite size of molecules, and the
attraction constant $a$ accounts for the forces between them. That single
equation produces a critical point, a compressibility factor, an inversion
curve and a rule for when a gas cools on expansion. The same
thermodynamics that describes a real gas sets the hard ceiling of 27% on a
Carnot engine working between boiling water and melting ice.