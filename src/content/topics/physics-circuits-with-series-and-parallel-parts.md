---
title: "Circuits with Series and Parallel Parts"
level: 2
subject: physics
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Real circuits mix both kinds of connection and look like a tangle. Learn to shrink them piece by piece until one resistor is left, and then to walk the whole way back."
---
A circuit with five resistors looks like a plate of spaghetti. But if you look long enough, you find two resistors in there that are clearly side by side. Replace them with one. Now there are four. Look again, and two of those are in a row. Replace them. In three moves, the monster has become a single resistor and a battery.

## How do you recognize each connection?

Look at the junctions, the points where three or more wires meet.

- Two components are in **series** if all the current that leaves one goes into the other, with **no junction** between them.
- Two are in **parallel** if their **two ends** are joined at the same two junctions.

And some pairs are neither. That's normal. Leave them for later.

If the drawing confuses you, redraw it. A wire has no resistance, so you can stretch it, bend it and move it as you like, as long as the same points stay joined.

## How do you go in and come back?

**Going in:** find the innermost group, replace it by its equivalent, redraw, and repeat until one is left. Then find the total current.

**Coming back:** open up each equivalent in reverse order. A series group hands its **current** on to its parts. A parallel group hands on its **voltage**.

![A 4 ohm resistor in series with two resistors of 6 and 3 ohms in parallel, connected to 12 V. Beside it the circuit is redrawn with 2 ohms in place of the pair, and then with a single resistor of 6 ohms.](/figures/mixed.svg)

**Example 1.** A 12 V battery feeds a 4 Ω resistor in series with a pair in parallel, 6 Ω and 3 Ω.

*Going in*

1. The pair: $\frac{6 \times 3}{6 + 3} = 2\ \Omega$.
2. Now 4 Ω and 2 Ω are in series: $R_{eq} = 6\ \Omega$.
3. Total current: $I = \frac{12}{6} = 2$ A.

*Coming back*

4. The 2 A go through the 4 Ω resistor: $V = 2 \times 4 = 8$ V.
5. The pair gets the rest: $12 - 8 = 4$ V. Or $2 \times 2 = 4$ V, which checks.
6. In the 6 Ω one: $\frac{4}{6} = 0.67$ A. In the 3 Ω one: $\frac{4}{3} = 1.33$ A.
7. Together, $0.67 + 1.33 = 2$ A. It all fits.

A tidy table helps a lot:

| Resistor | $R$ (Ω) | $V$ (V) | $I$ (A) |
| --- | --- | --- | --- |
| first | 4 | 8 | 2 |
| upper branch | 6 | 4 | 0.67 |
| lower branch | 3 | 4 | 1.33 |

Each row obeys Ohm's law. When you know two boxes of a row, the third is yours.

**Example 2.** Now the other way around. On a 10 V source there are two branches in parallel. One has 2 Ω and 3 Ω in series. The other has a single 20 Ω resistor.

1. First branch: $2 + 3 = 5\ \Omega$. It gets the full 10 V, so $I_1 = \frac{10}{5} = 2$ A.
2. Second branch: $I_2 = \frac{10}{20} = 0.5$ A.
3. Total: 2.5 A, and $R_{eq} = \frac{10}{2.5} = 4\ \Omega$.
4. In the first branch, the 2 Ω resistor takes 4 V and the 3 Ω one takes 6 V.

Here you didn't even need the equivalent to begin with. When the branches are joined directly to the battery, start with the branches.

## What happens if something breaks?

Problems like this show whether you understand a circuit, because you can't solve them by heart.

Go back to Example 1 and suppose that the 3 Ω resistor burns out. Its branch is cut. Now 4 Ω and 6 Ω are in series: $I = \frac{12}{10} = 1.2$ A. The voltage of the 6 Ω one rises from 4 V to 7.2 V. If these were lamps, the first would get dimmer and the second would get **brighter**. One lamp breaks and another shines more.

Now suppose that somebody joins the two ends of the 3 Ω resistor with a bare wire. That's a **short circuit**. All the current takes the free path, and both resistors of the pair get nothing. Only the 4 Ω are left, and the current goes up to 3 A.

So before you calculate a change, say aloud what you expect: more current or less, brighter or dimmer. Then let the numbers decide. If they disagree with you, one of the two has something to learn.

It happens to everyone, and it is the best way to learn.

## Your turn

**When are two resistors in series?** When all the current of one goes into the other, with no junction between them.

**Where do you start to simplify a mixed circuit?** With the innermost group, where the parts are clearly all in series or all in parallel.

**What do the parts of a parallel group have in common when you come back?** The voltage.

**A 5 Ω resistor is in series with two of 10 Ω in parallel. What is the equivalent?** $5 + 5 = 10\ \Omega$.

**What does a wire do when it joins both ends of a resistor?** It makes a short circuit. The current goes through the wire and not through the resistor.

## What to take away

To solve a mixed circuit, replace the innermost group by its equivalent and redraw, until one resistor is left. Find the total current. Then go back step by step: parts in series share the current, and parts in parallel share the voltage. Keep a table of R, V and I, and check that voltages and currents add up.
