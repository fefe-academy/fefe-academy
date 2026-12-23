---
title: "Electrolysis and Faraday's Laws"
level: 4
subject: chemistry
unit: "E"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Push a current through a solution and you can make a metal, a gas, or a bleach. How much you get depends on one number: the charge."
---
Which industrial metals come from an electrolytic cell? All the new
aluminum does, and so do sodium and most of the world's zinc, while
copper is purified in one. Iron comes from a furnace instead, where
carbon does the job.

The rule that tells you how much metal you get is more than 190 years
old and still exact.

## What is electrolysis?

**Electrolysis is a technique that uses direct electric current to drive
an otherwise non-spontaneous chemical reaction.** The voltage that is
needed for electrolysis to occur is called the decomposition potential.

**The word was coined by Michael Faraday in 1834, from the Greek for
amber, associated since the seventeenth century with electrical phenomena,
and for dissolution.** The tool itself, used to obtain pure elements,
precedes the name.

**The earliest sustained demonstration came in 1800**, when William
Nicholson and Anthony Carlisle attached two wires to either side of a voltaic
pile and placed the other ends in a tube filled with water. **They
noticed that when the wires were brought together, each wire produced
bubbles; one type produced hydrogen bubbles, and the other produced oxygen
bubbles.**

**Then Davy used the technique to discover elements.** Humphry Davy
isolated potassium and sodium by electrolysis in 1807, and calcium,
barium, strontium and magnesium in 1808. In 1886 Henri Moissan produced
fluorine by electrolyzing potassium hydrogen fluoride dissolved in
liquid hydrogen fluoride.

**The modern industrial version came in 1886**, when Charles Martin Hall
and Paul Héroult both filed for American patents for the electrolysis of
aluminum, and the result was the Hall–Héroult process, which dropped the
price of aluminum from four dollars to thirty cents per pound.

**The components are always the same.** Electrolysis passes a direct electric
current through an electrolyte, and the current produces chemical reactions at the electrodes. The main components required are an
electrolyte, electrodes, and an external power source. A partition is
optional, to keep the products from diffusing.

**The anode and the cathode swap their signs relative to a galvanic
cell.** In electrolysis the cathode is negative, because the power
supply pulls electrons toward it, and the anode is positive. **The
reaction at the anode is still oxidation and at the cathode still
reduction**, because the names follow the reactions, not the charges.

## What are Faraday's laws?

**The quantitative rules were published by Michael Faraday in 1833.**

**The first law says that the mass of a substance deposited or
liberated at an electrode during electrolysis is directly proportional to
the charge passed through the electrolyte.** The constant of
proportionality is the electrochemical equivalent of the substance, the
mass deposited per unit charge.

**The second law says that when the same amount of electric current is
passed through different electrolytes connected in series, the masses of the
substances deposited or liberated at the electrodes are directly
proportional to their respective chemical equivalent weights.** The
equivalent weight is the molar mass divided by the valence:

$$
E = \frac{M}{v}
$$

**In modern terms, both laws come from counting electrons.** One mole of
electrons always carries the same charge, the Faraday constant, which is
the Avogadro constant multiplied by the elementary charge:

$$
F = 96{,}485\ \text{C mol}^{-1}
$$

**Putting the two laws together gives the working equation:**

$$
m = \frac{It}{F}\frac{M}{v}
$$

**Here $I$ is the current in amperes, $t$ is the time in seconds,
$M$ is the molar mass in grams per mole, $v$ is the number of electrons
transferred per ion, and $m$ is the mass in grams.**

**An equivalent form counts moles directly:**

$$
n = \frac{It}{vF}
$$

## How do you calculate the mass of deposited copper?

2.00 A of current is passed through a copper sulfate solution for 30.0 minutes. What mass of copper is deposited on the cathode?

**Step one, the cathode reaction.** Copper(II) ions are reduced:

$$
\mathrm{Cu^{2+}(aq)} + 2e^- \rightarrow \mathrm{Cu(s)}
$$

**$v = 2$ for this reaction.**

**Step two, the charge passed.** $Q = It$, with $t$ in seconds:

$$
t = 30.0 \times 60 = 1800\ \text{s}
$$

$$
Q = (2.00)(1800) = 3600\ \text{C}
$$

**Step three, the moles of electrons.**

