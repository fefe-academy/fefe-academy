---
title: "Galvanic Cells and How a Battery Works"
level: 4
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two half-reactions, a wire, and something in the wire that lets the ions through. That is the whole of a battery."
---
Put a strip of zinc into copper sulfate solution and something happens
immediately: dark solid collects on the zinc, and the blue fades from the
solution.

The reaction runs, and the energy it releases leaves as heat. The trick is
to make it leave as electricity instead.

## The cell

**And a galvanic cell, or voltaic cell, is an electrochemical cell in which
an electric current is generated from spontaneous oxidation–reduction
reactions.** An example consists of two different metals, each immersed in
separate beakers containing their respective metal ions in solution, that
are connected by a salt bridge or separated by a porous membrane.

**And the reaction in that beaker is the familiar one:**


$$
Zn(s) + Cu^{2+}(aq) \rightarrow Zn^{2+}(aq) + Cu(s)
$$


**And when the metals are in separate beakers, the electrons have to travel
through the wire instead of straight from one atom to the next.** And that
is what turns a chemical reaction into a circuit.

**And the salt bridge does the other half of the job.** As zinc atoms
become zinc ions, the solution near the zinc electrode gains positive
charge, and as copper ions become copper metal, the solution near the
copper electrode loses positive charge. **And the salt bridge carries ions
to put the charges back right, so that each half-cell stays electrically
neutral and the current keeps flowing.**

**And the whole cell can be written in one line, the cell diagram:**


$$
Zn(s)\ |\ Zn^{2+}(1\ \text{M})\ |\ Cu^{2+}(1\ \text{M})\ |\ Cu(s)
$$


**And the single vertical line is the limit between the phases where
oxidation happens, and the double line is the salt bridge.**

**And then Faraday showed that the galvanic cell was chemical in nature.**
Galvani thought the source of electricity was in the animal, Volta thought
it was in the physical properties of the isolated electrodes, but Faraday
correctly identified the source of emf as the chemical reactions at the
two electrode–electrolyte interfaces. And he introduced the vocabulary:
electrode, cathode and anode, electrolyte, and ion.

**And the names still used today come from that work.** Oxidation happens
at the anode and reduction at the cathode.

## The cell potential

**And the potential of a galvanic cell comes from the difference between
the two electrode potentials.** For a redox reaction that takes place in a
cell, the potential difference is:


$$
E^{\ominus}_{cell} = E^{\ominus}_{red}(cathode) - E^{\ominus}_{red}(anode) = E^{\ominus}_{red}(cathode) + E^{\ominus}_{oxi}(anode)
$$


**And the electrode potentials are independent of the number of electrons
transferred, because they are expressed in volts, which measure energy per
electron transferred.** And so the two can be combined even if different
numbers of electrons are involved in the two electrode reactions.

## Worked calculation

**And here is the classic cell.** A zinc electrode in zinc sulfate solution
and a copper electrode in copper sulfate solution, with a salt bridge
between them.

**Step one, write the two half-equations and their potentials.**


$$
Zn^{2+}(aq) + 2e^- \rightleftharpoons Zn(s) \qquad E^{\ominus} = -0.76\ \text{V}
$$


$$
Cu^{2+}(aq) + 2e^- \rightleftharpoons Cu(s) \qquad E^{\ominus} = +0.34\ \text{V}
$$


**Step two, decide which way it runs.** The half with the higher reduction
potential runs as the reduction, at the cathode. **And copper at +0.34 V is
higher than zinc at −0.76 V, so copper is the cathode and zinc is the
anode.**

**Step three, calculate the cell potential.**


$$
E^{\ominus}_{cell} = (+0.34) - (-0.76) = +1.10\ \text{V}
$$


**And that is the Daniell cell, and 1.10 V is its standard voltage.**

**Step four, and the sign tells you whether it works.** In a galvanic cell
the Gibbs free energy change must be negative, in accordance with the
equation:


$$
\Delta G = -nFE_{cell}
$$


**And here $n$ is the number of moles of electrons per mole of products
and $F$ is the Faraday constant, about 96,485 C/mol.** And since $n$ and
$F$ are both positive, a negative $\Delta G$ requires a positive
$E_{cell}$. **And that is the rule: if $E^{\ominus}_{cell} > 0$, the process
is spontaneous and the cell is galvanic; if it is negative, the reaction
will not run on its own and you have to push it.**

**And the free energy for this cell works out.** With $n = 2$ and
$E_{cell} = 1.10$ V:


$$
\Delta G = -(2)(96485)(1.10) = -212\ \text{kJ mol}^{-1}
$$


**And that is a large negative number, which is what makes the zinc and
copper cell such a useful source of current.**

**And one detail that saves marks.** Changes in the stoichiometric
coefficients of a balanced cell equation will not change the $E^{\ominus}$
value, because the standard electrode potential is an intensive property.

**And there is also a link to the equilibrium constant you have already
met**, and the two are the same fact seen twice:


$$
\Delta G^{\ominus} = -RT\ln K = -nFE^{\ominus}_{cell}
$$


**And rearranging gives $E^{\ominus}_{cell} = \frac{RT}{nF}\ln K$, so a
large equilibrium constant and a large cell potential mean the same.

## Batteries and fuel cells

**And a battery is a galvanic cell, or a stack of them, packaged so that
it can be carried around.** And a zinc–air battery sits halfway between a
battery and a fuel cell: the reactions produce a theoretical voltage of
1.65 volts, reduced to 1.35–1.4 V in available cells, and the zinc is the
fuel, so the oxidized paste can be replaced with fresh.

**And a fuel cell is an electrochemical cell that converts the chemical
energy of a fuel, often hydrogen, and an oxidizing agent, often oxygen,
into electricity through a pair of redox reactions.** Fuel cells differ from
most batteries in requiring a continuous source of fuel and oxygen, usually
from air, to sustain the chemical reaction, whereas in a battery the
chemical energy usually comes from substances already present.

**And the first fuel cells were invented by Sir William Grove in 1838**,
and the first commercial use came almost a century later with Francis
Thomas Bacon's hydrogen–oxygen fuel cell of 1932.

**And the numbers explain why they are stacked.** Individual fuel cells
produce relatively small electrical potentials, about 0.7 volts, so cells
are placed in series to create sufficient voltage to meet an application's
requirements. And the efficiency decides whether they are worth building:
the energy efficiency of a fuel cell is generally between 40 and 60%;
however, if waste heat is captured in a cogeneration scheme, efficiencies
of up to 85% can be obtained.

## Your turn

**A cell has a copper electrode and a magnesium electrode. Which is the
anode?** Magnesium, because its standard reduction potential is far lower
than copper's, so magnesium is oxidized.

**Why does the salt bridge have to be in the circuit at all?** Because
charge builds up in each half-cell as the reaction proceeds, and the
build-up stops the current.

**What happens to the cell potential if you double every coefficient in
the balanced equation?** Nothing. The standard electrode potential is an
intensive property.

**A cell has $E^{\ominus}_{cell} = +0.46$ V and transfers 2 moles of
electrons. What is $\Delta G^{\ominus}$?**
$-(2)(96485)(0.46) = -88.8$ kJ/mol.

**Why are fuel cells stacked in series?** Because each one produces
only about 0.7 volts, which is far too little for anything useful.

## What to take away

A galvanic cell is two half-reactions separated so that the electrons
have to go through a wire, with a salt bridge keeping the charges in each
half-cell balanced. The cell potential is the difference between the two
standard reduction potentials, and its sign tells you whether the reaction
runs on its own. Everything else — batteries, fuel cells, the electrolysis
that reverses it — is this one arrangement with different materials in it.
