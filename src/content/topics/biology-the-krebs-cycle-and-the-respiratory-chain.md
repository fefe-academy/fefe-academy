---
title: "The Krebs Cycle and the Respiratory Chain"
level: 5
subject: biology
unit: "G"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The wheel that breaks up your lunch into carbon dioxide, and the tiny turbine that turns 100 times a second in each of your mitochondria. Where nearly all your energy comes from."
---
Each day you make your own weight in ATP. You only have some 50 grams, so each molecule is recharged about a thousand times. It's done by a turbine of ten nanometers, with a rotor and a shaft, which spins with a stream of protons. When Peter Mitchell proposed it in 1961, almost nobody believed him. He set up his own lab in a country house and went on by himself. In 1978 he was given the Nobel. In 1997 someone stuck a glowing rod to the shaft, and it could be seen turning.

## The way in

Pyruvate enters the **mitochondrial matrix** and loses a carbon.

$$
\mathrm{CH_3COCOOH + NAD^{+} + CoA \rightarrow CH_3CO{-}CoA + CO_2 + NADH + H^{+}}
$$

Per glucose, twice: 2 **acetyl-CoA**, 2 $\mathrm{CO_2}$, 2 NADH. There's no way back. That's why you can't make sugar from fat.

## The wheel

Acetyl (2 C) + **oxaloacetate** (4 C) → **citrate** (6 C) → … → oxaloacetate again.

| Step | Gives |
| --- | --- |
| citrate (6) → isocitrate (6) | — |
| → α-ketoglutarate (5) | **NADH**, $\mathrm{CO_2}$ |
| → succinyl-CoA (4) | **NADH**, $\mathrm{CO_2}$ |
| → succinate (4) | **GTP** (= 1 ATP) |
| → fumarate (4) | $\mathrm{FADH_2}$ |
| → malate (4) | — (takes water) |
| → oxaloacetate (4) | **NADH** |

**Per turn:** 3 NADH, 1 $\mathrm{FADH_2}$, 1 GTP, 2 $\mathrm{CO_2}$. **Per glucose, two turns.**

![The Krebs cycle as a wheel with the number of carbons of each molecule, and arrows that leave with CO₂, NADH, FADH₂ and GTP.](/figures/krebs.svg)

It's a **roundabout**: fats and amino acids come in, and the pieces for making amino acids, heme and glucose go out. It's **amphibolic**.

## The chain

All the energy is in the electrons of NADH and $\mathrm{FADH_2}$. If they jumped straight to oxygen, it would be an explosion. They go down a **staircase** of proteins in the **inner membrane**.

- **I**: takes electrons from NADH, pumps 4 $\mathrm{H^{+}}$.
- **II**: from $\mathrm{FADH_2}$, pumps none.
- **Ubiquinone**, carries them.
- **III**: pumps 4.
- **Cytochrome c**, carries them.
- **IV**: pumps 2, and gives the electrons to **oxygen**: $\mathrm{O_2 + 4\,H^{+} + 4\,e^{-} \rightarrow 2\,H_2O}$.

**That's what you breathe for.** Oxygen is at the end of the stairs, with its arms open. Without it, everything backs up, right to the start.

**Chemiosmosis.** The $\mathrm{H^{+}}$ are left on the outside, like water behind a dam. They want to come back, and the only door is **ATP synthase**. As they pass through they turn it, and it joins ADP and phosphate: **oxidative phosphorylation**.

![The inner membrane with complexes I to IV pumping protons into the space between membranes, and ATP synthase letting them back into the matrix and making ATP.](/figures/respiratory-chain.svg)

$$
\Delta p = \Delta\psi + 0.061\,\Delta\text{pH}
$$

**Problem 1.** $\Delta\psi = 0.150$ V and $\Delta$pH = 0.80: 0.199 V. Per mole of $\mathrm{H^{+}}$, $96{,}500 \times 0.199 = 19.2$ kJ. In the cell an ATP costs about 50 kJ: at least 3 $\mathrm{H^{+}}$. With the one it takes to bring in the phosphate, 4.

NADH pumps 10: $\frac{10}{4} = 2.5$ ATP. $\mathrm{FADH_2}$ 6: **1.5**.

## The full bill for one glucose

| | NADH | $\mathrm{FADH_2}$ | ATP |
| --- | --- | --- | --- |
| glycolysis | 2 | — | 2 |
| pyruvate → acetyl-CoA | 2 | — | — |
| Krebs | 6 | 2 | 2 |
| **total** | **10** | **2** | **4** |

$10 \times 2.5 + 2 \times 1.5 + 4 = 32$. If the 2 NADH of the cytosol come in by a cheaper route, **30**. With the old values, 3 and 2: **38**, or 36. Say which ones you use.

**Problem 2.** Yield: $\frac{32 \times 30.5}{2{,}870} = 34\%$. A car, 25. The rest is heat, and keeps you at 37 °C.

**Fermenting: 2. Respiring: 32.** Sixteen times more from the same sugar.

## Breaking it helps to understand it

- **Cyanide** blocks IV. Oxygen in the blood that nobody uses, and death in minutes.
- **DNP** makes holes in the membrane: the $\mathrm{H^{+}}$ come back without passing by the turbine. All heat, no ATP. In the 1930s it was sold for losing weight. Some people cooked from the inside.
- **Brown fat** does it on purpose, with a protein, thermogenin. That's how babies and hibernating bears keep warm.

## Your turn

**Where do the Krebs cycle and the respiratory chain take place?** The cycle in the matrix of the mitochondrion, and the chain in its inner membrane.

**What does each turn of the Krebs cycle give?** Three NADH, one FADH₂, one GTP and two molecules of carbon dioxide.

**What is oxygen for in respiration?** It's the final acceptor of the electrons, and forms water. Without it the whole chain stops.

**How does ATP synthase make ATP?** Protons that were pumped out go back through it down their gradient, turn it, and that joins ADP and phosphate.

**Why does NADH give more ATP than FADH₂?** Its electrons enter at complex I, higher up the chain, so more protons are pumped.

## What to take away

Pyruvate enters the mitochondrion and gives acetyl-CoA. In each turn of the Krebs cycle come out 2 $\mathrm{CO_2}$, 3 NADH, 1 $\mathrm{FADH_2}$ and 1 GTP. The electrons go down the chain to oxygen, and form water. With their energy $\mathrm{H^{+}}$ are pumped out, and on their way back they turn ATP synthase. Each NADH is worth 2.5 ATP and each $\mathrm{FADH_2}$ 1.5. In all, 30 to 32 per glucose (36 to 38 with the old count), against 2 in fermentation.
