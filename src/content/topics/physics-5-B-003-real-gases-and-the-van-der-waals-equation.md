---
title: "Real Gases and the van der Waals Equation"
level: 5
subject: physics
unit: "K"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The ideal gas law works almost everywhere. Two corrections to it explain why gases turn into liquids, what the critical point is, and how a gas can cool itself by expanding through a narrow gap."
---
How well does the ideal gas law work? For most gases at everyday
temperatures and pressures it is accurate to about one percent, which is
why it gets used so much and taught so early.

There are two things it cannot do. It cannot explain why a gas turns
into a liquid when you squeeze it, and it cannot explain why, above a
certain temperature, no amount of squeezing will do it.

The fix is to add two corrections, one for the size of the molecules
and one for their attraction to each other.

## Where does the ideal gas law fail?

The failures are easy to see. At high pressure the volume of the
molecules themselves becomes significant, because the particles are not
points after all and take up space of their own. At low temperature the
attractions between molecules matter, because a molecule sitting near
the wall can be pulled inward by its neighbors, and so the pressure on
the wall is less than the ideal law predicts.

The second failure is the dramatic one. Below a certain temperature,
squeezing a real gas makes it start to condense, and while it does, the
pressure stays level as the volume shrinks. An ideal gas can never do
that.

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
molecules as hard spheres, and the total volume they exclude is four times the volume of the spheres themselves. Like $v$, it is measured in cubic meters per mole.

The meaning of $a$ is the strength of the attraction between molecules. Its units are those of pressure times molar volume squared.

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

Above the critical temperature there is no liquid phase at all, and no
matter how hard you squeeze the gas it will not condense. Below the
critical temperature the curves the equation gives develop a
characteristic S-shape, where the middle portion is unphysical because
it would mean the pressure decreasing as you compress the material, and
Maxwell's construction of a horizontal line across the wiggle replaces
it and gives the liquid-vapor transition.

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

The measured critical temperature of nitrogen is 126.2 K. The agreement
is no surprise, because the values of $a$ and $b$ in the tables are
chosen to match the measured critical point. The real test of the
equation is what it says everywhere else.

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

The measured value for nitrogen is about 0.29, and most gases come out
between 0.23 and 0.31, so the equation predicts the right behavior and
gets the number only roughly right.

## What is the Joule-Thomson effect?

You can cool a gas with nothing more than a narrow gap. Force a real gas
through a porous plug or a half-open valve, with no heat going in or
out, and its temperature changes. The change for each unit of pressure
drop is called the Joule-Thomson coefficient.

When the coefficient is positive the gas cools, and when it is negative
it warms up. For most gases at room temperature and low pressure the
coefficient is positive, so the gas cools. Helium and hydrogen are the
famous exceptions. They warm up, which is why helium must first be
cooled below about 40 K before it can be liquefied by expansion.

The coefficient depends on $\alpha$, the fraction by which the gas
expands for each degree of warming, and on $c_p$, its molar heat
capacity at constant pressure:

$$
\mu_{JT} = \frac{v}{c_p}\left(\alpha T - 1\right)
$$

The inversion curve, where $\mu_{JT} = 0$, follows from setting
$\alpha T = 1$, which for a van der Waals gas gives
$2a(v-b)^2 = RTbv^2$. For $v \gg b$ this reduces to the rule of thumb
that a gas cools on throttling when $T < \frac{27}{4}T_c$, which for
nitrogen with $T_c = 126$ K is about 850 K. The measured limit is nearer
620 K, so the rule is rough, but both figures are far above room
temperature.

## What limits a real heat engine?

Real-gas behavior matters most in power stations, where high-pressure
steam is far from an ideal gas. A power station cannot turn all of its
heat into work, because the second law of thermodynamics forbids it. The
Carnot engine sets the ceiling, and its efficiency is

$$
\eta = 1 - \frac{T_C}{T_H}
$$

A Carnot engine working between 373 K and 273 K is only 27%
efficient, and the 73% that goes to the cold sink is a tax that nature
charges on every conversion of heat into work.

A real engine falls well below its own ceiling. Among the best are
combined-cycle plants, where the hot exhaust of a gas turbine makes
steam for a second turbine. In 2024 Guinness World Records recognized
Keadby 2 in England as the most efficient of them, at 64.18%. A
supercritical coal plant whose steam enters the turbine at 24.1 MPa and
between 538 °C and 566 °C reaches about 40%, and raising that to 31 MPa
and 600 °C gives about 42%.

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
