---
title: "Mixing, Melting and Boiling: Heat Problems"
level: 4
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Ice in warm water, steam in cold water, metals in calorimeters. Calculate the final state when there is a change of state in the middle, and decide first which state it is."
---
You put ice into a glass of water. At the end you may have only water, a mixture of ice and water at 0 °C, or even only ice if you started with very little water and very cold ice. The equations don't tell you which. If you choose the wrong one, they give you an absurd temperature without complaining. So in these problems you do some bookkeeping of energy before you write any equation.

## Which formulas do you need?

$$
Q = mc\,\Delta T \text{ (temperature changes)} \qquad Q = mL \text{ (state changes)}
$$

For water: $c_{\text{water}} = 4{,}180$, $c_{\text{ice}} = 2{,}100$, $c_{\text{steam}} = 2{,}010$ J/(kg·K), $L_f = 3.34 \times 10^5$ and $L_v = 2.26 \times 10^6$ J/kg.

And for an isolated system, $\sum Q = 0$.

![The heating curve of water: temperature against heat supplied. It rises for ice, stays flat at 0 degrees while the ice melts, rises for water, and has a much longer flat part at 100 degrees while it boils.](/figures/heating-curve.svg)

## How do you find the final state?

1. Calculate how much heat the hot body can **give** down to the temperature of the change, 0 °C or 100 °C.
2. Calculate how much the cold one **needs** to reach that temperature.
3. Calculate how much it needs to **change completely**.
4. Compare. You have three possible cases: everything changes, only a part, or nothing.

**Problem 1. Everything melts.** 50 g of ice at −10 °C in 300 g of water at 40 °C.

- The water can give $0.3 \times 4{,}180 \times 40 = 50{,}160$ J down to 0 °C.
- The ice needs $0.05 \times 2{,}100 \times 10 = 1{,}050$ J to reach 0 °C, and $0.05 \times 334{,}000 = 16{,}700$ J to melt. In total 17,750 J.

There is more than enough. All melts, and the final temperature is above zero:

$$
17{,}750 + 0.05 \times 4{,}180\,T_f + 0.3 \times 4{,}180(T_f - 40) = 0
$$

$1{,}463T_f = 32{,}410$, so $T_f = 22.2$ °C. The melted ice is now **water**, with the specific heat of water. Forgetting that is the usual mistake.

**Problem 2. Only a part.** 200 g of ice at −20 °C in 250 g of water at 25 °C.

The water gives 26,125 J down to 0 °C. The ice needs 8,400 J to reach 0 °C and 66,800 J to melt. It can reach 0 °C but not melt completely. What is left, 17,725 J, melts $\frac{17{,}725}{334{,}000} = 0.053$ kg. The end: 0 °C, 147 g of ice and 303 g of water.

**Problem 3. The water freezes.** 400 g of ice at −40 °C and 50 g of water at 5 °C.

The ice needs 33,600 J to reach 0 °C. The water gives 1,045 J down to 0 °C and 16,700 J more if it freezes: 17,745 J. It isn't enough to bring the ice to 0 °C, so all the water freezes, and the end is below zero:

$$
0.4 \times 2{,}100(T_f + 40) - 17{,}745 + 0.05 \times 2{,}100(T_f - 0) = 0 \quad \Rightarrow \quad T_f = \frac{-15{,}855}{945} = -16.8 \text{ °C}
$$

## What about steam?

**Problem 4.** How much steam at 100 °C must you pass into 2 kg of water at 15 °C to bring it to 60 °C?

The steam gives heat when it **condenses** and also when the water it forms cools down: $m(2.26 \times 10^6 + 4{,}180 \times 40) = 2.427 \times 10^6 m$. The water needs $2 \times 4{,}180 \times 45 = 376{,}200$ J. $m = 0.155$ kg.

With hot **water** at 100 °C instead of steam, you would need $\frac{376{,}200}{167{,}200} = 2.25$ kg, over fourteen times as much. Steam is a very compact way to carry heat.

## What if there is a source of heat?

With a heater of power $P$ and efficiency $\eta$, $\eta Pt = \sum Q$.

**Problem 5.** A pan on a stove of 1,800 W, with 60% of use, holds 500 g of ice at −18 °C. How long until all of it has boiled away?

| Stage | Heat (J) |
| --- | --- |
| ice from −18 to 0 °C | 18,900 |
| melting | 167,000 |
| water from 0 to 100 °C | 209,000 |
| boiling | 1,130,000 |
| **total** | 1,524,900 |

$t = \frac{1{,}524{,}900}{1{,}080} = 1{,}412$ s, 23.5 min. Of these, 17.4 are spent on boiling. Once the water boils, turn down the heat. The food won't cook any faster, because the temperature stays at 100 °C.

**Problem 6. A falling hailstone.** From what height would a piece of ice at 0 °C have to fall to melt completely in the impact, if all its energy went to it? $mgh = mL_f$: $h = \frac{334{,}000}{9.8} = 34$ km. Nothing melts by falling from a cloud. Changes of state cost far more than everyday mechanical energies.

## Your turn

**What should you compare before you write the equation of a mixture with ice?** The heat that the water can give down to 0 °C with the heat that the ice needs to reach 0 °C and to melt.

**What is the final temperature if some ice and some water remain?** Exactly 0 °C, because at normal pressure both can only coexist in equilibrium at that temperature.

**Which specific heat do you use for the ice after it has melted?** That of liquid water, 4,180 J/(kg·K), since it isn't ice anymore.

**Why does steam at 100 °C burn more than water at 100 °C?** When it condenses on the skin, it also gives up its heat of vaporization, which is very large.

**Why does food not cook faster if you turn up the heat under boiling water?** The temperature stays at 100 °C. The additional energy only evaporates more water.

## What to take away

Before you calculate a final temperature, do the energy accounts at 0 °C or 100 °C. If the hot body can change all of the cold one, the end lies beyond the change of state. If it can't, both states coexist at that temperature and you calculate how much has changed. Then add all the heats, with each stage separate, and set the sum equal to zero. The change of state is almost always the largest term.
