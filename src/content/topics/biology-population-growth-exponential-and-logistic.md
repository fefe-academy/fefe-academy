---
title: "Population Growth: Exponential and Logistic"
level: 4
subject: biology
unit: "H"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One pair of rabbits, a whole continent, sixty years. Learn the two equations behind every boom, and find out how ecologists count animals that won't hold still."
---
On Christmas Day 1859, Thomas Austin let 24 rabbits run free on his land in Australia, because he missed hunting. "A few rabbits could do little harm," he's said to have said. Seven years later, 14,000 were shot on his land alone. By 1900, they'd crossed the continent. They ate the grass away from the sheep and the bark from the trees. Australia built a fence 1,800 km long, and the rabbits were already on the other side. By 1950, there were 600 million. Then a virus was released, and within two years, 99% of them were dead. The remaining 1% had been slightly more resistant. You already know how the story goes on.

## What changes a population?

$$
\Delta N = (\text{births} - \text{deaths}) + (\text{immigration} - \text{emigration})
$$

Per head, we call it the growth rate: $r = b - d$.

**Example 1.** In a herd of 500 deer, 120 fawns are born and 70 animals die. $b = 0.24$, $d = 0.14$, $r = 0.10$ per year.

## Model 1: without limits

If everybody has room and food, the growth is proportional to the number that are already there:

**Example 2. Austin's rabbits.** From 24 to 600 million in 91 years: $r = \frac{\ln(6\cdot 10^8/24)}{91} = 0.187$ per year on average: doubling every 3.7 years. In the beginning, it was much faster: with r = 1.0, doubling every 8 months.

## Model 2: the ceiling

Nothing grows forever. Every place has a **carrying capacity** K.

Look at the parenthesis. With few animals, it's almost 1: exponential. Half full: ½. Full: 0. That's the whole trick.

![Two curves of population against time: a J-shaped one that shoots up and an S-shaped one that levels off at K. Next to it, growth per year against N: an arch with its top at K/2.](/figures/logistic-growth.svg)

**Example 3. Worked out.** On an island, K = 800 goats, r = 0.50, $N_0 = 20$. How many after 10 years?

1. $(K-N_0)/N_0 = 780/20 = 39$.
2. $e^{-5} = 0.00674$; $39\cdot 0.00674 = 0.263$.
3. $N = 800/1.263 = 633$.

Without a ceiling, it'd be $20\,e^5 = 2{,}968$.

**Example 4. Where's growth the greatest?** At $K/2 = 400$: $0.5\cdot 400\cdot 0.5 = 100$ goats a year. To show it: $f(N) = rN-\frac{r}{K}N^2$, so $f'(N) = r-\frac{2r}{K}N = 0$ gives $N = K/2$.

**What holds them back?** **Density-dependent** factors get stronger the more there are: hunger, disease, predators, stress. **Density-independent** ones don't care: frost, fire, flood.

If a species overshoots, it can crash. On St. Matthew Island in the Bering Sea, there were 29 reindeer in 1944, 6,000 in 1963 and 42 in 1966. They'd eaten up the lichens, which need decades to grow back. So K isn't a law of nature. It's more like a bank account: whoever lives beyond their means for a while pulls the ceiling down on top of themselves.

## Two styles of living

| | r-strategists | K-strategists |
| --- | --- | --- |
| young | many, small | few, large |
| care | none | a lot |
| life | short | long |
| survival curve | most die young (type III) | most get old (type I) |
| examples | mosquitoes, cod, dandelions | elephants, whales, us |

![Three survivorship curves on a logarithmic axis against relative age: type I stays high and falls at the end (human), type II is a straight line (robin), type III drops at once (oyster).](/figures/survivorship-types.svg)

**Who's in danger?** K-strategists. If you take away two thirds of the mosquitoes, they're back in a month. With whales, it takes a century.

## Counting what runs away

**Quadrats** for plants: count in a few random squares and scale up.

**Capture and recapture** for animals:

**Example 5.** 60 voles are marked and released. A week later, 75 are caught, 15 with a mark: $N = 60\cdot 75/15 = 300$.

If marked animals avoid the traps because they didn't like it, R is too small, and N comes out too large. If they come back because of the cheese, it's the other way around.

**Us.** In 1963, we were growing by 2.3% a year: doubling in 30 years. Today, it's 0.8%, and the curve's bending. It's expected to peak at about 10 billion around 2080. Not because of hunger, but because women who can choose have fewer children. No other species has ever done that.

## Your turn

**What does r tell you?** How fast a population grows per head and unit of time: births minus deaths.

**What's the carrying capacity?** The largest number of individuals that a place can support in the long run.

**At what size does a logistic population grow fastest?** At half the carrying capacity.

**What's the difference between density-dependent and density-independent factors?** The first get stronger the more animals there are (hunger, disease). The second work no matter how many there are (frost, fire).

**How do you estimate the number of animals with marks?** You mark some, let them go, catch again and calculate N = M·C/R.

## What to take away

Every population would like to grow as a J, the world bends it into an S, and how many offspring you have depends on which part of the curve you've been living in.
