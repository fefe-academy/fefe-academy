---
title: "Floods and Return Periods"
level: 5
subject: geology
unit: "G"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Houston had a 500-year flood in 2015. And in 2016. And in 2017. What does that number mean, and how do you calculate how likely it is that your basement gets wet?"
---
On Memorial Day 2015, parts of Houston were under water. It was called a 500-year flood. On Tax Day 2016, there was another one. In August 2017, Hurricane Harvey dropped more than a meter of rain on the region, and that was the third. Three 500-year floods in three years. People got angry, understandably, and asked who'd done the math. The number doesn't mean that you get 499 quiet years afterward. It means a chance of 1 in 500 **every** year. And there's one more thing: whoever calculated it assumed that the climate and the city would stay as they were.

## What's a return period?

**Example 1.** A house in the zone of the 100-year flood. Over a mortgage of 30 years: $P = 1-0.99^{30} = 26\%$. That's one in four. Would you get on a plane like that? Over 100 years, by the way, it isn't 100% but 63%.

**Example 2.** A bridge should have a chance of at most 10% of being flooded in 75 years. $\left(1-\frac{1}{T}\right)^{75} = 0.9$, so $T = \frac{1}{1-0.9^{1/75}} = 712$ years.

## Where does the number come from?

Take the **highest** discharge of each year. Sort them from large to small and number them with a rank $m$:

**Example 3.** From 9 years: 620, 480, 410, 350, 310, 280, 250, 210 and 160 m³/s. The largest: $T = \frac{10}{1} = 10$ years. The third: 3.3 years.

Draw the discharge against the logarithm of T, and you get nearly a straight line. Then you can extend it.

![Discharge against the return period on a logarithmic axis. The measured points lie near a line, which is drawn on, dashed, to 100 years with a widening band of uncertainty.](/figures/flood-curve.svg)

**With a formula.** For the largest value of each year, Gumbel's distribution fits well:

**Example 4.** With $\bar Q = 341$ and $s = 144$: for $T = 100$, $\ln\frac{100}{99} = 0.01005$, and its logarithm is −4.60. $K = -0.780\cdot(0.577-4.600) = 3.14$. $Q_{100} = 341+3.14\cdot 144 = 793$ m³/s. Nobody has ever seen that. It's an estimate from nine years, and it could just as well be 600 or 1,100.

**With a short record, you're guessing.** So people look for older witnesses. On many old bridges and houses by a river, somebody has carved a line with a year next to it: that's how high it was. In caves and quiet side valleys, every great flood leaves a thin layer of fine sand, and bits of charcoal or leaves in it can be dated. In the Southwest, records like that go back 5,000 years. A flood that looks like a 500-year event in a list of 80 years may then turn out to have happened six times. The long memory of mud beats the short one of people.

## From rain to river

**Example 5.** 0.8 km² of meadow ($c = 0.2$) become a shopping center ($c = 0.85$). With 50 mm/h: 2.2 m³/s before and 9.4 after. The same rain, four times as much water, and it arrives faster, since it doesn't have to find its way through grass.

![Discharge against time after the same rain. In the countryside the curve is low and late; in the city it's high, pointed and early.](/figures/hydrograph-city.svg)

## When the past no longer fits

Warm air holds 7% more water vapor per degree. Heavy downpours increase accordingly. If a flood used to have $T = 100$ and its chance doubles, it's a 50-year flood now.

**Example 6.** Over 30 years, that's $1-0.98^{30} = 45\%$ instead of 26%. That's why zones on the map have to be redrawn. In Houston, the 100-year rain was raised from 330 to 430 mm in a day after Harvey.

## What helps?

- **Space for the river**: meadows that may flood, and levees moved back.
- **Holding back**: reservoirs, ponds, green roofs, soil that soaks up water.
- **Levees**: they help up to a certain height. Behind them, people feel safe and build more, and if one breaks, it's worse.
- **Warnings**: the cheapest of all. Twenty-four hours' notice cuts the damage by about a third.

**Is it worth it?** Multiply the damage by its chance.

**Example 7.** A flood with $T = 50$ causes \$80 million of damage: on average \$1.6 million a year. A levee for \$20 million that prevents it pays for itself after 12.5 years.

**Never drive into water.** Half a meter is enough to float a car, and most flood victims in the U.S. die in theirs.

## Your turn

**What does "100-year flood" mean?** Each year, there's a chance of 1% that it's reached or exceeded.

**Can two of them come in two years?** Yes. The river doesn't remember.

**How do you get the return period from a list of yearly maximums?** Rank them: T = (n + 1)/m.

**Why does a city make floods worse?** Water runs off asphalt quickly and almost completely.

**Why might old flood maps be wrong?** The climate and the land have changed since the measurements.

## What to take away

The return period T is one over the chance per year, and over n years, the chance of at least one flood is 1 − (1 − 1/T)ⁿ. A 100-year flood has a 26% chance in 30 years. You estimate T from ranked yearly maximums or Gumbel's formula, and the shorter the record, the less certain it is. Asphalt and a warmer climate make floods larger. Comparing damage times chance with the cost tells you which protection is worth it.
