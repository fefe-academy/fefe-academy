---
title: "The Nernst Equation and the Galvanic Cell"
level: 5
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two half-reactions held apart by a wall, with the electrons forced to travel around the outside. The voltage that comes out can be calculated before the cell is built."
---
Every battery you carry is two chemical reactions held apart by a wall, with the electrons forced to travel around the outside. The voltage that comes out is a thermodynamic quantity, and it can be calculated before the cell is built.

## Building the cell

**And a galvanic cell is an electrochemical cell in which an electric current is generated from a spontaneous oxidation-reduction reaction.** And in its simplest form it is two different metals, each dipped into a solution of its own ions, joined by a salt bridge or a porous membrane.

**And the arrangement is not decorative.** And the oxidation happens at one electrode and the reduction at the other, and the electrons have to go from one to the other through the external wire, which is where the useful current comes from. And the salt bridge is there because the half-cells would otherwise charge up, and without a path for ions the current stops.

**And the vocabulary came out of the history.** And Luigi Galvani found in 1780 that a frog's leg contracted when two different metals touched it, and Alessandro Volta built the voltaic pile in 1799 to argue that the animal was unnecessary. And about forty years later Faraday showed that the cell was chemical in nature, and introduced the words electrode, anode, cathode, electrolyte and ion.

**And the conventions are worth knowing.** And the anode is where oxidation happens, so electrons are left behind on it, and in a galvanic cell the anode is the negative electrode. And the cathode is where reduction happens, and in a galvanic cell it is positive.

**And the classic example is the Daniell cell**, with zinc in zinc sulfate solution and copper in copper sulfate solution, and the reaction

$$
Zn(s) + Cu^{2+}(aq) \rightarrow Zn^{2+}(aq) + Cu(s)
$$

## Standard electrode potentials

**And no single electrode potential can be measured on its own, so the standard hydrogen electrode is defined as exactly zero volts.** And every other potential is measured against it, and the value quoted is always the standard *reduction* potential.

**And a few of the numbers you need:**

| Half-reaction | $E^{\circ}$ (V) |
| --- | --- |
| $Ag^+ + e^- \rightarrow Ag$ | +0.80 |
| $Cu^{2+} + 2e^- \rightarrow Cu$ | +0.34 |
| $2H^+ + 2e^- \rightarrow H_2$ | 0.00 |
| $Fe^{2+} + 2e^- \rightarrow Fe$ | −0.44 |
| $Zn^{2+} + 2e^- \rightarrow Zn$ | −0.76 |
| $Li^+ + e^- \rightarrow Li$ | −3.04 |

**And the more positive the potential, the more easily the species is reduced, and the better an oxidizing agent it is.** And fluorine, at +2.87 V, is the strongest oxidizing agent in the table, and lithium, at −3.04 V, is the most willing metal to give up its electrons.

**And the voltage of the whole cell is then the difference between the two:**

$$
E^{\circ}_{cell} = E^{\circ}_{cathode} - E^{\circ}_{anode}
$$

**And for the Daniell cell that is $0.34 - (-0.76) = +1.10$ V.** And the electrode potentials do not depend on how many electrons are transferred, because volts measure energy per electron, so two potentials can be combined even when the half-reactions involve different numbers of electrons.

**And the free energy of the cell reaction follows from the voltage, through $\Delta G^{\circ} = -nFE^{\circ}_{cell}$, with $F = 96485$ C/mol.** And a positive $E^{\circ}_{cell}$ means a negative $\Delta G^{\circ}$, which is what spontaneous means.

## The Nernst equation

**And the standard potential assumes standard conditions, and real solutions are not standard.** And the equation that corrects for that was named after Walther Nernst:

$$
E = E^{\circ} - \frac{RT}{nF}\ln Q = E^{\circ} - \frac{0.05916}{n}\log_{10} Q
$$

