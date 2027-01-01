---
title: "Systems, State Variables and the First Law"
level: 4
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Energy goes in and out of a reaction by two doors, heat and work. Before you open them, learn to draw the line around what you are studying."
---
Snap a light stick and it glows cold. Shake a hand warmer and it burns your pocket. Squeeze an instant ice pack and it freezes your ankle. Three little bags of chemicals, and each one handles energy in its own way. To keep the accounts you need to know two things: whose accounts they are, and which way the money is going.

## What is a system?

The part of the universe that you study. All the rest is the **surroundings**. You draw the line, and you can draw it wherever it suits you.

| System | Exchanges matter? | Exchanges energy? | Example |
| --- | --- | --- | --- |
| open | yes | yes | a cup of coffee |
| closed | no | yes | a sealed bottle of soda |
| isolated | no | no | (almost) a good thermos |

The system is described with **state variables**: $P$, $V$, $T$, amount and composition. Those that depend on the size ($V$, $n$, $U$) are **extensive**. Those that don't ($T$, $P$, density) are **intensive**. Pour out half the coffee: the volume changes, the temperature doesn't.

A **state function** depends only on where you are, and not on how you got there. If you climb a mountain, your height above the sea at the top is the same by the road and by the cliff. The sweat isn't. $U$, $P$, $V$ and $T$ are heights. **Heat and work are sweat**: they depend on the path.

## What does the first law say?

Every substance has an **internal energy** $U$: the motion of its particles and the energy stored in their attractions and bonds. It changes by two routes.

$$
\Delta U = Q + W
$$

**What comes in is positive, what goes out is negative**, always from the point of view of the system. It is like a bank account.

- $Q > 0$: it takes in heat, **endothermic**. $Q < 0$: it gives it off, **exothermic**.
- $W > 0$: you compress it. $W < 0$: it expands and pushes.

(Some books write $\Delta U = Q - W$, with $W$ as the work done **by** the system. The physics is the same. Look at which one your book uses.)

![A cylinder with a gas and a piston. Red arrows show heat entering, positive, and leaving, negative; blue arrows show work done on the gas, positive, and by the gas, negative.](/figures/first-law.svg)

## How much work does a gas do?

When a gas expands against a constant outside pressure, it pushes the air away:

$$
W = -P\,\Delta V
$$

**Example 1.** A gas takes in 500 J and expands from 2.0 to 5.0 L against 1.0 atm. $W = -1.0 \times 3.0 = -3.0$ atm·L $= -304$ J. $\Delta U = 500 - 304 = +196$ J. It received 500, spent 304 on pushing, and saved the rest.

In a reaction, what matters are the **moles of gas**. Since $PV = nRT$, at constant temperature and pressure:

$$
W = -\Delta n_{\text{gas}}RT
$$

**Example 2.** 65.4 g of zinc (1 mol) in acid give 1 mol of $\mathrm{H_2}$ at 298 K. $W = -1 \times 8.31 \times 298 = -2{,}480$ J. The bubbles pay to push the atmosphere aside. If the reaction gives off 152 kJ of heat, $\Delta U = -152 - 2.5 = -154.5$ kJ.

**Example 3. The other way.** $\mathrm{N_2 + 3\,H_2 \rightarrow 2\,NH_3}$ at 298 K: $\Delta n = 2 - 4 = -2$. $W = +4.95$ kJ. The atmosphere works on the system.

## What happens in special cases?

**At constant volume** (a closed steel bomb): $W = 0$, so all the heat is internal energy.

$$
Q_V = \Delta U
$$

**At constant temperature**, for an ideal gas: $\Delta U = 0$, so $Q = -W$. All the heat that comes in goes out as work.

**With no heat exchange** (adiabatic): $\Delta U = W$. A gas that expands fast cools down. Spray a deodorant and feel it. A gas compressed quickly heats up, and so does the pump of a bicycle.

**In a cycle**, you go back to the start: $\Delta U = 0$ and $Q = -W$.

**Example 4. A bomb.** 1.00 g of sucrose (342 g/mol) burns in a bomb calorimeter that takes 8.90 kJ for each degree. The temperature rises 1.85 °C. $Q_V = -16.5$ kJ per gram. Per mole: $\Delta U = -5{,}630$ kJ.

It is the same energy that your body gets from it, more slowly and at 37 °C. Internal energy doesn't care about the path.

## Your turn

**What is the difference between a closed system and an isolated one?** A closed system can exchange energy but not matter, and an isolated one exchanges neither.

**What does it mean that U is a state function?** Its change depends only on the initial and final states, and not on the path between them.

**What sign do Q and W have when a gas gives off heat and is compressed?** Q is negative, because heat leaves, and W is positive, because work is done on the gas.

**Why is no work done in a bomb calorimeter?** Its volume can't change, so the gas pushes nothing away.

**When does a reaction do work on the surroundings?** When it produces more moles of gas than it uses, because the gas must push the air aside.

## What to take away

Draw a line around your system and count from inside: what comes in is positive. The internal energy changes with heat and work, $\Delta U = Q + W$. $U$ is a state function, and $Q$ and $W$ depend on the path. A gas that expands at constant pressure does $W = -P\Delta V$, and in a reaction $W = -\Delta n_{\text{gas}}RT$. At constant volume the heat measured is $\Delta U$.
