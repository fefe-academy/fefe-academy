---
title: "Replication Problems: Meselson and Stahl"
level: 5
subject: biology
unit: "J"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "To copy its DNA, a bacterium has to unwind it at the speed of a jet engine. Solve problems with heavy nitrogen, replication forks, Okazaki fragments and shrinking chromosome ends."
---
When Watson and Crick presented their double helix, the physicist Max Delbrück was delighted, and then he sat down and did the math. Two strands wound around each other, four and a half million letters long in a bacterium. That makes 440,000 turns. To copy it, you have to separate the strands, and it's done in 40 minutes. So the whole thing would have to spin at 11,000 turns a minute, like a jet engine, in a bag a thousandth of a millimeter wide, without a single knot. He wrote that it couldn't work that way. He suggested that the strands are cut every half-turn and glued back together. He was wrong about the result, but right about the problem. The cell really has an enzyme that cuts, lets it turn, and glues. And without it, no cell can divide.

## Toolbox 1: generations in heavy nitrogen

In the famous experiment of 1958, bacteria with heavy DNA ($^{15}$N) grow on in light nitrogen ($^{14}$N). After $n$ rounds, one molecule has become $2^n$. The two old strands are still there, in two different molecules.

![Five centrifuge tubes for generations 0 to 4. The heavy band disappears after the first generation, the hybrid band gets thinner, and the light band gets thicker.](/figures/density-bands.svg)

**Example 1. After 4 generations.** $2/16 = 12.5\%$ hybrid and 87.5% light. Heavy: none.

**Example 2. What would the others have predicted?**

| Model | After 1 | After 2 |
| --- | --- | --- |
| conservative | ½ heavy, ½ light | ¼ heavy, ¾ light |
| **semiconservative** | **all hybrid** | **½ hybrid, ½ light** |
| dispersive | all hybrid | all one band, between hybrid and light |

After the first round, only the conservative model is out. You need the second to rule out the third. Or you heat the hybrid DNA so that the strands come apart: you'll find one heavy and one light strand, and nothing in between.

**How to work on any problem like this.** Don't think about double strands but about *single* ones. An old strand stays old forever. Each copy adds new strands made of whatever's in the medium at that moment. Draw the strands as colored lines, pair them up, and count. If the medium changes twice, just use a third color.

## Toolbox 2: speed and origins

**Example 3. A bacterium.** $L = 4.6\cdot10^6$, $v = 1{,}000$ letters a second, one origin: 2,300 s, so 38 minutes.

**Wait, though:** some bacteria divide every 20 minutes. How? They begin the next round before the last one is finished. Each newborn cell already has its grandchildren's copies half done.

**Example 4. A human cell.** $6.4\cdot10^9$ pairs, 50 letters a second. With *one* origin per chromosome, the largest one ($2.5\cdot10^8$) would take 29 days. It's all done in 8 hours, since there are tens of thousands of origins.

**How many at least?** $n = \frac{6.4\cdot10^9}{2\cdot50\cdot28{,}800} = 2{,}200$. In fact there are more than ten times as many, because they don't all start at once.

## Toolbox 3: direction

The polymerase only adds to a **3′ end**, and it can't begin on its own: it needs a primer of RNA.

![A replication fork with the leading strand copied in one piece toward the fork and the lagging strand in Okazaki fragments away from it, with helicase, primers, polymerase and ligase labeled.](/figures/fork-lanes.svg)

| | Leading | Lagging |
| --- | --- | --- |
| direction | toward the fork | away from it |
| how | in one piece | in fragments |
| primers | 1 | one for each fragment |
| fragments | — | bacteria 1,000 to 2,000 letters, us 100 to 200 |

**Example 5.** How many fragments does a bacterium make? Half of all the new DNA is lagging: $4.6\cdot10^6/1{,}500 = 3{,}070$.

## Toolbox 4: who does what

| Missing | What happens |
| --- | --- |
| helicase | the strands don't open, nothing starts |
| topoisomerase | it gets wound up too tightly ahead of the fork and stops (Delbrück's problem) |
| primase | no primers, no start |
| ligase | lots of short pieces that aren't joined |
| telomerase | the ends get shorter each time |

**The ends.** On the lagging strand, the last primer can't be replaced with DNA, as there's nothing in front of it. So each round costs 50 to 100 letters. The ends are made of a repeated filler, TTAGGG, and there's only so much of it.

**Example 6. How many divisions?** 10,000 letters at birth, and at 4,000 the cell stops dividing. At 100 per round: 60.

**And bacteria?** Their DNA is a ring. It has no ends, so there's no problem.

## Your turn

**What fraction of the DNA is hybrid after n generations in light nitrogen?** 2 divided by 2 to the n. The two original strands never disappear.

**Which model does the first generation rule out, and which one the second?** The first rules out the conservative model, and the second the dispersive one.

**Why do our chromosomes need many origins?** With only one, copying the largest would take about a month.

**Why is one strand copied in fragments?** The polymerase only works from 5′ to 3′, so on one strand it has to move away from the fork.

**What does topoisomerase do?** It cuts the DNA ahead of the fork, lets it turn and joins it again, so it doesn't get wound up.

## What to take away

Count single strands, not double ones. Time is length divided by speed, forks and origins. And nothing grows except at a 3′ end.
