---
title: "Melting and Boiling with Numbers: Latent Heat"
level: 3
subject: physics
unit: "F"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ice at zero degrees and water at zero degrees are equally cold, and yet one of them cools your drink far better. Learn to calculate the heat hidden in a change of state."
---
Put a bottle of water at 0 °C in one picnic cooler and a bag of ice at 0 °C, with the same mass, in another. Both are at the same temperature. Two hours later the drinks beside the water are warm, and the drinks beside the ice are still cold. What did the ice have that the water didn't?

## What is latent heat?

To melt a solid you have to loosen the bonds between its particles, and that takes energy. While it melts, all the heat goes into that job. None is left over to raise the temperature, so the thermometer stands still. The heat seems to hide, and that's what **latent** means: hidden.

The amount you need is proportional to the mass:

$$
Q = m\,L
$$

$L$ is the **specific latent heat**. There are two for each substance: $L_f$ for melting (fusion) and $L_v$ for boiling (vaporization).

| Substance | melts at (°C) | $L_f$ (J/kg) | boils at (°C) | $L_v$ (J/kg) |
| --- | --- | --- | --- | --- |
| water | 0 | 334,000 | 100 | 2,260,000 |
| alcohol | −114 | 105,000 | 78 | 846,000 |
| iron | 1,538 | 247,000 | 2,862 | 6,090,000 |
| lead | 327 | 23,000 | 1,749 | 871,000 |

Boiling takes much more than melting, because the particles have to separate completely.

Going the other way, exactly the same heat comes **out**. When steam condenses on your hand, each gram gives you 2,260 J before it even begins to cool. Orange growers use it too. On a frosty night they spray the trees with water. As it freezes, it gives off heat and keeps the fruit at 0 °C and no lower.

## How do you combine it with warming up?

Use $Q = m\,c\,\Delta T$ while the temperature changes and $Q = m\,L$ while the state changes. Never both at once. Go step by step, as if you were climbing a staircase.

For water: $c_{ice} = 2{,}100$, $c_{water} = 4{,}180$ and $c_{steam} = 2{,}000$ J/(kg·K).

**Example 1.** How much heat turns 0.50 kg of ice at −10 °C into steam at 100 °C?

1. Warm the ice: $0.50 \times 2{,}100 \times 10 = 10{,}500$ J.
2. Melt it: $0.50 \times 334{,}000 = 167{,}000$ J.
3. Warm the water to 100 °C: $0.50 \times 4{,}180 \times 100 = 209{,}000$ J.
4. Boil it all away: $0.50 \times 2{,}260{,}000 = 1{,}130{,}000$ J.

Total: $1.52 \times 10^6$ J. Three quarters of it goes into the last step alone.

![The heat needed for each step from ice at minus ten degrees to steam, drawn as bars: a tiny one to warm the ice, a small one to melt it, a slightly larger one to warm the water and a huge one to boil it.](/figures/latentbars.svg)

Now you know why the ice wins at the picnic. To get a kilogram of ice from 0 °C to 10 °C you need $334{,}000 + 41{,}800 = 375{,}800$ J. A kilogram of cold water only takes 41,800 J, nine times less.

## What happens when you mix ice and water?

What the warm body gives up, the cold one takes:

$$
Q_{given} = Q_{taken}
$$

**Example 2.** You put 0.100 kg of ice at 0 °C into 0.500 kg of lemonade at 25 °C. What is the final temperature?

First ask: **does all the ice melt?**

1. To melt it all: $0.100 \times 334{,}000 = 33{,}400$ J.
2. Cooling to 0 °C, the lemonade could give: $0.500 \times 4{,}180 \times 25 = 52{,}250$ J. It's enough, so all of it melts.
3. Call the final temperature $T$. The ice melts and its water warms up. The lemonade cools down:

$$
33{,}400 + 0.100 \times 4{,}180 \times T = 0.500 \times 4{,}180 \times (25 - T)
$$

4. $33{,}400 + 418\,T = 52{,}250 - 2{,}090\,T$, so $2{,}508\,T = 18{,}850$ and $T = 7.5$ °C.

**Example 3.** And with 0.200 kg of ice? Melting it all would take 66,800 J, and the lemonade can only give 52,250. So **not all** of it melts. You end up with ice and lemonade together at **0 °C**, and $\frac{52{,}250}{334{,}000} = 0.156$ kg has melted.

If you skip step 1 and go straight to the equation, you get a temperature below zero for a glass full of liquid. That's the sign that you forgot to ask.

## How long does it take?

With the power of the heater, $t = \frac{Q}{P}$.

**Example 4.** A kettle of 2,000 W holds 1.0 kg of water at 20 °C. It boils after $\frac{1.0 \times 4{,}180 \times 80}{2{,}000} = 167$ s. If nobody switches it off, it takes another $\frac{2{,}260{,}000}{2{,}000} = 1{,}130$ s, almost 19 minutes, until it's dry. Boiling dry takes nearly seven times as long as coming to a boil.

## Your turn

**Why doesn't the temperature rise while ice melts?** All the heat goes into loosening the bonds between the particles.

**Which formula do you use on the flat part of a heating curve?** $Q = m\,L$. Where the temperature changes, $Q = m\,c\,\Delta T$.

**Why does steam at 100 °C burn worse than water at 100 °C?** It gives off its latent heat when it condenses on the skin, 2,260 J for every gram.

**What should you check first when you put ice in a drink?** Whether the drink can give enough heat to melt all of the ice.

**You find ice and water together in a glass, and nothing changes. What is the temperature?** 0 °C, at normal pressure.

## What to take away

A change of state takes heat at constant temperature: $Q = m\,L$. Add one term for each step, $m\,c\,\Delta T$ when the temperature changes and $m\,L$ when the state does. With ice in a drink, first find out whether all of it melts. If not, the mixture stays at 0 °C.
