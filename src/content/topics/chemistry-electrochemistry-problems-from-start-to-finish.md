---
title: "Electrochemistry Problems from Start to Finish"
level: 5
subject: chemistry
unit: "H"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Cells that give current and cells that take it follow the same few rules. With potentials, charge and time, you can solve anything from a battery to a copper factory."
---
In 1761, the British Navy tried something new. To keep worms and weeds away, they covered the bottom of the frigate *Alarm* with thin sheets of copper. Two years later, the ship came into dock, and the carpenters were horrified. The iron nails that held the sheets had turned to a kind of paste. Some had rotted away completely. Only here and there was a nail as good as new. And each of those had a scrap of brown paper left under its head, from the wrapping of the copper sheets, which somebody had been too lazy to take off.

## Two kinds of cell, one language

| | Galvanic (battery) | Electrolytic |
|---|---|---|
| Energy | it gives it | it takes it |
| $E_{\text{cell}}$ | positive | negative, so you need a source |
| Anode: **oxidation** | negative pole | positive pole |
| Cathode: **reduction** | positive pole | negative pole |

The poles change, and the reactions don't. **Oxidation is always at the anode.**

**The *Alarm*.** Copper +0.34 V, iron −0.44 V, and sea water in between: a battery with $0.34 - (-0.44) = 0.78$ V that's short-circuited at each nail. Iron is the anode. And the paper? It kept the two metals from touching. Without contact, no electrons flow, and the nail stays healthy.

![A cut through a ship's bottom with two nails in a copper sheet. Where the iron touches the copper it's eaten away, and where paper lies between them the nail is whole.](/figures/alarm-nail.svg)

## A cell from start to finish

**Example 1.** Zinc ($-0.76$ V) in 1 M $\mathrm{Zn^{2+}}$ and silver ($+0.80$ V) in 1 M $\mathrm{Ag^{+}}$.

*Who does what?* The higher potential is reduced: silver is the cathode.

$$
\mathrm{Zn \rightarrow Zn^{2+} + 2\,e^{-}} \qquad \mathrm{Ag^{+} + e^{-} \rightarrow Ag} \;\;(\times 2)
$$

$$
\mathrm{Zn + 2\,Ag^{+} \rightarrow Zn^{2+} + 2\,Ag}
$$

*Voltage:* $0.80 + 0.76 = 1.56$ V. Silver is counted twice in the equation, but **not** in the voltage. A volt is energy for each unit of charge.

*Energy:* $\Delta G^\circ = -2 \times 96{,}500 \times 1.56 = -301$ kJ.

*Equilibrium constant:* $\log K = \frac{nE^\circ}{0.0592} = 52.7$. So it goes on until practically no silver ion is left.

*How long does it last?* With 6.54 g of zinc (0.100 mol) and plenty of silver, $Q = 2 \times 0.100 \times 96{,}500 = 19{,}300$ C. At 50 mA, that's 386,000 s, 4.5 days.

**If the concentrations aren't 1 M:**

**Example 2.** With $[\mathrm{Ag^{+}}] = 0.010$ and $[\mathrm{Zn^{2+}}] = 1.0$: $Q = \frac{1.0}{0.010^2} = 10^4$, $E = 1.56 - \frac{0.0592}{2} \times 4 = 1.44$ V. Here, the coefficient does count, as an exponent in $Q$.

## Electrolysis: who goes first?

In a melt, it's simple: there are only two ions. In water, water wants to take part too.

- **At the cathode** (reduction), the one with the **highest** potential goes first. Copper and silver settle. With sodium, magnesium or aluminum, water wins, and you get $\mathrm{H_2}$.
- **At the anode** (oxidation), the one with the **lowest** goes first. Chloride gives $\mathrm{Cl_2}$ (in strong solutions), and with sulfate or nitrate, water gives $\mathrm{O_2}$. And if the anode itself is copper, it dissolves before anything else.

**Example 3.** Three cells are connected in a row: silver nitrate, copper sulfate and sulfuric acid. 1.93 A flow for 25.0 min. $Q = 1.93 \times 1{,}500 = 2{,}895$ C, $0.0300$ mol of electrons. In a row, the **same** charge goes through all of them.
- Silver: 0.0300 mol, 3.24 g
- Copper: 0.0150 mol, 0.953 g
- Hydrogen: 0.0150 mol, 0.37 L at 25 °C; oxygen: 0.0075 mol, half of that

![Three electrolysis cells connected one after another. The same current runs through all of them, and below are the masses of silver, copper and hydrogen.](/figures/three-in-row.svg)

## Energy of a factory

The charge fixes the mass, and the voltage fixes the bill: $W = QV$.

**Example 4.** To refine 1.0 t of copper at 0.30 V: $n = \frac{10^6}{63.5} = 15{,}750$ mol, $Q = 2 \times 15{,}750 \times 96{,}500 = 3.04 \times 10^9$ C. $W = 9.1 \times 10^8$ J, 253 kWh. For 1 t of aluminum at 4.5 V, with 3 electrons and only 27 g/mol, it's 13,400 kWh. That's why aluminum is made where electricity is cheap.

## Your turn

**At which electrode does oxidation take place?** At the anode, in both kinds of cell.

**You double the coefficients of a cell reaction. What happens to $E^\circ$ and to $\Delta G^\circ$?** $E^\circ$ stays the same, and $\Delta G^\circ$ doubles.

**What comes off at the cathode when you electrolyze a solution of $\mathrm{NaCl}$ in water?** Hydrogen, since water is easier to reduce than $\mathrm{Na^{+}}$.

**Two cells are connected in a row. What's equal in both?** The charge that goes through them.

**Why does a piece of iron rust faster when it touches copper?** The two metals form a battery in which iron is the anode.

## What to take away

Oxidation at the anode and reduction at the cathode, always. For a battery, $E^\circ = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ and $\Delta G^\circ = -nFE^\circ$, with Nernst for other concentrations. For electrolysis, go from current and time to charge, to moles of electrons, to moles of substance. In water, check whether water reacts first. Never multiply a potential by a coefficient.
