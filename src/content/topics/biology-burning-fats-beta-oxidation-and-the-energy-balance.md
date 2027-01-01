---
title: "Burning Fats: Beta-Oxidation and the Energy Balance"
level: 5
subject: biology
unit: "D"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How does the body take apart a fat of sixteen carbons? Two by two, like someone cutting slices of salami. Learn to do the accounts of any fatty acid, and of an amino acid too."
---
In winter an emperor penguin spends two months standing on the ice, at −40 °C, without eating anything, with an egg on its feet. It loses 14 kilos, nearly all of it fat. And you do something similar each night, on a smaller scale: a few hours after dinner, your muscles switch from sugar to fat. Almost everything that you spend while you sleep, you spend from there.

## Getting ready

A triglyceride is split by a **lipase**: **glycerol** + 3 **fatty acids**.

The **glycerol** becomes DHAP and joins glycolysis halfway.

The **fatty acid** is **activated** in the cytosol: it's stuck to coenzyme A. It costs **2 ATP** (one ATP goes to AMP, two bonds). Then a small boat, **carnitine**, takes it into the matrix.

## Slice by slice

Each turn of **β-oxidation** cuts off the last 2 carbons:

1. Oxidize: $\mathrm{FADH_2}$.
2. Add water.
3. Oxidize: **NADH**.
4. Cut: out comes an **acetyl-CoA**, and the rest goes around again.

It's called β because what's worked on is the second carbon from the acid.

![A chain of sixteen carbons that loses a pair at each turn, and gives FADH₂, NADH and acetyl-CoA, which goes to the Krebs cycle.](/figures/beta-oxidation.svg)

For a saturated fatty acid with $n$ carbons (even):

$$
\text{turns} = \frac{n}{2} - 1 \qquad \text{acetyl-CoA} = \frac{n}{2}
$$

There's one turn fewer than slices: to cut a loaf into 8 you need 7 cuts.

## The bill

$$
\text{ATP} = 4\left(\frac{n}{2} - 1\right) + 10 \cdot \frac{n}{2} - 2
$$

Each turn is worth $1.5 + 2.5 = 4$. Each acetyl-CoA, in Krebs, 10. And activation takes away 2.

**Problem 1. Palmitic**, 16: 7 turns and 8 acetyl-CoA. $28 + 80 - 2 = 106$. (With 3 and 2: $35 + 96 - 2 = 129$.)

**Problem 2. Tripalmitin**, whole. $3 \times 106 = 318$. The glycerol: −1 ATP to phosphorylate it, +1 NADH to reach DHAP, and then half of a glycolysis (+2 ATP, +1 NADH) and a pyruvate (12.5): $-1 + 2.5 + 2 + 2.5 + 12.5 = 18.5$. Total **336.5**.

## Fat against sugar

| | Glucose | Palmitic |
| --- | --- | --- |
| molar mass | 180 | 256 |
| ATP per molecule | 32 | 106 |
| ATP per gram (mol/g) | 0.18 | **0.41** |
| ATP per $\mathrm{O_2}$ | **5.3** | 4.6 |
| $\mathrm{CO_2}$ given off / $\mathrm{O_2}$ used | **1.0** | 0.70 |

Per gram, fat wins by more than two to one. It's a molecule that's hardly been oxidized: nearly all C–H. Sugar comes half burned. Per breath of oxygen, sugar wins, and that's why at top speed you burn sugar, and at a stroll fat.

**The respiratory quotient** gives you away:

$$
\text{RQ} = \frac{\text{CO}_2\text{ given off}}{\text{O}_2\text{ used}}
$$

$$
\mathrm{C_{16}H_{32}O_2 + 23\,O_2 \rightarrow 16\,CO_2 + 16\,H_2O}
$$

$\frac{16}{23} = 0.70$. With a mask, a doctor knows what you're burning.

**Problem 3.** RQ = 0.85. How much of the oxygen goes on fat? $1.0x + 0.70(1 - x) = 0.85$: half and half.

## If there's no sugar

To enter Krebs, acetyl-CoA needs oxaloacetate, which comes from sugar. "Fats burn in the flame of carbohydrates." If you fast, acetyl-CoA piles up in the liver, and is turned into **ketone bodies**. The brain, which can't use fatty acids, learns to live on them: up to 60%. In someone with diabetes without insulin, there are so many that the blood turns acid. Their breath smells of apples. It's an emergency.

**And no, fat can't be turned into sugar** in animals. The step from pyruvate to acetyl-CoA has no return. Seeds can do it, with the glyoxylate cycle.

## Proteins

They're the last thing to burn. First the amino group is removed: **transamination** (passed on to α-ketoglutarate) and **deamination** (let loose as $\mathrm{NH_4^{+}}$). The liver makes **urea** with it, and it costs 4 ATP. What's left enters by some door of the roundabout: alanine as pyruvate, aspartate as oxaloacetate, glutamate as α-ketoglutarate.

**Problem 4. Alanine.** → pyruvate, and its N goes out as ammonium, giving 1 NADH: $12.5 + 2.5 = 15$. Minus half a urea, 2: **13**.

## Your turn

**What does each turn of β-oxidation give?** One FADH₂, one NADH and one acetyl-CoA, and the fatty acid is two carbons shorter.

**How many turns and how many acetyl-CoA come from a fatty acid of 18 carbons?** Eight turns and nine acetyl-CoA, since the last cut gives two.

**Why does activating a fatty acid cost two ATP?** One ATP is broken down to AMP, which uses up two high-energy bonds.

**Why does fat give more energy per gram than glucose?** Its carbons are hardly oxidized, nearly all joined to hydrogen, so there are more electrons to hand over.

**What does a respiratory quotient close to 0.7 tell you?** That the person is burning mostly fats, as happens when fasting or in gentle exercise.

## What to take away

Fats are split into glycerol and fatty acids. These are activated with 2 ATP, enter the matrix with carnitine and lose two carbons per turn, with 1 $\mathrm{FADH_2}$, 1 NADH and 1 acetyl-CoA. For $n$ carbons there are $\frac{n}{2} - 1$ turns and $\frac{n}{2}$ acetyl-CoA, and in all $7n - 6$ ATP. Per gram, more than double sugar. The respiratory quotient says what's being burned. Without sugar, ketone bodies form. Amino acids lose their nitrogen as urea and join the same roundabout.
