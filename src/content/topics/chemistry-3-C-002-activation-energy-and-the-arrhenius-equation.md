---
title: "Activation Energy and the Arrhenius Equation"
level: 3
subject: chemistry
unit: "C"
order: 2
status: "available"
video: null
duration: null
cover: "A reaction that takes ten years in a cold flask can take ten minutes in a warm one. The reason is one number, and it sits inside an exponential."
---
Warm a reaction by ten degrees and the rate roughly doubles or triples.

And that is not a rough rule of thumb, it is a consequence of the
Arrhenius equation, and once you have the equation you can work out
exactly how much a given change in temperature will do, and how much a
catalyst will buy you.

## The equation and what each piece means

**In physical chemistry, the Arrhenius equation is a formula for the
temperature dependence of reaction rates. In 1889 while working with
Wilhelm Ostwald at Leipzig University, Svante Arrhenius proposed the
equation on the basis of the work of Dutch chemist Jacobus Henricus van
't Hoff, who had noted in 1884 that the Van 't Hoff equation for the
temperature dependence of equilibrium constants suggests such a formula
for the rates of both forward and reverse reactions.**

And the equation is:


$$
k = A e^{-E_a/(RT)}
$$


**And every symbol in it is doing a job.**

**And $k$ is the rate constant, and $T$ is the absolute temperature in
kelvin, and $R$ is the universal gas constant.** And $E_a$ is the molar
activation energy for the reaction.

**And $A$ is the pre-exponential factor, or frequency factor, and it is
the interesting one, because it is the only part of the equation that
describes the reaction rather than the temperature.** Arrhenius originally
considered it to be a temperature-independent constant for each chemical
reaction.

**And the unit of the pre-exponential factor are identical to those of
the rate constant and will vary depending on the order of the reaction. If
the reaction is first order it has the unit inverse second, s⁻¹, and for
that reason it is often called the frequency factor or attempt frequency of
the reaction.**

**And there is a physical way to read the whole equation.** Most simply,
$A$ is the number of collisions that result in a reaction per second, $A$
is the number of collisions (leading to a reaction or not) per second
occurring with the proper orientation to react, and
$e^{-E_a/(RT)}$ is the probability that any given collision will result in
a reaction.

**And so the two factors multiply out the story of a reaction.** Only a
fraction of collisions have the right orientation, and of those, only a
fraction have enough energy, and the product is the rate.

**And the exponential factor is the fraction of molecules with energy
greater than or equal to $E_a$**, and this is where the extreme
temperature sensitivity comes from, because $E_a$ sits in the exponent
divided by a small number.

## Worked calculation: activation energy from two rate constants

**And here is the practical form of the equation, and it is the one that
comes up whenever you have two rate constants at two temperatures.**

**And you get it by taking logarithms of the Arrhenius equation:**


$$
\ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right)
$$


**And so a plot of $\ln k$ against $1/T$ is a straight line, whose slope
and intercept can be used to determine $E_a$ and $A$ respectively.** And
the activation energy is simply obtained by multiplying by (−R) the slope
of the straight line drawn from a plot of $\ln k$ against $1/T$.

**And the two-temperature form, which avoids the plotting entirely, comes
from subtracting two of those equations:**


$$
\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$


**And here is the worked example.** A reaction has a rate constant of
1.50 × 10⁻³ s⁻¹ at 300 K and 4.80 × 10⁻³ s⁻¹ at 320 K. What is the
activation energy?

**And the first step is the logarithm of the ratio:**


$$
\ln\frac{k_2}{k_1} = \ln\frac{4.80\times10^{-3}}{1.50\times10^{-3}} = \ln 3.20 = 1.1632
$$


**And the second step is the reciprocal temperatures:**


$$
\frac{1}{300} - \frac{1}{320} = 0.0033333 - 0.0031250 = 2.0833\times10^{-4}\ \text{K}^{-1}
$$


**And the third step is the substitution, with $R$ = 8.314 J mol⁻¹ K⁻¹:**


$$
E_a = \frac{R \ln(k_2/k_1)}{1/T_1 - 1/T_2} = \frac{8.314 \times 1.1632}{2.0833\times10^{-4}} = 46,\418\ \text{J mol}^{-1}
$$



$$
\boxed{E_a = 46.4\ \text{kJ mol}^{-1}}
$$


**And now the payoff, which is to predict a rate constant at a temperature
you have never run the reaction at. Say 350 K:**


$$
\ln\frac{k_3}{k_1} = \frac{46418}{8.314}\left(\frac{1}{300} - \frac{1}{350}\right) = 5583.5 \times 4.7620\times10^{-4} = 2.6588
$$



$$
k_3 = 1.50\times10^{-3} \times e^{2.6588} = 1.50\times10^{-3} \times 14.28 = 2.14\times10^{-2}\ \text{s}^{-1}
$$


**And so the rate constant at 350 K is 2.14 × 10⁻² s⁻¹, which is
fourteen times the value at 300 K.** And this is exactly the effect that
makes the exponential relationship worth the trouble: a 50 K change, which
is trivial in a laboratory, produced a fourteen-fold change in the rate
constant.

