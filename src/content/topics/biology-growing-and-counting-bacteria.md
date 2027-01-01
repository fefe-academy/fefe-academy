---
title: "Growing and Counting Bacteria"
level: 5
subject: biology
unit: "L"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A kitchen sponge can hold as many bacteria as there are people on Earth, in a piece the size of a sugar cube. How does anybody count them? With tenfold steps, a dish and a logarithm."
---
In 2017, the microbiologist Markus Egert and his team in Germany collected used kitchen sponges from 14 households. They looked inside with a microscope and by reading DNA. In the densest places, they found 54 billion bacteria per cubic centimeter. That's seven times as many as there are people, in a sugar cube. Such a density is otherwise only known from droppings. The newspapers were thrilled, and everybody threw their sponge away. Most of the bacteria were harmless, by the way. But let's stop at the number. 54 billion. Nobody has counted up to that. If you managed one per second, you'd need 1,700 years. So how do they know?

## What do bacteria need?

Water, warmth, the right pH, a source of energy and carbon, nitrogen, and a few minerals. In a school laboratory, it comes as a broth, or as a jelly with **agar**, which is made from seaweed and which hardly any of them can eat. That was the idea of Fanny Hesse, who knew it from making jam. Before that, they'd used gelatin, which melts in summer.

**Keeping it clean.** Everything else is full of microbes too, so tools and broth are *sterilized* (121 °C with steam under pressure, for 15 minutes). In a **pure culture**, all cells descend from a single one.

## Why does the curve look like that?

![The logarithm of the number of cells against time: a flat lag phase, a straight rise, a plateau, and a decline, with a small picture of the dish for each.](/figures/growth-phases.svg)

1. **Lag.** They unpack, make enzymes. Nobody divides yet.
2. **Exponential.** Each doubles in a fixed time $g$. In a logarithmic plot: a straight line.
3. **Stationary.** Food's running out, waste is piling up. As many die as are born.
4. **Death.** Exponential, too.

**Example 1. Doubling time from two counts.** At 1 hour: $2\cdot10^4$, at 4 hours: $5.12\cdot10^6$. Factor 256: 8 doublings in 3 hours. $g = 22.5$ minutes.

**Example 2. Why not forever?** One cell of $10^{-12}$ g, doubling every 20 minutes. After 2 days, 144 doublings: $2\cdot10^{43}$ cells, $2\cdot10^{31}$ g. That's 4,000 times the mass of the Earth. So there has to be a plateau.

## Counting, method one: dilute

You can't count a million dots on a dish. So you thin it out until you get a number that you can count.

![Five tubes in a row, each getting 1 mL from the one before and 9 mL of water, with a dish below each: covered, hundreds, 42, 4 and none.](/figures/dilution-row.svg)

**Example 3.** On the dish for $10^{-5}$, with 0.1 mL, there are 42 colonies: $42/(0.1\cdot10^{-5}) = 4.2\cdot10^7$ per mL.

**Why 30 to 300?** With 4 colonies, chance is too large: $\sqrt4/4 = 50\%$ uncertainty. With 100: 10%. Above 300, they grow into one another.

CFU means *colony-forming unit*. If two stick together, they make one colony. So we don't count cells but what grows.

## Other ways

| Method | Counts | For and against |
| --- | --- | --- |
| dish | living | 1 to 2 days; only those that like the food |
| counting chamber | all, dead ones too | at once; needs many |
| **turbidity** | all | seconds; has to be calibrated |
| DNA | all, and who they are | expensive; also dead ones |

**Example 4. The chamber.** A small square measures 0.05 × 0.05 × 0.02 mm: $5\cdot10^{-8}$ mL. On average, 3 cells per square: $6\cdot10^7$ per mL.

**Chamber and dish don't agree?** They don't have to. The difference is the dead ones and those that don't like your jelly. With soil or seawater, often only 1% grow. This has a name: *the great plate count anomaly*.

**Which method would you choose?** That depends on the question. A dairy wants to know how many *living* microbes are in its milk, so it uses dishes. A brewer who needs an answer in five minutes uses the chamber and a dye for the dead ones. And the people with the sponge wanted to know who lives in it, including all those that nobody can grow. So they read DNA and looked through the microscope.

## How do you stop them?

- **Cold** slows them down but rarely kills. In the fridge, $g$ goes from 20 minutes to many hours.
- **Heat** kills by a fixed share per minute.
- **Salt, sugar, drying** take away their water. Jam and ham.
- **Acid**: pickles, yogurt.

**Example 5. Pasteurizing.** At 72 °C, $D = 3$ s for a certain microbe. 15 seconds are 5 D: from 100,000 per mL, one is left.

## Your turn

**What are the four phases of a growth curve?** Lag, exponential, stationary and death.

**What does a straight line in a logarithmic plot tell you?** That the cells are growing exponentially, with a constant doubling time.

**Why do you dilute before you count?** So that there are 30 to 300 colonies on a dish: enough for a small error, and few enough to tell them apart.

**What's a CFU?** A colony-forming unit: one cell or a small clump from which a visible colony grows.

**Why do the chamber and the dish give different numbers?** The chamber also counts dead cells, and some living ones don't grow on the jelly.

## What to take away

Count the doublings, not the cells. Dilute, count 30 to 300, and multiply back.
