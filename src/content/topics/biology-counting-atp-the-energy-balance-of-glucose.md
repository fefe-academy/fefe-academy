---
title: "Counting ATP: The Energy Balance of Glucose"
level: 5
subject: biology
unit: "G"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ask three biologists how much ATP comes from one sugar, and you'll get four answers: 38, 36, 32, 30. Do the books yourself, line by line, and find out who's right and where the rest went."
---
There's a number in biology that's been shrinking for fifty years. Your grandparents learned 38: one glucose gives 38 ATP. Then it was 36. Today, it's usually 30 or 32. Glucose hasn't changed. What's changed is the bookkeeping. People used to assume that each NADH gives exactly 3 ATP, because a whole number looks nicer. Then they measured how many protons flow, and nobody had told the protons that they had to come out even. So let's open the books. By the end, you'll be able to defend any of these numbers, and you'll know which one's the best.

## The four stations

![A flow chart of glucose through glycolysis, the link reaction, the Krebs cycle and the respiratory chain. Beside each station is a small receipt with its ATP, NADH and FADH2.](/figures/glucose-books.svg)

| Station | Where | ATP directly | NADH | FADH₂ | CO₂ |
| --- | --- | --- | --- | --- | --- |
| **glycolysis** | cytoplasm | 4 − 2 = **2** | 2 | – | – |
| **link reaction** (2 ×) | matrix | – | 2 | – | 2 |
| **Krebs cycle** (2 ×) | matrix | **2** (as GTP) | 6 | 2 | 4 |
| **in all** | | **4** | **10** | **2** | 6 |

Remember: one glucose makes *two* pyruvates. Everything after that counts twice. Forgetting this is the most common mistake.

**Example 1. The sum.** $4 + 2.5\cdot10 + 1.5\cdot2 = 32$.

**With the old numbers** (3 and 2): $4 + 30 + 4 = 38$.

## The toll at the border

There's a catch. The 2 NADH from glycolysis are in the cytoplasm, and the inner membrane doesn't let them in. Only their *electrons* can get across, with one of two ferries:

- **Malate shuttle** (liver, heart): hands them to NAD⁺ inside. Nothing's lost.
- **Glycerol phosphate shuttle** (brain, muscle): hands them to FAD. They get on one step lower: 1.5 instead of 2.5.

![The inner membrane with two ferries. One carries electrons from NADH outside to NAD+ inside, the other to FAD in the membrane.](/figures/two-shuttles.svg)

**Example 2. In a muscle.** $32 - 2\cdot(2.5-1.5) = 30$. With the old numbers: $38 - 2 = 36$. Now you've got all four.

## How good is that?

Burn glucose in a flame: $-2{,}870$ kJ/mol. An ATP in a cell is worth about 50.

**Example 3.** $32\cdot50/2{,}870 = 56\%$. With the standard value of 30.5, it's 34%. Either way, it's better than a gasoline engine (25 to 35%), and it runs at 37 °C. The rest becomes heat, and you need it, at least in January.

**And without oxygen?** Only glycolysis is left: 2 ATP. $2/32 = 6\%$. To keep up with the same effort, a yeast has to eat 16 times as much sugar. Louis Pasteur noticed that in 1861: as soon as air gets in, yeast uses much less sugar (**Pasteur effect**).

## In reality, it's less

- Protons leak through the membrane, even without DNP. At rest, this costs 20%.
- The gradient's also used to bring in pyruvate and phosphate.
- Some intermediates are taken out of the cycle to build things.

Measured in living cells, it's more like 25 to 28. So is 32 wrong? No, it's the *upper limit*, just as the mileage on the sticker is for a car.

## Looking at other fuels

You can do the same thing with anything that comes along, if you know where it gets on.

| Start | ATP directly | NADH | FADH₂ | ATP in all |
| --- | --- | --- | --- | --- |
| pyruvate | 1 | 4 | 1 | 12.5 |
| acetyl-CoA | 1 | 3 | 1 | **10** |
| lactate (liver) | 1 | 5 | 1 | 15 |
| glucose | 4 | 10 | 2 | 32 |

**Example 4. Checking.** Acetyl-CoA: $1 + 7.5 + 1.5 = 10$. Glucose: $2\cdot10$ + link $2\cdot2.5$ + glycolysis $2 + 5 = 32$. ✓

**Example 5. From glycogen.** A glucose from glycogen already comes with a phosphate, and it didn't cost any ATP. So glycolysis brings 3 instead of 2: 33 in all. For a sprinter without O₂, it's 3 instead of 2. That's half as much again.

**How much O₂?** 10 NADH and 2 FADH₂ hand over 24 electrons. Each O₂ takes 4: six O₂. And that's exactly what the equation says:

$$
\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}
$$

**How should you answer, then, if somebody asks you?** Say "about 30 to 32," and say why: 2.5 per NADH, 1.5 per FADH₂, and a toll of up to 2 for the electrons from the cytoplasm. Whoever can explain their number has understood respiration. Whoever only knows the number has to hope that the other person learned the same one.

## Your turn

**How many NADH and FADH₂ come from one glucose?** 10 NADH and 2 FADH₂.

**Why do some count 30 and others 32 ATP?** It depends on which shuttle brings the electrons of the two cytoplasmic NADH into the mitochondrion.

**Where did the old number 38 come from?** From the assumption of 3 ATP per NADH and 2 per FADH₂, instead of 2.5 and 1.5.

**How much ATP does a cell get without oxygen?** Only 2 per glucose, from glycolysis.

**What happens to the energy that doesn't end up in ATP?** It becomes heat and keeps the body warm.

## What to take away

Two from glycolysis, two from the Krebs cycle and the big rest from the respiratory chain: the books close at 32 at best, and real life takes its share.
