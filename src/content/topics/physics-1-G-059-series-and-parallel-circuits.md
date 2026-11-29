---
title: "Series and Parallel Circuits"
level: 1
subject: physics
unit: "G"
order: 59
status: "available"
video: null
duration: null
cover: "Two ways of joining components, and the one rule that tells you which is which at a glance."
---
Two batteries. Two ways to join them. One gives twice the voltage. The
other gives the same voltage but lasts twice as long.

That difference comes down to whether you join them in series or in
parallel, and it is one of the first things you need to be able to spot
on sight.

## The defining feature

**Components connected in series are connected along a single "electrical
path",** and each component has the **same electric current** through it,
equal to the current through the network. The voltage across the network
is equal to the **sum** of the voltages across each component.

**Components connected in parallel are connected along multiple paths,**
and each component has the **same voltage** across it, equal to the
voltage across the network. The current through the network is equal to
the **sum** of the currents through each component.

And here is the shortcut that makes it instant:

**In series, the current is the same everywhere.**
**In parallel, the voltage is the same everywhere.**

## Series

Join two components one after another and there is a single path. The
current has nowhere else to go, so the same current flows through both.

**The voltages add.** Two 1.5-volt cells in series give 3 volts.

**The resistances add too:** $R_{total} = R_1 + R_2$.

And the consequence people forget: **if one component fails, the whole
circuit fails.** Break the loop anywhere and no current flows anywhere.

That is why old Christmas lights were wired in series — one bulb blowing
killed the whole string. And it is why the "one fuse protects the
wiring" arrangement works: the fuse is in series with everything.

## Parallel

Join two components across the same two points and each gets the full
voltage.

**The currents add.** Two 1.5-volt cells in parallel still give 1.5
volts, but they can supply twice the current, so they last twice as
long.

**The resistances combine differently:** $\frac{1}{R_{total}} =
\frac{1}{R_1} + \frac{1}{R_2}$.

And the practical consequence: **if one component fails, the others keep
working.** That is why house lighting is wired in parallel — a blown
bulb in one room leaves the rest of the house lit.

## The worked example

Here is a circuit with two resistors in series across a battery.

**Two 3-ohm resistors in series across 6 volts.**

Total resistance: $3 + 3 = 6$ ohms.

Current: $I = V / R = 6 / 6 = 1$ amp.

Voltage across each resistor: $V = IR = 1 \times 3 = 3$ volts. And
$3 + 3 = 6$, which matches the supply. It fits.

**The same two 3-ohm resistors in parallel across 6 volts.**

Total resistance: $\frac{1}{R} = \frac{1}{3} + \frac{1}{3}$, so
$R = 1.5$ ohms.

Current: $I = 6 / 1.5 = 4$ amps. And each branch carries 2 amps, and
$2 + 2 = 4$. It fits.

Voltage across each: 6 volts, the full supply, because they are across
the same two points.

**Parallel gives more current for the same supply. That is why the
resistance is lower.**

## What you meet in the wild

**Christmas lights.** The old ones, in series, so one failure kills the
string. The modern ones have a small chip in each bulb that bypasses the
filament if it fails, so the string keeps working.

**House lighting.** Parallel. Every lamp gets the full mains voltage and
works independently.

**Car headlights.** Often wired so that the dipped beam is on one side and
the main beam on the other, in series, so a failed bulb leaves you with
one headlight rather than none.

**Multiple batteries.** In series for more voltage; in parallel for more
current and longer life. Or both, in banks of cells.

**Christmas lighting on a large building.** Sometimes many identical
circuits in parallel, each with its own fuse, so one faulty circuit does
not black out the whole building.

## Your turn

**A: what is the defining feature of components in series?** They are connected along a single electrical path, and the same electric current flows through every one of them. And that is what makes the rule about adding their resistances work.

**A: what is the defining feature of components in parallel?** They are joined across the same two points, so each one has the full voltage across it. And each branch carries its own current.

**A: two 6-ohm resistors in series across a 12-volt battery. What is the total resistance and the current?** 12 ohms and 1 amp. And the resistances add, and 12 divided by 12 is 1.

**A: the same two 6-ohm resistors in parallel across 12 volts. What is the total resistance and the current?** 3 ohms and 4 amps. And the total resistance in parallel is always smaller than the smallest one, and 12 divided by 3 is 4.

**A: what do the old-style Christmas lights teach you?** That a series string dies with a single failed bulb, because the current has one path and a gap in it stops everything. And that is why modern strings are wired in parallel.

## What to take away

In series, the current is the same everywhere and the voltages add. In
parallel, the voltage is the same everywhere and the currents add. Series
means one failure kills everything; parallel means it does not.
