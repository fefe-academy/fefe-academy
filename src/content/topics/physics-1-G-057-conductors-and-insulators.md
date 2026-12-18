---
title: "Conductors and Insulators"
level: 1
subject: physics
unit: "G"
order: 57
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Why metals conduct and plastics do not, what a semiconductor is for, and where the boundary actually sits."
---
What decides whether a material carries current? A copper wire carries current and a plastic sheath around it does not; both are in the same cable, touching each other, and one carries current while the other refuses to—because of delocalized electrons.

This lesson is about what decides.

## What rule decides whether a material conducts?

It comes straight back to the atomic model from the first lesson of this
unit.

**A conductor has delocalized electrons** — outer electrons that are free
to move through the material. **An insulator has none**; every electron
is bound to its own atom.

That is the whole rule. Everything else is detail.

## Why do metals conduct so well?

Metals conduct, and they conduct well.

**Why.** In a metal, the outer electrons are delocalized. The atoms have
lost them into a shared sea — which is why metals are actually a lattice
of positive ions in a cloud of electrons, not atoms.

When you connect a battery, the electric field pushes the free electrons
along. Because they are in a shared cloud, they can move through the
whole length of the metal.

**Copper, silver and gold** are the best conductors. Copper is used for
wiring because it is nearly as good as silver and a great deal cheaper.
Aluminum is used for overhead power lines for the same reason: it is
light, and the weight of the cable matters over long spans.

**Why are metals good at carrying heat too?** The same free electrons
carry thermal energy. That is why a metal spoon heats up and a wooden one
does not, and why a metal pot spreads a flame around its base.

## What are insulators, and why do they resist charge?

Insulators have no free electrons.

**Rubber, plastic, glass, ceramics, dry wood, fabrics** — all insulators.

Here is the interesting bit: **insulators are not just poor
conductors, they are good at one specific thing.** They resist the
movement of charge. That is exactly what you want from the sheath on a
cable, from the plastic around a plug, and from the glass of a bulb.

**Dry wood and damp wood are different.** Wood is an insulator because
the electrons are bound to the molecules. Wood is porous, and water
dissolves into it. Water — with dissolved salts — conducts. Damp
wood conducts, and that is why the wooden handle of a hammer is a
disaster rather than a safety feature.

## What is a semiconductor and how does it work?

Then there is the class that made the modern world.

**A semiconductor conducts a little, and more importantly its
conductivity can be controlled.**

Pure silicon is a poor conductor. Add a tiny, carefully controlled
amount of another material — **doping** it — and its conductivity changes
enormously.

That is the whole basis of the transistor. The transistor is the basis
of essentially every electronic device ever made.

Why it works: in a pure semiconductor, the electrons are bound to their
atoms and there are almost none free. Add an impurity with the right
number of electrons and you create charge carriers that can move.

**N-type** semiconductors have an extra free electron. **P-type** have
a missing one — a "hole" that behaves like a positive charge carrier.

Putting the two together makes the **p-n junction**, which is the
heart of every diode, every transistor, and every integrated circuit.

A diode is the simplest example of a non-ohmic component. It lets current
flow one way and blocks it the other. That is not a limitation — that is
what it is for.

## Where is the boundary between conductors and insulators?

Here is the practical part, because in real life "conductor" and
"insulator" are not clean categories.

**Liquids.** Pure water is a poor conductor. Ordinary water is not
pure — it has dissolved salts and minerals in it. Salt water
conducts well, because the salt separates into **ions** that are free to
move.

**That is why you never put electricity and water together.** It is
why the bathroom is the most dangerous room in the house: tap water is a
good conductor, and your body is mostly water.

**The human body** conducts. That is how an ECG reads your heartbeat, and
how a defibrillator works — both send current through you, and both
depend on you being conductive enough for the current to arrive.

**Air** normally does not conduct. When the field is strong enough,
the molecules in the air ionize and it becomes a conductor — and that is
a spark. That is lightning. The same threshold is what a lightning
rod is designed to reach deliberately, and bleed off.

## What number replaces the two categories?

The boundary is not a line, and the useful thing is a number for how well
a material conducts.

$$
R = \frac{\rho L}{A}
$$

$\rho$ is the resistivity in ohm-meters, with $L$ the length in meters
and $A$ the cross-section in square meters. Copper is about
$1.7 \times 10^{-8}$ ohm-meters and glass about $10^{12}$, which is roughly
twenty orders of magnitude apart, and that gap is why the two categories feel
like a line.

*Step one, find the question:* the resistance of a length of copper cable, in
ohms.

*Step two, the givens:* the cable is 50 m long, its cross-section is 2.5 mm²,
which is $2.5 \times 10^{-6}$ m², and the resistivity of copper is
$1.7 \times 10^{-8}$ ohm-meters.

*Step three, the equation:* $R = \rho L / A$.

*Step four, the arithmetic:* $R = \frac{1.7 \times 10^{-8} \times 50}{2.5 \times 10^{-6}} = 0.34$ ohms.

*Step five, the check:* a cable that long and that thin should cost a few
tenths of an ohm, and at 10 amps it drops $10 \times 0.34 = 3.4$ volts, which
is the loss that decides how thick a cable has to be.

## How fast do electrons actually move?

The drift speed is the number that surprises people, and it comes from
counting the electrons.

$$
v = \frac{I}{nAq}
$$

$n$ is the number of free electrons per cubic meter, which for copper is
about $8.5 \times 10^{28}$. A current of 5.0 amps in a wire of
cross-section 1.5 mm² gives

$$
v = \frac{5.0}{8.5 \times 10^{28} \times 1.5 \times 10^{-6} \times 1.6 \times 10^{-19}} = 2.45 \times 10^{-4} \ \text{m/s}
$$

That is about a quarter of a millimeter per second, so an electron needs
about 68 minutes to travel a meter. A lamp still lights at once, because
the field reaches the whole wire.

## Your turn

**Where does the rule about conductors come from?** Straight back to the atomic model. A metal has electrons that are not tied to any particular atom, so they can move right through the material, and that is the whole reason it conducts.

**Why do metals conduct well?** Because they have free electrons that can move through the lattice. There are an enormous number of them, so the same current can be carried by a very small drift speed.

**Why do insulators not conduct?** Because they have no free electrons. All of theirs are tied up in chemical bonds, so there is nothing free to carry the charge across.

**What are semiconductors, and why did they change the world?** A class that conducts a little, and much more when you add impurities or heat them. That switchability is what let a whole computer be built out of them.

**Where does the boundary between conductor and insulator really sit?** Not cleanly. In real life a material can sit anywhere between the two, and what matters is how well it conducts, not which side of the line it is on.

## What to take away

Conductors have delocalized electrons and insulators have none.
Semiconductors can be doped to control their conductivity, and that is
what every transistor is. In practice the boundary is not clean:
water conducts because of its dissolved salts, and air conducts once the
field is strong enough to ionize it.
