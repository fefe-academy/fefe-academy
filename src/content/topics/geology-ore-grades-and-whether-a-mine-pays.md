---
title: "Ore Grades and Whether a Mine Pays"
level: 5
subject: geology
unit: "I"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Everyone laughed at Daniel Jackling when he wanted to mine a mountain that was 98% worthless. It became one of the richest holes on Earth. How to work out whether a rock is an ore."
---
Around 1900, copper came from veins that you could see with the naked eye. Then a young engineer named Daniel Jackling wanted to dig up an entire mountain in Bingham Canyon, Utah, with just 2% copper in it. The experts wrote that it was impossible to make money that way. Jackling did the math differently. He didn't want to follow the veins with pickaxes. He wanted to load the whole mountain onto trains with steam shovels, a little money from every tonne, but thousands of tonnes a day. In 1906, he started. Today the hole is 1.2 km deep and 4 km wide. About 20 million tonnes of copper have come out of it, and the rock that pays there now holds only about half a percent.

## When's a rock an ore?

Every rock contains copper. An **ore** is rock from which you can make a profit. So it's a word from business, and it changes with the price.

| Metal | In the crust | Needed for an ore, about | Factor |
| --- | --- | --- | --- |
| Iron | 5% | 30–60% | 10 |
| Aluminum | 8% | 25–30% | 4 |
| Copper | 0.0060% | 0.4% | 70 |
| Lithium (rock) | 0.0020% | 0.5% | 250 |
| Gold | 0.0000004% (4 mg/t) | 1 g/t | 250 |

**Example 1.** Gold: $\frac{1\text{ g/t}}{0.004\text{ g/t}} = 250$. Nature has to have concentrated it by a factor of 250 before anyone starts digging.

How does nature do that? Hot water in cracks, crystals that sink in magma, rivers that sort heavy grains (gold), rain that washes everything else away (bauxite).

## What's a tonne worth?

**Example 2.** Ore with 0.6% copper, 88% recovered, \$9,000 per tonne: $0.006\cdot 0.88\cdot 9000 = \text{\textdollar}47.5$. With \$18 for mining and processing, \$29.5 are left. Looks great. But we've forgotten something.

## The rock on top

You have to take away the **waste** before you get to the ore.

**Example 3.** $SR = 3$: for each tonne of ore, there are 3 tonnes of waste, at \$3 each. Costs: $4\cdot 3+15 = \text{\textdollar}27$. Profit: \$20.5 per tonne of ore. At what ratio does it break even? $47.5-15-3-3\,SR = 0$, so $SR = 9.8$. Beyond that, people go underground or stop.

![An open pit in steps. The ore body slopes downward, and the deeper the pit gets, the more waste has to be removed on both sides.](/figures/pit-section.svg)

Why does the waste increase with depth? The walls have to be sloped at about 45°, or they'll slide. Twice as deep means four times as much rock.

## Where do you stop?

The **cut-off grade** is the lowest grade that still covers what it costs to process:

**Example 4.** $\frac{15}{0.88\cdot 9000} = 0.19\%$. What's below that goes on the heap. If the price falls to \$6,000, it becomes 0.28%. Suddenly, a part of the mountain is no longer ore, although not one atom has changed.

As you lower the cut-off, the amount increases, but the average grade falls. That's called the **grade–tonnage curve**:

| Cut-off | Ore (Mt) | Mean grade | Copper (Mt) |
| --- | --- | --- | --- |
| 1.0% | 40 | 1.4% | 0.56 |
| 0.6% | 150 | 0.9% | 1.35 |
| 0.2% | 600 | 0.45% | 2.70 |

![Tonnes of ore and mean grade against the cut-off grade. As the cut-off rises, the tonnes fall steeply and the mean grade rises.](/figures/grade-tonnage.svg)

## Money later is worth less

A mine costs billions before the first tonne comes out. \$100 in ten years aren't worth \$100 today:

If the yearly profit is always the same: $NPV = -I+C\,\frac{1-(1+i)^{-n}}{i}$.

**Example 5.** Investment: \$900 million. 8 million tonnes of ore a year at \$20.5: 164 million. Over 15 years at 8%: $164\cdot 8.56-900 = \text{\textdollar}504$ million. It pays. If the copper price falls to \$7,000: 47.5 becomes 37.0, the profit \$10 per tonne, 80 million a year, and $NPV = -\text{\textdollar}215$ million. Same mountain.

## What isn't in the bill

- **Tailings**: the rock flour that's left, 99.4% of the ore, wet, often with pyrite. It's stored behind dams that have to hold forever. In 2019, one broke near Brumadinho in Brazil, and 270 people died.
- **Water**: a large mine uses as much as a city.
- **Energy**: half of it goes into grinding. If the grade falls by half, you need twice as much per tonne of metal.
- **Afterward**: cleaning up can cost more than building it. Good laws ask for the money up front.

**Example 6. A cell phone as an ore.** One tonne of old phones contains about 300 g of gold and 130 kg of copper. At \$60 per gram, that's \$18,000 of gold. A tonne of gold ore holds 1 to 5 g. The richest mine of all is in our drawers. So why isn't everything recycled? Because nobody's collecting it.

## Your turn

**What's the difference between a rock with copper and a copper ore?** You can make a profit from an ore.

**What does the stripping ratio tell you?** How many tonnes of waste you have to move for each tonne of ore.

**What happens to the cut-off grade if the price rises?** It falls, and more rock counts as ore.

**Why do you discount profits from the future?** Money later is worth less than money today, and it's uncertain.

**What are tailings?** The ground-up rock that's left over after the metal has been taken out.

## What to take away

An ore is rock that pays. Its value is grade × recovery × price. From that, you subtract mining (waste included), processing, and the investment, with later profits discounted. The cut-off grade decides what's ore and what's waste, and it moves with the price. Tailings, water, energy and cleaning up belong on the bill as well.
