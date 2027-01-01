---
title: "Heat, Specific Heat and Thermal Equilibrium"
level: 3
subject: physics
unit: "F"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Mix hot and cold water, drop a hot nail into a glass. Learn to predict the final temperature with one idea: what one body loses, the other gains."
---
On a beach at noon the sand burns your feet and the sea is cool. The same sun has warmed both for the same hours. At night it is the other way around: the sand is cold and the water still warm. Materials don't respond equally to heat. Water needs a lot to change its temperature, and that simple fact gives the coasts mild winters.

## What is the difference between heat and temperature?

**Temperature** measures how fast the particles of a body move on average. **Heat** is energy that passes from a hot body to a cold one. A body doesn't "have" heat, it has internal energy. A spark at 1,000 °C falls on your hand and does nothing, while a pot of water at 90 °C is a disaster. The spark is hotter, but it has very little energy to give.

Heat is measured in joules. An older unit is the calorie: 1 cal = 4.18 J. The "calories" of food labels are kilocalories.

## How much heat do you need?

$$
Q = m \cdot c \cdot \Delta T
$$

The letter $c$ is the **specific heat**, the energy that raises 1 kg of the substance by 1 degree.

| Substance | $c$ (J/(kg·K)) |
| --- | --- |
| water | 4,180 |
| oil | about 1,900 |
| ice | 2,100 |
| aluminum | 900 |
| sand, glass | about 840 |
| iron | 450 |
| copper | 385 |
| gold, lead | about 130 |

A difference of temperature is the same in kelvins as in degrees Celsius, so you don't have to convert in this formula.

**Example 1.** How long does a kettle of 2,000 W take to heat 1.5 L of water from 18 °C to 100 °C?

$Q = 1.5 \times 4{,}180 \times 82 = 514{,}000$ J. $t = \frac{514{,}000}{2{,}000} = 257$ s, a little over 4 minutes, if no heat is lost.

## What happens when you mix two bodies?

They exchange heat until both have the **same temperature**. That is **thermal equilibrium**. If the system is isolated, the energy that one gives is the energy that the other receives:

$$
Q_{\text{gained}} + Q_{\text{lost}} = 0
$$

$$
m_1 c_1 (T_f - T_1) + m_2 c_2 (T_f - T_2) = 0
$$

Always write final minus initial. One of the terms comes out negative by itself, and you don't have to think about signs.

**Example 2. The bath.** You mix 40 L of water at 60 °C with 70 L at 15 °C. The specific heat is the same, so it cancels:

$$
40(T_f - 60) + 70(T_f - 15) = 0 \quad \Rightarrow \quad T_f = \frac{2{,}400 + 1{,}050}{110} = 31.4 \text{ °C}
$$

It is a weighted average. The result must lie between the two temperatures. If it doesn't, there is a mistake.

**Example 3. The hot nail.** You put 200 g of iron at 500 °C into 800 g of water at 20 °C.

$$
0.2 \times 450(T_f - 500) + 0.8 \times 4{,}180(T_f - 20) = 0
$$

$90T_f - 45{,}000 + 3{,}344T_f - 66{,}880 = 0$, so $T_f = \frac{111{,}880}{3{,}434} = 32.6$ °C. The iron loses 467 degrees and the water gains only 12.6. Water hardly notices.

![Two temperature curves against time. One falls from hot and the other rises from cold until both meet at the final temperature.](/figures/mixing.svg)

## How do you measure a specific heat?

With a **calorimeter**, a container that is well insulated. You put in a hot piece of the unknown material with water, measure the final temperature and isolate $c$.

**Example 4.** A piece of 150 g of metal at 100 °C goes into 250 g of water at 18.0 °C. The final temperature is 22.4 °C. Which metal is it?

$$
0.150 \times c \times (22.4 - 100) + 0.250 \times 4{,}180 \times (22.4 - 18.0) = 0
$$

$11.64c = 4{,}598$, so $c = 395$ J/(kg·K). It is probably copper.

A real calorimeter also warms up. If its walls absorb 80 J for each degree, add another term, $80(T_f - T_1)$.

## What if it melts or boils?

During a **change of state**, the temperature doesn't change, although you keep supplying heat. The energy goes into separating the particles:

$$
Q = m \cdot L
$$

To melt 1 kg of ice takes 334,000 J, and to boil 1 kg of water 2,260,000 J. That last number is enormous. With the energy that turns one liter of boiling water into steam, you could heat more than five liters from 0 °C to 100 °C. That is why sweat cools you so well, and why a burn from steam is worse than one from boiling water.

**Example 5.** How much energy takes 200 g of ice from −10 °C to water at 20 °C? By stages: heating the ice, $0.2 \times 2{,}100 \times 10 = 4{,}200$ J. Melting it: $66{,}800$ J. Heating the water: $0.2 \times 4{,}180 \times 20 = 16{,}720$ J. The total is 87,720 J, and three-quarters of it go into the melting.

## Your turn

**What is the difference between heat and temperature?** Temperature describes how fast the particles move. Heat is energy in transit from a hot body to a cold one.

**Why does the sea warm up more slowly than the sand?** Water has a much higher specific heat, so it needs about five times as much energy for the same rise of temperature.

**Do you have to convert degrees Celsius to kelvins in $Q = mc\Delta T$?** There is no need. A difference between two temperatures has the same value on both scales.

**You mix equal masses of water at 10 °C and at 50 °C. What temperature do you get?** 30 °C, the average, because the masses and the specific heats are equal.

**What happens to the temperature of a pot of boiling water if you turn up the heat?** It stays at 100 °C. The extra energy only makes the water turn into steam faster.

## What to take away

Heat is energy in transit, and $Q = mc\Delta T$ tells you how much is needed to change a temperature. Water has a high specific heat, so it warms and cools slowly. In an isolated mixture the sum of all the heats is zero, and the final temperature lies between the initial ones. During a change of state the temperature doesn't change and the energy is $mL$. If there are several stages, add them.
