---
title: "Galvanic Cells and How a Battery Works"
level: 5
subject: chemistry
unit: "H"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two half-reactions, a wire that carries the electrons, and a bridge that lets the ions through. That is the whole of a battery."
---
What happens when you put a strip of zinc into copper sulfate solution? Something happens immediately: dark solid collects on the zinc, and the blue fades from the solution.

The reaction runs, and the energy it releases leaves as heat. The trick is
to make it leave as electricity instead.

## What is a galvanic cell?

**A galvanic cell, or voltaic cell, is an electrochemical cell in which
an electric current is generated from spontaneous oxidation–reduction
reactions.** An example consists of two different metals, each immersed in
separate beakers containing their respective metal ions in solution, that
are connected by a salt bridge or separated by a porous membrane.

**With zinc and copper, the overall reaction is the familiar one:**

$$
\mathrm{Zn(s)} + \mathrm{Cu^{2+}(aq)} \rightarrow \mathrm{Zn^{2+}(aq)} + \mathrm{Cu(s)}
$$

**When the metals are in separate beakers, the electrons have to travel
through the wire instead of straight from one atom to the next.** That
is what turns a chemical reaction into a circuit.

**The salt bridge does the other half of the job.** As zinc atoms
become zinc ions, the solution near the zinc electrode gains positive
charge, and as copper ions become copper metal, the solution near the
copper electrode loses positive charge. **The salt bridge carries ions
to put the charges back right, so that each half-cell stays electrically
neutral and the current keeps flowing.**

**The whole cell can be written in one line, the cell diagram:**

$$
\mathrm{Zn(s)}\ |\ \mathrm{Zn^{2+}}(1\ \text{M})\ \|\ \mathrm{Cu^{2+}}(1\ \text{M})\ |\ \mathrm{Cu(s)}
$$

**A single vertical line marks the boundary between two phases, here a
metal and the solution around it, and the double line is the salt
bridge.** By convention the anode, where oxidation happens, is written
on the left.

**It was Michael Faraday who showed that the galvanic cell is
chemical in nature.** Luigi Galvani, who had made frogs' legs twitch with two metals, thought the electricity came from the animal, and Alessandro Volta thought it came from the contact between the metals. Faraday correctly identified the source of emf as the chemical reactions at the
two electrode–electrolyte interfaces. He introduced the vocabulary:
electrode, cathode and anode, electrolyte, and ion.

**The names still used today come from that work.** Oxidation happens
at the anode and reduction at the cathode.

## How do you find the cell potential?

**The potential of a galvanic cell comes from the difference between
the two electrode potentials.** For a redox reaction that takes place in a
cell, the potential difference is:

$$
E^{\ominus}_{\text{cell}} = E^{\ominus}_{\text{red}}(\text{cathode}) - E^{\ominus}_{\text{red}}(\text{anode}) = E^{\ominus}_{\text{red}}(\text{cathode}) + E^{\ominus}_{\text{ox}}(\text{anode})
$$

**The electrode potentials are independent of the number of electrons
transferred, because they are expressed in volts, which measure energy per
electron transferred.** The two can be combined even if different
numbers of electrons are involved in the two electrode reactions.

## How do you calculate a galvanic cell's potential?

A zinc electrode in zinc sulfate solution and a copper electrode in copper sulfate solution, with a salt bridge between them.

**Step one, write the two half-equations and their potentials.**

$$
\mathrm{Zn^{2+}(aq)} + 2e^- \rightleftharpoons \mathrm{Zn(s)} \qquad E^{\ominus} = -0.76\ \text{V}
$$

$$
\mathrm{Cu^{2+}(aq)} + 2e^- \rightleftharpoons \mathrm{Cu(s)} \qquad E^{\ominus} = +0.34\ \text{V}
$$

**Step two, decide which way it runs.** The half with the higher reduction
potential runs as the reduction, at the cathode. **Copper at +0.34 V is
higher than zinc at −0.76 V, so copper is the cathode and zinc is the
anode.**

**Step three, calculate the cell potential.**

$$
E^{\ominus}_{\text{cell}} = (+0.34) - (-0.76) = +1.10\ \text{V}
$$