**And you can also recover the pre-exponential factor from the same
data,** by rearranging the original equation for any one of the points:


$$
A = k_1 e^{E_a/(RT_1)} = 1.50\times10^{-3} \times e^{46418/(8.314 \times 300)} = 1.81\times10^5\ \text{s}^{-1}
$$


**And that is a collision frequency of the right order of magnitude for a
gas at room temperature, which is a good sanity check on the whole
calculation.**

**And the rough rule at the start of the lesson is now a consequence
rather than a coincidence.** For this reaction, going from 300 K to
310 K multiplies k by $e^{5583.5 \times 3.333\times10^{-4}} = 1.82$, and
the article's observation holds generally: it can be roughly estimated that
the rate of reaction increases by a factor of about 2 to 3 for every rise
in temperature, for common values of activation energy and temperature
range.

## Catalysts, and what they cannot do

**And the exponential form is exactly why a catalyst is worth so much.**
A catalyst works by providing an alternative pathway with a lower
activation energy, and because the activation energy sits in an exponent,
a modest reduction in it produces an enormous increase in the rate.

**And here is the size of that effect, using the same numbers.** Suppose a
catalyst brings the activation energy down from 46.4 kJ/mol to 20.0 kJ/mol
at the same temperature of 300 K. The ratio of the rates is:


$$
\frac{k_{catalysed}}{k_{uncatalyzed}} = e^{(E_a - E_a')/RT} = e^{(46418 - 20000)/(8.314 \times 300)} = e^{10.60}
$$


**And that is about 40,000 times faster.** And that is why the catalytic
converter in a car can do in a second what would take hours over a
catalyst-free exhaust pipe.

**And the catalysis article puts the mechanism precisely.** Catalysts
generally react with one or more reactants to form intermediates that
subsequently give the final reaction product, in the process of
regenerating the catalyst.

**And the classic illustration is the decomposition of hydrogen peroxide.**
This reaction proceeds because the reaction products are more stable than
the starting compound, but this decomposition is so slow that hydrogen
peroxide solutions are commercially available. In the presence of a
catalyst such as manganese dioxide, this reaction proceeds much more
rapidly, and the effervescence of oxygen is unmistakable. The catalyst is
not consumed in the reaction, and may be recovered unchanged and re-used
indefinitely.

**And in living organisms, this same reaction is catalyzed by enzymes
(proteins that serve as catalysts) such as catalase.**

**And what a catalyst cannot do is just as important.** Catalysts do not
change the extent of a reaction: they have no effect on the chemical
equilibrium of a reaction, and the ratio of the forward and the reverse
reaction rates is unaffected. And the reason is thermodynamic rather than
kinetic: if such a catalyst shifted an equilibrium, introducing the
catalyst to the system would result in a reaction moving to the new
equilibrium, producing energy, and removing it would result in a reaction
producing energy too, which cannot be.

**And the commercial scale of this is worth knowing.** Estimates are that
90% of all commercially produced chemical products involve catalysts at
some stage in the process of their manufacture.

## Your turn

**A: why does the rate of a reaction increase so sharply with
temperature?** Because the fraction of collisions with enough energy to
overcome the activation energy is $e^{-E_a/(RT)}$, and that exponential is
extremely sensitive to a change in T.

**A: a reaction has a rate constant of 2.50 × 10⁻⁴ s⁻¹ at 300 K and
5.00 × 10⁻⁴ s⁻¹ at 320 K. What is the activation energy?** ln 2 = 0.6931,
and 1/300 − 1/320 = 2.0833 × 10⁻⁴ K⁻¹, so $E_a = 8.314 \times 0.6931 /
2.0833\times10^{-4}$ = 27,660 J mol⁻¹, or 27.7 kJ mol⁻¹.

**A: a catalyst lowers the activation energy of a reaction from 60 kJ/mol
to 40 kJ/mol. At 400 K, how much faster is the catalyzed reaction?**
The ratio is $e^{20000/(8.314 \times 400)} = e^{6.01}$, which is about 410
times faster.

**A: what is the pre-exponential factor's unit for a second-order
reaction?** The same as the rate constant's, which for a second-order
reaction is dm³ mol⁻¹ s⁻¹.

**A: why can a catalyst not change the yield of a reaction?** Because it
lowers the activation energy of the forward and the reverse reaction by
the same amount, so the ratio of forward to reverse rates, and therefore
the equilibrium position, is unchanged.

## What to take away

The Arrhenius equation says that the rate constant is the collision
frequency multiplied by the fraction of collisions with enough energy, and
because that fraction is an exponential, small changes in temperature
produce large changes in rate. Two rate constants at two temperatures give
you the activation energy directly, and the same equation lets you
predict a rate constant at any temperature you like. A catalyst is worth
its name because it lowers that activation energy, and because the
activation energy sits in an exponent, a modest reduction in it buys
tens of thousands of times the rate, while changing nothing about where
the equilibrium sits.