**And $Q$ is the reaction quotient for the cell reaction, $n$ is the number of electrons transferred, and the second form is the one used at 25 °C.** And a tenfold change in the concentration of one reactant moves the electrode potential by $0.0592/n$ volts.

**And here is the Daniell cell again, but not at standard concentrations.** And with the zinc half-cell at 0.100 mol/L and the copper half-cell at 1.00 mol/L, the reaction quotient is the ratio of the two ion concentrations, because the solids have unit activity:

$$
Q = \frac{[Zn^{2+}]}{[Cu^{2+}]} = \frac{0.100}{1.00} = 0.100
$$

$$
E = 1.099 - \frac{0.05916}{2}\log_{10}(0.100) = 1.099 + 0.02958 = 1.13\ \text{V}
$$

**And so making the zinc half-cell more dilute raised the cell voltage by about 30 mV, because a lower concentration of zinc ions pushes the reaction further forward.

**And the hydrogen electrode illustrates the same idea cleanly, because for $2H^+ + 2e^- \rightarrow H_2$ the Nernst equation collapses to a straight line in pH:**

$$
E = E^{\circ} - 0.05916\ \text{pH} = -0.05916\ \text{pH}
$$

**And so at pH 7 the hydrogen electrode sits at −0.414 V, and the oxygen couple $O_2 + 4H^+ + 4e^- \rightarrow 2H_2O$, whose standard potential is +1.229 V, sits at +0.815 V.**

## What the voltage tells you about the reaction

**And the Nernst equation also gives the equilibrium constant of the cell reaction, because at equilibrium $E = 0$ and $Q = K$:**

$$
\ln K = \frac{nFE^{\circ}_{cell}}{RT}
$$

**And for the Daniell cell that gives $\ln K = 2 \times 96485 \times 1.099/(8.314 \times 298.15) = 85.6$, so $K \approx 1.5 \times 10^{37}$.** And that enormous number is why zinc reduces copper ions completely, and why a battery runs down.

**And two further ideas come out of the same physics.** And a cell with the same metal in both half-cells and different concentrations is a concentration cell, and it produces a voltage from nothing but a difference in concentration. And when two dissimilar metals touch in an electrolyte such as salt water, the pair forms a galvanic cell on its own and the less noble metal corrodes away, which is galvanic corrosion.

**And the Weston cell, with a cadmium mercury amalgam anode and a pure mercury cathode in saturated cadmium sulfate solution, was so reproducible that it was adopted in 1911 as an international standard for voltage.**

## Your turn

**What is the standard voltage of a cell made from silver and magnesium?** $E^{\circ}_{cell} = 0.80 - (-2.37) = 3.17$ V, with the magnesium couple $Mg^{2+} + 2e^- \rightarrow Mg$ at −2.37 V.

**A copper half-cell has $Cu^{2+}$ at 0.010 mol/L and the copper couple has $E^{\circ} = +0.337$ V. What is the electrode potential?** $E = 0.337 - (0.05916/2)\log_{10}(0.010) = 0.337 + 0.05916 = 0.396$ V.

**By how much does the cell voltage change if the concentration of copper ions is halved?** By $(0.05916/2)\log_{10}(2) = 0.0089$ V, so it rises by about 9 mV, because halving the copper ion concentration makes the forward reaction more favorable.

**Why must a salt bridge be used in a galvanic cell?** Because each half-cell builds up a charge of its own as the reaction proceeds, and without an ionic path between them the charge buildup stops the flow of electrons.

**What is the voltage of the hydrogen electrode at pH 3?** $E = -0.05916 \times 3 = -0.177$ V. The electrode is less easily reduced there than at pH 0, because the hydrogen ion concentration is a thousand times lower.

## What to take away

A galvanic cell separates two half-reactions so that the electrons have to travel through a circuit, and the voltage that comes out is the difference between two standard electrode potentials, corrected for the actual concentrations by the Nernst equation. Because the correction is logarithmic, a factor of ten in concentration moves the voltage by a known amount, which is what makes electrochemistry quantitative rather than anecdotal.
