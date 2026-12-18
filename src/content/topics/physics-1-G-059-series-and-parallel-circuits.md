---
title: "Series and Parallel Circuits"
level: 1
subject: physics
unit: "G"
order: 59
status: "available"
updated: "2026-11-30"
video: null
duration: null
cover: "Two ways of joining components, and the one rule that tells you which is which at a glance."
---
How do two ways of joining two batteries differ? One way gives twice the voltage; the other gives the same voltage but lasts twice as long.

That difference comes down to whether you join them in series or in
parallel, and it is one of the first things you need to be able to spot
on sight.

## What defines series and parallel connections?

**Components connected in series are connected along a single "electrical
path",** and each component has the **same electric current** through it,
equal to the current through the network. The voltage across the network
is equal to the **sum** of the voltages across each component.

**Components connected in parallel are connected along multiple paths,**
and each component has the **same voltage** across it, equal to the voltage
across the network. The current through the network is equal to the
**sum** of the currents through each component.

Here is the shortcut that makes it instant:

**In series, the current is the same everywhere.**
**In parallel, the voltage is the same everywhere.**

There is a test you can apply to any diagram. **If you can remove
one component and the rest of the circuit still works, the components are
in parallel.** If removing one of them breaks the whole thing, they are
in series. That single question settles almost every circuit you will
ever be shown.

## What happens when components are connected in series?

Join two components one after another and there is a single path. The
current has nowhere else to go, so the same current flows through both.

**The voltages add.** Two 1.5-volt cells in series give 3 volts.

**The resistances add too:**

$$
R_{series} = R_1 + R_2
$$

The consequence people forget: **if one component fails, the whole
circuit fails.** Break the loop anywhere and no current flows anywhere.

That is why old Christmas lights were wired in series — one bulb blowing
killed the whole string. It is why the "one fuse protects the
wiring" arrangement works: the fuse is in series with everything.

## What happens when components are connected in parallel?

Join two components across the same two points and each gets the full
voltage.

**The currents add.** Two 1.5-volt cells in parallel still give 1.5
volts, but they can supply twice the current, so they last twice as long.

**The resistances combine differently:**

$$
\frac{1}{R_{parallel}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

The practical consequence: **if one component fails, the others keep
working.** That is why house lighting is wired in parallel — a blown
bulb in one room leaves the rest of the house lit.

Here is why the parallel resistance always comes out *smaller* than
either resistor on its own. Every extra path is an easier way for the
current to get from one side of the supply to the other, and more paths
means less resistance overall. That is the opposite of the series rule,
where more components means more resistance, because there the current has
to squeeze through all of them in turn.

## How do voltage and resistance set the current?

The current in a circuit is set by the voltage and the resistance
together:


$$
I = \frac{V}{R}
$$


Here is a circuit with two resistors in series across a battery.

### How do the series and parallel results compare?

Two resistors of 6.0 ohm each are connected to a 12 V supply. What
is the total resistance and the current, first in series and then in
parallel?

*Step one, find the question:* the resistance and the current in each
arrangement.

*Step two, the givens:* two 6.0 ohm resistors and a 12 V supply.

*Step three, the formulas:* resistances add in series, the reciprocals add
in parallel, and $I = V/R$.

*Step four, substitute:* and in series, $R = 6.0 + 6.0 = 12.0$ ohm, so
$I = 12/12.0 = 1.0$ A. In parallel, $1/R = 1/6.0 + 1/6.0 = 0.333$,
so $R = 3.0$ ohm and $I = 12/3.0 = 4.0$ A.

*Step five, the check:* and the parallel arrangement has a quarter of the
resistance and four times the current, and both currents split equally
between the two resistors, so 2 A each.

In series, each of the two resistors has 6 volts across it, because
$6.0 \times 1.0 = 6$ V, and 6 plus 6 is 12, which matches the supply. 
in parallel, each branch has the full 12 volts across it, because they are
across the same two points.

**Parallel gives more current for the same supply. That is why the
resistance is lower.**

## Why does a lamp in parallel make others brighter?

It is because the supply voltage does not change when you add a branch,
so the other lamps get exactly the same voltage as before and draw exactly
the same current. In series the other lamps get less than the full
voltage, so they dim.

That is why a chandelier with a pull chain is wired in parallel, and why
switching one lamp on does not make the rest of the room flicker.

The same thing happens in reverse when you take a lamp away. In
parallel, the lamps that are left are unaffected — the supply still has the
same voltage across it, and each lamp still carries its own current. In
series, opening one gap stops the current everywhere, and every lamp goes
out at once.

## What circuits will you meet in real life?

**Christmas lights.** The old ones, in series, so one failure kills
the string. The modern ones have a small chip in each bulb that bypasses
the filament if it fails, so the string keeps working.

**House lighting.** Parallel. Every lamp gets the full mains
voltage and works independently.

**Car headlights.** Often wired so that the dipped beam is on one
side and the main beam on the other, in series, so a failed bulb leaves you
with one headlight rather than none.

**Multiple batteries.** In series for more voltage; in parallel for
more current and longer life. Sometimes both, in banks of cells.

**Christmas lighting on a large building.** Sometimes many
identical circuits in parallel, each with its own fuse, so one faulty
circuit does not black out the whole building.

## Your turn

**What is the defining feature of components in series?** They are connected along a single electrical path, and the same electric current flows through every one of them. That is what makes the rule about adding their resistances work.

**What is the defining feature of components in parallel?** They are joined across the same two points, so each one has the full voltage across it. Each branch carries its own current.

**Two 6-ohm resistors in series across a 12-volt battery. What is the total resistance and the current?** 12 ohms and 1 amp. The resistances add, and 12 divided by 12 is 1.

**The same two 6-ohm resistors in parallel across 12 volts. What is the total resistance and the current?** 3 ohms and 4 amps. The total resistance in parallel is always smaller than the smallest one, and 12 divided by 3 is 4.

**What do the old-style Christmas lights teach you?** That a series string dies with a single failed bulb, because the current has one path and a gap in it stops everything. That is why modern strings are wired in parallel.

## What to take away

In series, the current is the same everywhere and the voltages add. In
parallel, the voltage is the same everywhere and the currents add. Series
means one failure kills everything; parallel means it does not.
