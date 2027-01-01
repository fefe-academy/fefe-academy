---
title: "Electrode Potentials: Will the Cell Work?"
level: 5
subject: chemistry
unit: "H"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One table, sorted by strength, tells you who steals electrons from whom. Build a battery on paper, find its voltage and predict what acid will do to a coin."
---
Drop an iron nail into a blue solution of copper sulfate, and in a minute it is red. Drop a copper coin into iron sulfate, and nothing will ever happen. Copper takes electrons from iron, and never the other way around. If you let everyone fight everyone, you'd end up with a ranking. It exists, it has been measured to the hundredth of a volt, and it fits on a page.

## What is in the table?

**Standard reduction potentials**, $E^\circ$, at 25 °C, 1 mol/L and 1 bar. All are written as **reductions**. The zero is given to hydrogen.

| Half-reaction | $E^\circ$ (V) |
| --- | --- |
| $\mathrm{F_2 + 2\,e^{-} \rightarrow 2\,F^{-}}$ | +2.87 |
| $\mathrm{MnO_4^{-} + 8\,H^{+} + 5\,e^{-} \rightarrow Mn^{2+} + 4\,H_2O}$ | +1.51 |
| $\mathrm{Cl_2 + 2\,e^{-} \rightarrow 2\,Cl^{-}}$ | +1.36 |
| $\mathrm{O_2 + 4\,H^{+} + 4\,e^{-} \rightarrow 2\,H_2O}$ | +1.23 |
| $\mathrm{NO_3^{-} + 4\,H^{+} + 3\,e^{-} \rightarrow NO + 2\,H_2O}$ | +0.96 |
| $\mathrm{Ag^{+} + e^{-} \rightarrow Ag}$ | +0.80 |
| $\mathrm{Fe^{3+} + e^{-} \rightarrow Fe^{2+}}$ | +0.77 |
| $\mathrm{I_2 + 2\,e^{-} \rightarrow 2\,I^{-}}$ | +0.54 |
| $\mathrm{Cu^{2+} + 2\,e^{-} \rightarrow Cu}$ | +0.34 |
| $\mathrm{2\,H^{+} + 2\,e^{-} \rightarrow H_2}$ | 0.00 |
| $\mathrm{Pb^{2+} + 2\,e^{-} \rightarrow Pb}$ | −0.13 |
| $\mathrm{Fe^{2+} + 2\,e^{-} \rightarrow Fe}$ | −0.44 |
| $\mathrm{Zn^{2+} + 2\,e^{-} \rightarrow Zn}$ | −0.76 |
| $\mathrm{Al^{3+} + 3\,e^{-} \rightarrow Al}$ | −1.66 |
| $\mathrm{Mg^{2+} + 2\,e^{-} \rightarrow Mg}$ | −2.37 |
| $\mathrm{Li^{+} + e^{-} \rightarrow Li}$ | −3.04 |

At the top **left**, the best oxidizing agents. At the bottom **right**, the best reducing agents. **The higher one takes electrons from the lower one.**

## How do you build a cell?

The one with the **higher** $E^\circ$ is reduced: **cathode**, positive pole. The one with the **lower** is oxidized: **anode**, negative pole.

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}
$$

**A memory aid:** *An Ox, Red Cat.* Anode oxidation, reduction cathode.

![A cell with a zinc bar in zinc sulfate and a copper bar in copper sulfate, joined by a wire with a voltmeter and by a salt bridge. Arrows show the electrons going from zinc to copper and the ions in the bridge.](/figures/galvanic.svg)

**Problem 1. Daniell's.** Zinc and copper. Copper is higher: cathode. $E^\circ = 0.34 - (-0.76) = 1.10$ V.

Anode (−): $\mathrm{Zn \rightarrow Zn^{2+} + 2\,e^{-}}$. Cathode (+): $\mathrm{Cu^{2+} + 2\,e^{-} \rightarrow Cu}$. Total: $\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu}$.

**Notation**, anode on the left: $\mathrm{Zn}$ | $\mathrm{Zn^{2+}}$ (1 mol/L) ‖ $\mathrm{Cu^{2+}}$ (1 mol/L) | $\mathrm{Cu}$.

