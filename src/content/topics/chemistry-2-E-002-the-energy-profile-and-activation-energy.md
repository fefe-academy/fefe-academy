---
title: "The Energy Profile and the Activation Energy"
level: 2
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every reaction has a hill to climb, and the height of that hill decides how fast it runs."
---
Coal sits in a fireplace and does nothing. You strike a match, and now
it burns.

And the coal did not change. The products did not change. What changed
is that the hill got climbed.

## The shape of a reaction

**And a reaction can be drawn as a landscape, with energy on the vertical
axis and the progress of the reaction on the horizontal one.**

**And the reactants sit in a valley, and the products sit in another
valley, and between them there is a hill.** The top of that hill is the
transition state, and the height of the hill above the reactants is the
activation energy.

**And activation energy is the minimum amount of energy that must be
available to reactants for a chemical reaction to occur.** The term
"activation energy" was introduced in 1889 by the Swedish scientist
Svante Arrhenius.

**And the profile has a symmetry that is worth knowing.** Going forward you
climb from the reactants to the transition state, and going backward you
climb from the products to the same transition state. So:


$$
\Delta H = E_{a,\text{forward}} - E_{a,\text{reverse}}
$$


**And for an exothermic reaction the forward barrier is the smaller one,
and for an endothermic reaction it is the larger one.** That is not a
coincidence, and it has a consequence: a reaction that is endothermic has
to climb higher before it can fall.

**And a catalyst is somebody lowering the hill.** A catalyst lowers the
activation energy, but it does not change the energies of the original
reactants or products, and so it does not change the equilibrium. It
lowers the forward barrier and the reverse barrier by the same amount,
and that is why a catalyst speeds up the approach to equilibrium without
moving the equilibrium at all.

## The Arrhenius equation

**And the barrier is not a qualitative idea. It has an equation.**
The Arrhenius equation gives the quantitative basis of the relationship
between the activation energy and the rate at which a reaction proceeds:


$$
k = A e^{-E_a/(RT)}
$$


**And A is the pre-exponential factor, R is the universal gas constant,
T is the absolute temperature in kelvins, and k is the reaction rate
coefficient.**

**And the equation is worth reading carefully, because the temperature
enters as a reciprocal.** The rate constant falls off exponentially as
the temperature drops, and that is a brutal relationship. Halve the
temperature in kelvin and the exponent doubles in magnitude.

**And the version that lets you get an activation energy from two
measurements is the one you will actually use**, and it comes from
subtracting the equations for two temperatures:


$$
\ln\left(\frac{k_2}{k_1}\right) = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)
$$


**And here it is with real numbers.** Suppose the rate constant of a
reaction is 1.00×10⁻³ s⁻¹ at 300 K and 4.00×10⁻³ s⁻¹ at 320 K.

**And step one is the logarithm of the ratio,** and ln 4 = 1.386.

**And step two is the reciprocal temperature difference,** and
1/320 − 1/300 = 0.003125 − 0.003333 = −2.083×10⁻⁴ K⁻¹.

**And step three is the activation energy:**


$$
E_a = -\frac{1.386 \times 8.314}{-2.083\times10^{-4}} = 5.53\times10^4\ \text{J/mol} = 55.3\ \text{kJ/mol}
$$


**And that 55.3 kJ/mol is the height of the hill.**

**And you can run the equation backwards to predict a rate constant.** At
350 K:


$$
k = 4.00\times10^{-3}\times e^{-\frac{55300}{8.314}\left(\frac{1}{350} - \frac{1}{320}\right)} = 2.38\times10^{-2}\ \text{s}^{-1}
$$


**And so the rate constant rises by a factor of six over 30 K, and a
reaction that needs an hour at 300 K needs about ten minutes at 350 K.**
Food goes off faster in a warm kitchen for exactly this reason.

**And the transition state theory version says something the Arrhenius
version cannot.** In transition state theory, the Eyring equation is used
to describe the rate constant of a reaction:


$$
k = \frac{k_B T}{h} e^{-\Delta G^\ddagger/(RT)}
$$


**And the difference is that the barrier is measured as a Gibbs energy,
ΔG‡, rather than an enthalpy, and that carries an entropic term with
it.** The Gibbs free energy of activation can be written as
ΔG‡ = ΔH‡ − TΔS‡, and in Arrhenius theory proper the entropy term is
accounted for by the pre-exponential factor A.

**And the size of the barrier in Gibbs energy is what sets the pace of
ordinary life.** For a one-step unimolecular process whose half-life at
room temperature is about 2 hours, ΔG‡ is approximately 23 kcal/mol.

## What a catalyst actually does

**And a catalyst is not a magic ingredient. It is a different road over
the same mountains.**

**And in general, chemical reactions occur faster in the presence of a
catalyst because the catalyst provides an alternative reaction mechanism
having a lower activation energy, and in catalyzed mechanisms the
catalyst is regenerated.**

**And the mechanism is often a sequence of steps in which the slow one
sets the pace.** The reaction 2SO₂ + O₂ → 2SO₃ can be catalyzed by
adding nitric oxide. The reaction occurs in two steps, and the NO catalyst
is regenerated, and the overall rate is the rate of the slow step.

**And for enzymes the picture is a fit, literally.** A catalyst is able
to reduce the activation energy by forming a transition state in a more
favorable manner. The energy released when the substrate binds to the
active site is called binding energy, and it assists in achieving the
unstable transition state.

**And the simplest demonstration is one you can do with a jar.** The
decomposition of hydrogen peroxide into water and oxygen proceeds because
the reaction products are more stable than the starting compound, but
this decomposition is so slow that hydrogen peroxide solutions are
commercially available. In the presence of a catalyst such as manganese
dioxide, this reaction proceeds much more rapidly, and the effervescence
of oxygen is visible. In living organisms the same reaction is
catalyzed by catalase, an enzyme.

**And the scale of it is industrial.** Estimates are that 90% of all
commercially produced chemical products involve catalysts at some stage
in the process of their manufacture.

## Your turn

**A catalyst lowers the activation energy. Why does that not move the
equilibrium constant?** Because it does not change the energies of the
reactants or the products, only the path between them, and the
equilibrium constant depends on the energy difference, not on the
barrier.

**The rate constant of a reaction is 1.00×10⁻³ s⁻¹ at 300 K and
4.00×10⁻³ s⁻¹ at 320 K. What is the activation energy?** 55.3 kJ/mol,
from the two-point Arrhenius equation.

**For an exothermic reaction with ΔH = −100 kJ/mol and a forward
activation energy of 60 kJ/mol, what is the reverse activation
energy?** 160 kJ/mol, because ΔH = Ea(forward) − Ea(reverse).

**Why does a reaction need a higher temperature to get going when it
is endothermic?** Because for an endothermic reaction the products sit
above the reactants, so the forward barrier is larger than the reverse
one.

**Why is manganese dioxide added to hydrogen peroxide in a chemistry
demonstration?** It provides an alternative mechanism with a lower
activation energy, so the oxygen comes off fast enough to see.

## What to take away

Every reaction has a barrier, and the barrier is a measurable number: for
the reaction above it was 55.3 kJ/mol, found from two rate constants at
two temperatures with the two-point Arrhenius equation. **The forward
and reverse barriers differ by exactly the enthalpy change of the
reaction, which is why a catalyst, which lowers both by the same amount,
speeds up the reaction without moving the equilibrium.** And because the
rate constant depends on temperature through an exponential, small
temperature changes make large differences in how fast the world runs.