$$
n(e^-) = \frac{Q}{F} = \frac{3600}{96{,}485} = 0.0373\ \text{mol}
$$

**Step four, the moles of copper.** Each copper ion takes two electrons:

$$
n(\mathrm{Cu}) = \frac{0.0373}{2} = 0.01865\ \text{mol}
$$

**Step five, the mass.** The molar mass of copper is 63.55 g/mol:

$$
m = 0.01865 \times 63.55 = 1.19\ \text{g}
$$

**That is the answer, and the check takes two seconds.** Two amps for
half an hour is 3600 coulombs, about 0.037 moles of electrons, about 0.019
moles of copper, a little over a gram. Correct.

**The same calculation for a gas looks different in only one place.**
Electrolysis of dilute sulfuric acid gives hydrogen at the cathode, and
$2\mathrm{H^+(aq)} + 2e^- \rightarrow \mathrm{H_2(g)}$, so $v = 2$ again and
$n(\mathrm{H_2}) = \frac{It}{2F}$. **The useful check is with the volume.**
0.01865 mol of hydrogen at 22.71 dm³/mol is 0.424 dm³.

## Where do the numbers in the equation come from?

**The electrochemical equivalent, the mass deposited per unit charge,
links all of this.** For copper with a valence of 2,
$Z = \frac{M}{vF} = \frac{63.55}{2 \times 96{,}485} = 3.29 \times 10^{-4}$
g/C, so one coulomb of electricity deposits 0.329 mg of copper.

**The practical applications are the ones you already know.** In
electroplating, a thin layer of metal is deposited onto the surface of
an object using an electric current, and commercial plating of nickel,
brass, tin and zinc was developed by the 1850s. In electrotyping, metal
copies of designs are made by depositing metal onto a mold. In
electrowinning, metals are extracted from their solutions with an electric current. In anodization, the surface of a metal is converted
into a durable corrosion-resistant oxide layer.

**The chlor-alkali process is one of the biggest of them all**, and it
has run on an industrial scale since 1892. It passes a current through
brine to produce chlorine, hydrogen and sodium hydroxide.

**The choice of anode material matters.** Graphite and platinum are
common choices, because they are among the least reactive materials available. Graphite slowly crumbles and can produce carbon dioxide in aqueous solutions, while platinum erodes far more slowly than other materials.

## Your turn

**5.00 A is passed for 2.00 hours through a silver nitrate solution.
What mass of silver is deposited?** $Q = 5.00 \times 7200 = 36{,}000$ C, so
$n(e^-) = 36{,}000/96{,}485 = 0.373$ mol, and since $\mathrm{Ag^+} + e^- \rightarrow \mathrm{Ag}$,
$n(\mathrm{Ag}) = 0.373$ mol, giving $0.373 \times 107.87 = 40.2$ g.

**How much oxygen is produced by the electrolysis of water with 2.00 A
for 45.0 minutes?** $Q = 5400$ C, so $n(e^-) = 0.0560$ mol, and the
anode reaction $2\mathrm{H_2O} \rightarrow \mathrm{O_2} + 4\mathrm{H^+} + 4e^-$ needs four electrons
per oxygen molecule, so $n(\mathrm{O_2}) = 0.0140$ mol.

**Why is the second Faraday law stated in terms of equivalent
weights?** Because the charge is shared between the ions, and the valence
decides how many electrons each ion needs.

**An aqueous solution of copper sulfate is electrolyzed with platinum
electrodes. Which electrode dissolves?** Neither one, and this is the
point of the question. Platinum is inert, so it does not take part in the
reaction. The copper that appears on the cathode comes from the copper
ions already in the solution, and at the anode it is the water that is
broken down, giving oxygen gas and hydrogen ions. If the anode were made
of copper instead, then the copper would dissolve and no oxygen would be
produced.

**What voltage does electrolysis need at least?** The decomposition
potential, the voltage needed to make the non-spontaneous reaction run.

## What to take away

Electrolysis runs a galvanic cell backwards, using external power to force
a reaction that would not otherwise happen, and the products are set by
the half-equations at each electrode. Faraday's laws then say exactly how
much of each product you get: the mass deposited is proportional to the
charge passed, and the charge per mole of product is set by the valence.
That is why the same number, 96,485 C/mol, appears in every one of these
calculations.
