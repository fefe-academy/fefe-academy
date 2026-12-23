---
title: "The Nernst Equation and the Galvanic Cell"
level: 5
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Two half-reactions held apart by a wall, with the electrons forced to travel around the outside. The voltage that comes out can be calculated before the cell is built."
---
What is battery voltage, and can it be calculated in advance? Every battery you carry is two chemical reactions held apart by a wall, with the electrons forced to travel around the outside. The voltage that comes out is a thermodynamic quantity, and it can be calculated before the cell is built.

## How is a galvanic cell built?

**A galvanic cell is an electrochemical cell in which an electric current is generated from a spontaneous oxidation-reduction reaction.** In its simplest form it is two different metals, each dipped into a solution of its own ions, joined by a salt bridge or a porous membrane.

**Every part of the arrangement has a job.** The oxidation happens at
one electrode and the reduction at the other, and the electrons have to
go from one to the other through the external wire, which is where the
useful current comes from. The salt bridge is there because the
half-cells would otherwise charge up, and without a path for ions the
current stops.

**The vocabulary came out of the history.** Luigi Galvani found in 1780 that a frog's leg contracted when two different metals touched it, and Alessandro Volta built the voltaic pile in 1799 to argue that the animal was unnecessary. About forty years later Faraday showed that the cell was chemical in nature, and introduced the words electrode, anode, cathode, electrolyte and ion.

**The conventions are worth knowing.** The anode is where oxidation happens, so electrons are left behind on it, and in a galvanic cell the anode is the negative electrode. The cathode is where reduction happens, and in a galvanic cell it is positive.

**The classic example is the Daniell cell**, with zinc in zinc sulfate solution and copper in copper sulfate solution, and the reaction

$$
\mathrm{Zn(s)} + \mathrm{Cu^{2+}(aq)} \rightarrow \mathrm{Zn^{2+}(aq)} + \mathrm{Cu(s)}
$$

## What are standard electrode potentials?

**No single electrode potential can be measured on its own, so the standard hydrogen electrode is defined as exactly zero volts.** Every other potential is measured against it, and the value quoted is always the standard *reduction* potential.

**A few of the numbers you need:**

| Half-reaction | $E^{\circ}$ (V) |
| --- | --- |
| $\mathrm{Ag^+} + e^- \rightarrow \mathrm{Ag}$ | +0.80 |
| $\mathrm{Cu^{2+}} + 2e^- \rightarrow \mathrm{Cu}$ | +0.34 |
| $2\mathrm{H^+} + 2e^- \rightarrow \mathrm{H_2}$ | 0.00 |
| $\mathrm{Fe^{2+}} + 2e^- \rightarrow \mathrm{Fe}$ | −0.44 |
| $\mathrm{Zn^{2+}} + 2e^- \rightarrow \mathrm{Zn}$ | −0.76 |
| $\mathrm{Li^+} + e^- \rightarrow \mathrm{Li}$ | −3.04 |

**The more positive the potential, the more easily the species is
reduced, and the better an oxidizing agent it is.** Fluorine, at +2.87
V, is the strongest oxidizing agent of all the elements, and lithium, at
−3.04 V, is the most willing metal to give up its electrons.

**The voltage of the whole cell is then the difference between the two:**

$$
E^{\circ}_{\text{cell}} = E^{\circ}_{\text{cathode}} - E^{\circ}_{\text{anode}}
$$

**For the Daniell cell that is $0.34 - (-0.76) = +1.10$ V.** The electrode potentials do not depend on how many electrons are transferred, because a volt measures energy per unit of charge, so two potentials can be combined even when the half-reactions involve different numbers of electrons.

**The free energy of the cell reaction follows from the voltage, through $\Delta G^{\circ} = -nFE^{\circ}_{\text{cell}}$, with $F = 96{,}485$ C/mol.** A positive $E^{\circ}_{\text{cell}}$ means a negative $\Delta G^{\circ}$, which is what spontaneous means.

## What is the Nernst equation?

**The standard potential assumes standard conditions, and real solutions are not standard.** The equation that corrects for that was named after Walther Nernst:

$$
E = E^{\circ} - \frac{RT}{nF}\ln Q = E^{\circ} - \frac{0.05916}{n}\log_{10} Q
$$

