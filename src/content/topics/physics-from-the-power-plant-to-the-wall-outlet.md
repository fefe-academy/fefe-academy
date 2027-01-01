---
title: "From the Power Plant to the Wall Outlet"
level: 2
subject: physics
unit: "E"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Behind every switch there is a machine turning, maybe hundreds of kilometers away. Follow the electricity home, and find out why it travels at 400,000 volts."
---
You flip the switch and the room lights up. At that same instant, somewhere far away, a generator has to work a tiny bit harder. There is no big tank of electricity in between. What you use now is being made now.

## What do all power plants have in common?

Almost all of them do one thing: they **turn a generator**. A big electromagnet spins inside coils of wire, and the changing field induces a voltage. The difference is only in what does the turning.

| Plant | What turns the turbine | Energy at the start |
| --- | --- | --- |
| coal, oil, gas | steam or hot gas from burning | chemical |
| nuclear | steam heated by splitting atoms | nuclear |
| hydroelectric | falling water | potential |
| wind | moving air | kinetic |
| solar thermal | steam heated by mirrors | light of the Sun |
| geothermal | steam from hot rocks | heat of the Earth |

So a nuclear plant and a coal plant are, in the end, two ways to boil water.

There is one great exception. **Solar panels** have no turbine and no moving part. Light knocks electrons loose inside a thin layer of silicon and makes a direct current.

![A chain of drawings: a power plant, a transformer that raises the voltage, tall towers with cables, a transformer that lowers it and a house.](/figures/grid.svg)

## Which of them are renewable?

- **Renewable** sources come back by themselves: sun, wind, water, heat from the Earth, wood if you replant the trees.
- **Non-renewable** ones run out: coal, oil, natural gas, uranium.

Each has its price. Burning coal, oil or gas releases carbon dioxide, which warms the planet. Nuclear plants release none while they work, but they leave waste that stays dangerous for thousands of years. Dams flood valleys. Wind and sun are clean and by now cheap, but they don't come when you call them. A country needs a mixture, and ways to store energy: batteries, or pumping water back up to a high lake when there's too much electricity.

## Why does it travel at such a high voltage?

Long cables have resistance, and the current heats them: the loss is $P_{loss} = I^2 R$. To lose less you could use thicker cables, but they would be heavy and expensive. It's better to make the **current** smaller.

Since $P = V\,I$, the same power can travel with a small current if the voltage is high. Here is what that means.

**Example.** A plant sends 100 MW through a line of 10 Ω. How much is lost at 400,000 V? And at 50,000 V?

*At 400,000 V*

1. $I = \frac{100 \times 10^6}{400{,}000} = 250$ A.
2. $P_{loss} = 250^2 \times 10 = 625{,}000$ W. That's 0.6% of the total.

*At 50,000 V*

1. $I = \frac{100 \times 10^6}{50{,}000} = 2{,}000$ A.
2. $P_{loss} = 2{,}000^2 \times 10 = 40{,}000{,}000$ W. That's 40%!

With a voltage eight times as high, the losses are sixty-four times smaller. That's the whole reason for the tall towers.

## Who changes the voltage?

The **transformer**: two coils around the same iron core. If the second coil has more turns, the voltage goes up, and the current goes down in the same measure. With fewer turns, it's the other way around.

$$
\frac{V_1}{V_2} = \frac{N_1}{N_2}
$$

It only works if the field keeps changing, so it needs **alternating current**. This is the main reason why the outlets in the world give AC and not DC.

On the way to your home there are several of them: from about 20,000 V at the plant up to 400,000 V for the long trip, then down to 132,000 V, to 20,000 V near the town, and to 230 V in your street. The last one may be a gray box on a pole or a small building that hums.

## What is in the wall?

An outlet has three contacts. The **live** wire pushes and pulls the current 50 or 60 times a second. The **neutral** wire closes the circuit. The **ground** wire does nothing, unless something goes wrong. If a live wire touches the metal case of a washing machine, the ground wire gives the current an easy way out, and the breaker cuts it off before you touch the machine.

Your home also has a **residual-current device**. It compares what goes out with what comes back. If even 0.03 A is missing, it may be going through a person, and it cuts the power in a few hundredths of a second. Press its test button once a month.

## Your turn

**What do a coal plant and a nuclear plant have in common?** Both heat water to make steam that turns a turbine and a generator.

**Which kind of power plant has no turbine?** The one with solar panels. They turn light directly into a direct current.

**Why is electricity sent at a very high voltage?** The same power needs less current, and the losses depend on the square of the current.

**Why doesn't a transformer work with a battery?** A battery gives a constant current. The magnetic field doesn't change, so nothing is induced in the second coil.

**What is the ground wire for?** It carries the current away safely if a live wire touches the metal case of a device.

## What to take away

Most power plants turn a generator with steam, water or wind, and only solar panels do without one. Transformers raise the voltage for the long trip so that the current and the losses are small, and lower it again near your home. They need alternating current. At home, the ground wire and the residual-current device protect people, and the breaker protects the wires.
