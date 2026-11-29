---
title: "Simple Circuit Calculations"
level: 1
subject: physics
unit: "G"
order: 62
status: "available"
video: null
duration: null
cover: "Putting Ohm's law and the two circuit rules to work on the problems you will actually be set."
---
A battery, a resistor, a lamp. Three quantities, one law, and a couple of
rules about how components combine. That is enough to answer almost every
question you will be set in this topic.

This lesson is the working one.

## The three equations

Start here, and know these cold:


$$
V = IR \qquad I = \frac{V}{R} \qquad R = \frac{V}{I}
$$


**Always write down which quantity you want, and which two you have.**
Then choose the form of Ohm's law that gives you what you want.

And there are two more that you will need constantly:


$$
P = VI \qquad P = I^2 R \qquad P = \frac{V^2}{R}
$$


Power is measured in watts, and one watt is one joule per second. A
watermark on an appliance tells you its power.

## The two rules

And then the rules about combinations, which are where most marks are
lost.

**Series:** the current is the same everywhere, and the voltages add.


$$
R_{total} = R_1 + R_2 + R_3 + \cdots
$$


**Parallel:** the voltage is the same everywhere, and the currents add.


$$
\frac{1}{R_{total}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \cdots
$$


Those two are the whole of series and parallel. Everything else is
arithmetic.

## The method

And here is a routine that works every time.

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

## Worked example one

**A 12-volt battery is connected to a single 4-ohm resistor. Find the
current and the power.**

*Type:* one component. Series or parallel does not matter.

*Total resistance:* 4 ohms.

*Current:* $I = V / R = 12 / 4 = 3$ amps.

*Power:* $P = VI = 12 \times 3 = 36$ watts.

*Check:* $V = IR = 3 \times 4 = 12$ volts. It fits.

## Worked example two

**Two 6-ohm resistors in series across a 12-volt battery.**

*Type:* series. Same current through both.

*Total resistance:* $6 + 6 = 12$ ohms.

*Current:* $I = 12 / 12 = 1$ amp. And because it is series, that 1 amp
flows through each resistor.

*Voltage across each:* $V = IR = 1 \times 6 = 6$ volts. And $6 + 6 = 12$,
which matches the supply. It fits.

*Power in each:* $P = I^2 R = 1^2 \times 6 = 6$ watts. So 12 watts
total, which is $VI = 12 \times 1 = 12$ watts. It fits.

## Worked example three

**The same two 6-ohm resistors in parallel across 12 volts.**

*Type:* parallel. Same voltage across each.

*Total resistance:* $\frac{1}{R} = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$, so
$R = 3$ ohms.

*Current:* $I = 12 / 3 = 4$ amps.

*Current through each:* $I = V / R = 12 / 6 = 2$ amps. And $2 + 2 = 4$,
which matches the total. It fits.

*Power in each:* $P = VI = 12 \times 2 = 24$ watts. So 48 watts total.

**Compare that with example two.** Same components, same supply. Series
gives 12 watts; parallel gives 48. Four times the power, because the
total resistance is a quarter.

## Worked example four

**A lamp with resistance 12 ohms is connected in series with a 6-ohm
resistor across a 24-volt supply. Find the current, and the voltage
across the lamp.**

*Total resistance:* $12 + 6 = 18$ ohms.

*Current:* $I = 24 / 18 = 1.33$ amps.

*Voltage across the lamp:* $V = IR = 1.33 \times 12 = 16$ volts.

*Voltage across the resistor:* $1.33 \times 6 = 8$ volts. And $16 + 8 =
24$, which matches the supply. It fits.

And the power in the lamp: $P = VI = 16 \times 1.33 = 21.3$ watts. So
it is a 24-volt-ish lamp of about 21 watts.

## Your turn

**A: a 9-volt battery across a 27-ohm resistor.** $I = 9/27 = 0.33$
amps. Power: $P = VI = 9 \times 0.33 = 3$ watts.

**B: three 4-ohm resistors in series across 12 volts.** Total 12 ohms.
Current 1 amp. Voltage across each 4 volts.

**C: three 4-ohm resistors in parallel across 12 volts.** Total: $\frac{1}{R}
= 3 \times \frac{1}{4}$, so $R = 1.33$ ohms. Current 9 amps. Voltage
across each 12 volts.

**D: two 10-ohm resistors in parallel.** Total 5 ohms. If the supply is
10 volts, the current is 2 amps, and each branch carries 1 amp.

## What to take away

Know Ohm's law in all three forms and the three power formulas. Decide
series or parallel from the drawing, then use the matching rule for the
total resistance. And always check: in series the current is the same
everywhere and the voltages add to the supply.