**$Q$ is the reaction quotient for the cell reaction, $n$ is the number
of electrons transferred, and the second form is the one used at 25
°C.** A tenfold change in the concentration of the ion moves the
electrode potential by $0.0592/n$ volts.

**Here is the Daniell cell again, but not at standard concentrations.** With the zinc half-cell at 0.100 mol/L and the copper half-cell at 1.00 mol/L, the reaction quotient is the ratio of the two ion concentrations, because the solids have unit activity:

$$
Q = \frac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]} = \frac{0.100}{1.00} = 0.100
$$

$$
E = 1.099 - \frac{0.05916}{2}\log_{10}(0.100) = 1.099 + 0.02958 = 1.13\ \text{V}
$$

**Making the zinc half-cell more dilute raised the cell voltage by about
30 mV, because a lower concentration of zinc ions pushes the reaction
further forward.**

**The hydrogen electrode illustrates the same idea cleanly, because for $2\mathrm{H^+} + 2e^- \rightarrow \mathrm{H_2}$ the Nernst equation collapses to a straight line in pH:**

$$
E = E^{\circ} - 0.05916\ \text{pH} = -0.05916\ \text{pH}
$$

**At pH 7 the hydrogen electrode sits at −0.414 V, and the oxygen couple $\mathrm{O_2} + 4\mathrm{H^+} + 4e^- \rightarrow 2\mathrm{H_2O}$, whose standard potential is +1.229 V, sits at +0.815 V.**

## What does the voltage tell us about the reaction?

**The Nernst equation also gives the equilibrium constant of the cell reaction, because at equilibrium $E = 0$ and $Q = K$:**

$$
\ln K = \frac{nFE^{\circ}_{\text{cell}}}{RT}
$$

**For the Daniell cell that gives
$\ln K = 2 \times 96{,}485 \times 1.099/(8.314 \times 298.15) = 85.55$, so
$K \approx 1.4 \times 10^{37}$.** That enormous number is why zinc
reduces copper ions almost completely. A battery runs down as its
reaction gets closer to that equilibrium.

**Two further ideas come out of the same physics.** A cell with the same metal in both half-cells and different concentrations is a concentration cell, and it produces a voltage from nothing but a difference in concentration. When two dissimilar metals touch in an electrolyte such as salt water, the pair forms a galvanic cell on its own and the less noble metal corrodes away, which is galvanic corrosion.

**The Weston cell, with a cadmium mercury amalgam anode and a pure mercury cathode in saturated cadmium sulfate solution, was so reproducible that it was adopted in 1911 as an international standard for voltage.**

## Your turn

**What is the standard voltage of a cell made from silver, at +0.80 V,
and magnesium, at −2.37 V?** Silver is the cathode, so
$E^{\circ}_{\text{cell}} = 0.80 - (-2.37) = 3.17$ V.

**A copper half-cell has $\mathrm{Cu^{2+}}$ at 0.010 mol/L, and the copper couple
has $E^{\circ} = +0.337$ V. What is the electrode potential?** For
$\mathrm{Cu^{2+}} + 2e^- \rightarrow \mathrm{Cu}$ the quotient is $1/[\mathrm{Cu^{2+}}] = 100$, so
$E = 0.337 - (0.05916/2)\log_{10}(100) = 0.337 - 0.05916 = 0.278$ V.

**By how much does the voltage of a zinc and copper cell change if the
concentration of copper ions is halved?** It falls by
$(0.05916/2)\log_{10}(2) = 0.0089$ V, about 9 mV, because copper ions
are a reactant and having fewer of them makes the forward reaction less
favorable.

**Why must a salt bridge be used in a galvanic cell?** Because each half-cell builds up a charge of its own as the reaction proceeds, and without an ionic path between them the charge buildup stops the flow of electrons.

**What is the voltage of the hydrogen electrode at pH 3?**
$E = -0.05916 \times 3 = -0.177$ V. Hydrogen ions are less easily
reduced there than at pH 0, because the hydrogen ion concentration is a
thousand times lower.

## What to take away

A galvanic cell separates two half-reactions so that the electrons have
to travel through a circuit, and the voltage that comes out is the
difference between two standard electrode potentials, corrected for the
actual concentrations by the Nernst equation. Because the correction is
logarithmic, a factor of ten in concentration always moves the voltage
by the same known amount.
