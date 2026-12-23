---
title: "Simple Circuit Calculations"
level: 1
subject: physics
unit: "G"
order: 62
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Putting Ohm's law and the two circuit rules to work on the problems you will actually meet."
---
How do you do simple circuit calculations? A battery, a resistor, a lamp, three quantities, one law, and a couple of rules about how components combine: that is enough to answer almost every question you will meet in this topic.

This lesson is the working one.

## What are the three equations?

Start here, and know these cold:

$$
V = IR \qquad I = \frac{V}{R} \qquad R = \frac{V}{I}
$$

**Always write down which quantity you want, and which two you have.**
Then choose the form of Ohm's law that gives you what you want.

There are three more, for power, that you will need constantly:

$$
P = VI \qquad P = I^2 R \qquad P = \frac{V^2}{R}
$$

Power is measured in watts, and one watt is one joule per second. The
label on an appliance tells you its power.

## What are the two rules for combining components?

Then the rules about combinations, which are where most mistakes are
made.

**Series:** the current is the same everywhere, and the voltages add.

$$
R_{\text{total}} = R_1 + R_2 + R_3 + \cdots
$$

**Parallel:** the voltage is the same everywhere, and the currents add.

$$
\frac{1}{R_{\text{total}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \cdots
$$

Those two are the whole of series and parallel. Everything else is
arithmetic.

## What method should you follow every time?

**Step one: draw the circuit.** Draw it properly, with the battery, every
component, and arrows for the current. Most mistakes are caught at this
step, not at the arithmetic.

**Step two: identify the type.** Is it series or parallel? If the
components are in a single loop, it is series. If they are across the
same two points, it is parallel. Many real circuits are a combination,
and you solve the combination first and then treat it as one component.

**Step three: write down the givens** with their units.

**Step four: find the total resistance** using the right rule.

**Step five: find the current** with Ohm's law, $I = V / R$.

**Step six: find everything else** from the current.

**Step seven: check.** Do the numbers make sense? Is the current the same
everywhere in a series circuit? Do the voltages add up to the supply? Is
the answer a sensible size?

## How do you find current and power?

**A 12-volt battery is connected to a single 4-ohm resistor. Find the
current and the power.**

*Type:* one component. Series or parallel does not matter.

*Total resistance:* 4 ohms.

*Current:* $I = V / R = 12 / 4 = 3$ amps.

*Power:* $P = VI = 12 \times 3 = 36$ watts.

*Check:* $V = IR = 3 \times 4 = 12$ volts. It fits.

## How do you calculate two resistors in series?

**Two 6-ohm resistors in series across a 12-volt battery.**

*Type:* series. Same current through both.

*Total resistance:* $6 + 6 = 12$ ohms.

*Current:* $I = 12 / 12 = 1$ amp. Because it is series, that 1 amp
flows through each resistor.

*Voltage across each:* $V = IR = 1 \times 6 = 6$ volts. $6 + 6 = 12$,
which matches the supply. It fits.

*Power in each:* $P = I^2 R = 1^2 \times 6 = 6$ watts. 12 watts
total, which is $VI = 12 \times 1 = 12$ watts. It fits.

## How do you calculate two resistors in parallel?

**The same two 6-ohm resistors in parallel across 12 volts.**

*Type:* parallel. Same voltage across each.

*Total resistance:* $\frac{1}{R} = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$, so
$R = 3$ ohms.

*Current:* $I = 12 / 3 = 4$ amps.

*Current through each:* $I = V / R = 12 / 6 = 2$ amps. $2 + 2 = 4$,
which matches the total. It fits.

*Power in each:* $P = VI = 12 \times 2 = 24$ watts. 48 watts total.

**Compare that with the series circuit.** Same components, same supply.
Series gives 12 watts; parallel gives 48. Four times the power, because
the total resistance is a quarter.

## How do you find current and lamp voltage?

**A lamp with resistance 12 ohms is connected in series with a 6-ohm
resistor across a 24-volt supply. Find the current, and the voltage
across the lamp.**

*Total resistance:* $12 + 6 = 18$ ohms.

*Current:* $I = 24 / 18 = 1.33$ amps.

*Voltage across the lamp:* $V = IR = 1.33 \times 12 = 16$ volts.

*Voltage across the resistor:* $1.33 \times 6 = 8$ volts. $16 + 8 =
24$, which matches the supply. It fits.

The power in the lamp: $P = VI = 16 \times 1.33 = 21.3$ watts. On its
own across the full 24 volts the same lamp would take $24^2/12 = 48$
watts, so in this circuit it glows dimly.

## How much energy does the circuit use?

The power equations give a rate, and one more equation turns that rate
into a total.

$$
E = Pt
$$

$E$ is the energy in joules, with $P$ in watts and $t$ in seconds. The
unit on an electricity bill is the kilowatt-hour, which is a kilowatt
held for an hour, and one kilowatt-hour is 3.6 million joules.

*Step one, find the question:* the energy the lamp in the last example
uses in two hours, in joules and in kilowatt-hours.

*Step two, the givens:* the lamp takes 21.3 W, and two hours is 7,200 s.

*Step three, the equation:* $E = Pt$.

*Step four, the arithmetic:* $E = 21.3 \times 7200 = 153{,}360$ J, which is
about 153 kJ. 21.3 W is 0.0213 kW, so the same energy is
$0.0213 \times 2 = 0.0426$ kWh, about 0.043 kWh.

*Step five, the check:* 0.0426 kWh times 3.6 million joules is 153,360 J,
which is the figure the first route gave, so the two answers agree.

## What can the equations not tell you?

Every number on this page belongs to an ideal component, and a real one
has a tolerance and a temperature. The resistance of a metal rises as it
heats, so a lit filament is a bigger resistor than the same filament cold,
and that is why a lamp takes its largest current in the first instant.

The supply has the same weakness, because a battery is never exactly
12 volts, and what it delivers falls as it discharges and as the current
drawn from it rises.

## What mistakes come up most often?

The two combination rules get swapped, which is easy to do because the
two sentences sound alike. In parallel the voltage is the same across
every branch and the currents add, and the total resistance comes out smaller
than the smallest branch in the group.

The other mistake is using the total current inside a single branch,
which carries only its own share of the total.

## Your turn

**What are the three equations?** V equals I R, I equals V over R, and R equals V over I. They are the same equation rearranged, and you pick the one with the unknown on its own.

**What are the rules about combinations?** In series the resistances add. In parallel it is the reciprocals that add, and the total is always smaller than the smallest resistance in the group.

**What is the method for solving a simple circuit calculation?** Write
down which quantity you want and which two you have, pick the equation
that has the unknown on its own, substitute, and check the units. Doing
it the same way every time is what stops you making careless mistakes.

**A 12-volt battery is connected to a single 4-ohm resistor. What is the current?** 3 amps, because I equals V over R, and 12 divided by 4 is 3. 3 amps through 4 ohms gives back 12 volts, so the answer checks.

**A lamp of 12 ohms in series with a 6-ohm resistor across a 24-volt supply. What is the current?** About 1.33 amps. The resistances add to 18 ohms, and 24 divided by 18 is 1.33. The lamp gets 16 volts and the resistor gets 8, with the same 1.33 amps through both.

## What to take away

Know Ohm's law in all three forms and the three power formulas. Decide
series or parallel from the drawing, then use the matching rule for the
total resistance. Always check: in series the current is the same
everywhere and the voltages add to the supply.
