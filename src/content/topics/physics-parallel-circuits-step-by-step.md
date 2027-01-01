---
title: "Parallel Circuits, Step by Step"
level: 2
subject: physics
unit: "E"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Turn off the kitchen light and the fridge keeps running. See why every home is wired this way, and why adding one more path makes things easier and not harder."
---
At the supermarket one checkout is open and the line is endless. Then a second one opens. Nobody works faster than before, and yet twice as many people leave each minute. Add a third, a fourth, and it gets better still. Each new checkout, even a slow one, helps. Electrons would agree.

## What is a parallel circuit?

In a **parallel circuit** the components are on separate branches, and all of the branches begin and end at the same two points. The current divides at the first point, and it comes together again at the second. Such a point is called a **junction**, or node.

![A battery with two resistors on separate branches. The total current arrives at a junction and splits into two smaller arrows, which join again at the other side.](/figures/parallel.svg)

There are three rules here too, and they are the mirror image of those for series.

**1. The voltage is the same in every branch.** Both ends of each one are joined directly to the battery.

$$
V = V_1 = V_2
$$

**2. The currents add up.** What arrives at a junction has to leave it.

$$
I = I_1 + I_2
$$

**3. The inverses of the resistances add up.**

$$
\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

## Where does that strange third rule come from?

From the first two and from Ohm's law. In each branch, $I_1 = \frac{V}{R_1}$ and $I_2 = \frac{V}{R_2}$. Add them:

$$
\frac{V}{R_{eq}} = \frac{V}{R_1} + \frac{V}{R_2}
$$

Divide everything by $V$, and there it is. Nobody made it up.

For two resistors there's a shortcut: the product divided by the sum, $R_{eq} = \frac{R_1\,R_2}{R_1 + R_2}$. For equal resistors it's even easier. Two equal ones give half, and three equal ones give a third.

**The equivalent is always smaller than the smallest of them.** It's the checkout effect: one more path, however narrow, always helps. If your answer comes out larger than one of the resistors, you've made a mistake. The most common one is forgetting to turn the fraction over at the end.

## How do you solve one?

**Example.** A 12 V battery feeds two resistors in parallel: 6 Ω and 3 Ω. Find all the currents and the equivalent resistance.

1. **Voltage:** 12 V across each.
2. **Currents:** $I_1 = \frac{12}{6} = 2$ A and $I_2 = \frac{12}{3} = 4$ A.
3. **Total:** $I = 2 + 4 = 6$ A.
4. **Equivalent:** $\frac{1}{R_{eq}} = \frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{3}{6}$, so $R_{eq} = \frac{6}{3} = 2\ \Omega$.
5. **Check:** $I = \frac{12}{2} = 6$ A. It agrees with step 3.

Most of the current takes the easy road: the smaller resistor carries the larger share. But some of it goes through the other one too. Electrons don't all choose "the path of least resistance".

## Why are homes wired in parallel?

- Each appliance gets the **full 230 V** it was made for (or 120 V in North America), whatever else is on.
- Each one works **on its own**. If the lamp burns out, the fridge doesn't care.

There is a price. Every appliance you plug in adds its current to the total. The wires in the wall carry the sum, and if it becomes too large they overheat. So each group of outlets has a **circuit breaker** that cuts the current off, usually at 10 A, 16 A or 20 A.

**Example.** On one 16 A circuit you have a heater that takes 9 A, a kettle that takes 8.5 A and a lamp of 0.1 A. Together they take 17.6 A. The breaker trips, and the kitchen goes quiet. Nothing is broken. You asked for too much at once.

## And batteries in parallel?

Equal batteries side by side give the **same voltage** as one, but they share the work and last longer. Never connect different ones like that, because the stronger one would push a current into the weaker one.

Each group is a small parallel circuit on its own.

A fault in the kitchen doesn't leave the bedroom in the dark.

## Your turn

**What is the same in all the branches of a parallel circuit?** The voltage.

**Two resistors of 10 Ω are in parallel. What is the equivalent?** 5 Ω, half of one of them.

**Which branch carries more current, the one with 5 Ω or the one with 50 Ω?** The one with 5 Ω, ten times as much.

**You add a third lamp in parallel. What happens to the other two?** Nothing. They get the same voltage and the same current as before. The battery supplies more.

**How can you tell at once that 8 Ω is wrong for 6 Ω and 12 Ω in parallel?** The equivalent has to be smaller than the smallest resistor, so it must be under 6 Ω. In fact it's 4 Ω.

## What to take away

In parallel every branch gets the full voltage, the currents add up, and the inverses of the resistances add up. The equivalent is always smaller than the smallest resistor, because one more path always helps. At home everything is in parallel, so each appliance works on its own. Plug in too many, and the total current trips the breaker.