Electrons go by the **wire** from anode to cathode. In the **salt bridge**, with $\mathrm{KNO_3}$, the ions close the circuit: $\mathrm{NO_3^{-}}$ to the anode, $\mathrm{K^{+}}$ to the cathode. Without a bridge, charge piles up and it stops in an instant.

**Problem 2. Different numbers of electrons.** Aluminum and silver. $E^\circ = 0.80 + 1.66 = 2.46$ V. $\mathrm{Al + 3\,Ag^{+} \rightarrow Al^{3+} + 3\,Ag}$. The half-reaction of silver is multiplied by 3, but its **potential isn't**. A volt is energy **per charge**. Three times the electrons, three times the energy, the same volts.

If a half-reaction has no solid, such as $\mathrm{Fe^{3+}/Fe^{2+}}$, use a bar of **platinum**, which only carries the electrons.

## Will it happen by itself?

$$
\Delta G^\circ = -nFE^\circ
$$

$E^\circ > 0$: spontaneous. $E^\circ < 0$: the reverse is.

**The method.** Say who would be reduced and who oxidized, and subtract.

**Problem 3. Does acid attack metals?** $\mathrm{H^{+}}$ has 0.00. It oxidizes those **below**: Zn, Fe, Al, Mg, Pb. Not copper or silver. **But nitric acid** attacks with its nitrate, +0.96. It does dissolve copper and silver: $0.96 - 0.34 = +0.62$ V. Gold (+1.50) resists it.

**Problem 4.** *Can $\mathrm{Fe^{3+}}$ oxidize iodide? And chloride?* Iodide: $0.77 - 0.54 = +0.23$. Yes: $\mathrm{2\,Fe^{3+} + 2\,I^{-} \rightarrow 2\,Fe^{2+} + I_2}$. Chloride: $0.77 - 1.36 = -0.59$. No.

**Problem 5. Will $\mathrm{Fe^{2+}}$ and $\mathrm{Ag^{+}}$ react?** $\mathrm{Fe^{2+}}$ can act both ways. Reduced to Fe, −0.44, or oxidized to $\mathrm{Fe^{3+}}$. With $\mathrm{Ag^{+}}$: $0.80 - 0.77 = +0.03$ V. Barely, but yes. It is almost an equilibrium.

**Problem 6. What can you store in what?** Copper sulfate in an iron tank? $0.34 + 0.44 = 0.78 > 0$: the tank dissolves. In a silver one? $0.34 - 0.80 < 0$: safe, if expensive.

## And with other concentrations?

$$
E = E^\circ - \frac{0.0592}{n}\log Q
$$

**Problem 7.** Daniell with $\mathrm{Zn^{2+}}$ 1.0 and $\mathrm{Cu^{2+}}$ 0.010: $E = 1.10 - \frac{0.0592}{2}\log 100 = 1.04$ V. A battery loses strength as it is used up, and when $E = 0$ it is dead: it has reached equilibrium. For Daniell's, $\log K = \frac{2 \times 1.10}{0.0592} = 37$. It goes to the very end.

## Your turn

**Which electrode is the cathode in a cell?** The one with the higher reduction potential. Reduction takes place there, and in a cell it is the positive pole.

**Why don't you multiply the potential when you multiply a half-reaction?** Volts measure energy per unit of charge, so they don't depend on how many electrons pass.

**How do you know if a redox reaction is spontaneous?** Subtract the potential of what is oxidized from that of what is reduced. If the result is positive, it happens.

**What is the salt bridge for?** Its ions move to both sides and keep the solutions neutral, which closes the circuit.

**Why does nitric acid dissolve copper and hydrochloric acid doesn't?** The nitrate ion has a higher potential than copper, and H⁺ a lower one.

## What to take away

In the table of reduction potentials, whoever is higher takes electrons from whoever is lower. In a cell the higher one is the cathode (+, reduction) and the lower the anode (−, oxidation), and $E^\circ = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, without multiplying by coefficients. Positive means spontaneous, $\Delta G^\circ = -nFE^\circ$. Electrons go through the wire from anode to cathode, and ions through the bridge. With other concentrations, use Nernst.