**That is the Daniell cell, and 1.10 V is its standard voltage.**

**Step four, and the sign tells you whether it works.** In a galvanic cell
the Gibbs free energy change must be negative, in accordance with the
equation:

$$
\Delta G = -nFE_{\text{cell}}
$$

**Here $n$ is the number of moles of electrons per mole of products and
$F$ is the Faraday constant, about 96,485 C/mol.** Since $n$ and $F$ are
both positive, a negative $\Delta G$ requires a positive $E_{\text{cell}}$.
**That is the rule under standard conditions: if
$E^{\ominus}_{\text{cell}} > 0$, the process is spontaneous and the cell is
galvanic; if it is negative, the reaction will not run on its own and
you have to push it.**

**The free energy for this cell works out.** With $n = 2$ and
$E_{\text{cell}} = 1.10$ V:

$$
\Delta G = -(2)(96{,}485)(1.10) = -212\ \text{kJ mol}^{-1}
$$

**That is a large negative number, which is what makes the zinc and
copper cell such a useful source of current.**

**One detail trips people up.** Changes in the stoichiometric
coefficients of a balanced cell equation will not change the
$E^{\ominus}$ value, because the standard electrode potential is an
intensive property.

**There is also a link to the equilibrium constant you have already
met**, and the two are the same fact seen twice:

$$
\Delta G^{\ominus} = -RT\ln K = -nFE^{\ominus}_{\text{cell}}
$$

**Rearranging gives $E^{\ominus}_{\text{cell}} = \frac{RT}{nF}\ln K$, so a
large equilibrium constant and a large cell potential mean the same
thing.**

## How do batteries and fuel cells work?

**A battery is a galvanic cell, or a stack of them, packaged so that
it can be carried around.** A zinc–air battery sits halfway between a
battery and a fuel cell: the reactions produce a theoretical voltage of
1.65 volts, reduced to 1.35–1.4 V in available cells, and the zinc is the
fuel, so the oxidized paste can be replaced with fresh.

**A fuel cell is an electrochemical cell that converts the chemical
energy of a fuel, often hydrogen, and an oxidizing agent, often oxygen,
into electricity through a pair of redox reactions.** Fuel cells differ from
most batteries in requiring a continuous source of fuel and oxygen, usually
from air, to sustain the chemical reaction, whereas in a battery the
chemical energy usually comes from substances already present.

**The first fuel cells were invented by Sir William Grove in 1838**,
and the first commercial use came almost a century later with Francis
Thomas Bacon's hydrogen–oxygen fuel cell of 1932.

**The numbers explain why they are stacked.** Individual fuel cells
produce relatively small electrical potentials, about 0.7 volts, so cells
are placed in series to create sufficient voltage to meet an application's
requirements. The efficiency decides whether they are worth building:
the energy efficiency of a fuel cell is generally between 40 and 60%;
however, if waste heat is captured in a cogeneration scheme, efficiencies
of up to 85% can be obtained.

## Your turn

**A cell has a copper electrode and a magnesium electrode. Which is the
anode?** Magnesium, because its standard reduction potential is far lower
than copper's, so magnesium is oxidized.

**Why does the salt bridge have to be in the circuit at all?** Because
charge builds up in each half-cell as the reaction proceeds, and the
buildup stops the current.

**What happens to the cell potential if you double every coefficient in
the balanced equation?** Nothing. The standard electrode potential is an
intensive property.

**A cell has $E^{\ominus}_{\text{cell}} = +0.46$ V and transfers 2 moles of
electrons. What is $\Delta G^{\ominus}$?**
$-(2)(96{,}485)(0.46) = -88.8$ kJ/mol.

**Why are fuel cells stacked in series?** Because each one produces
only about 0.7 volts, which is far too little for anything useful.

## What to take away

A galvanic cell is two half-reactions separated so that the electrons
have to go through a wire, with a salt bridge keeping the charges in each
half-cell balanced. The cell potential is the difference between the two
standard reduction potentials, and its sign tells you whether the reaction
runs on its own. Everything else — batteries, fuel cells, the electrolysis
that reverses it — is this one arrangement with different materials in it.
