---
title: "Populations: Counting, Growth and Density"
level: 3
subject: biology
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How many fish are in the lake, if you can't see a single one? Catch some, mark them, catch again. Then find out why no species has taken over the world."
---
In 1944, the US Coast Guard brought 29 reindeer to St. Matthew Island in the Bering Sea, as emergency food for the men at a radio station. Then the war was over, and the men left. The reindeer stayed. There was lichen ten centimeters deep and not one wolf. In 1957, there were 1,350 of them. In 1963, there were 6,000. A biologist came back in 1966 and walked across the island. He found skeletons, everywhere. 42 were still alive, and there wasn't a single healthy male among them.

## Density

**Example 1.** 24 wolves live in 1,200 km²: $D = 0.02$ per km², so each has 50 km² to itself.

## Counting without counting

**1. Squares.** For plants and slow animals, you throw a frame of 1 m² at random and count what's in it.

**Example 2.** In 10 squares of 1 m², there are 4, 7, 2, 5, 6, 3, 8, 4, 5 and 6 dandelions. The average is 5.0. The meadow has 3,000 m². So there are about 15,000.

At random means at random. If you only put it where it's yellow, you get nonsense.

**2. Mark and recapture.** For animals that move around:

- catch some and mark them ($M$),
- let them go and wait until they've mixed,
- catch again ($C$), and count how many of these are marked ($R$).

The share of marked ones in the second catch is the same as in the whole population:

![Two pictures of a pond. On the left, some fish are caught and marked with a red dot. On the right, a second catch contains some marked and many unmarked fish.](/figures/mark-recapture.svg)

**Example 3.** 80 trout are marked. A week later, 60 are caught, and 12 of them are marked:

$$
N = \frac{80\cdot 60}{12} = 400
$$

It's only correct if nobody has come or gone in the meantime, the mark doesn't fall off, and it doesn't make the fish easier to catch.

## How a population grows

Births and immigration make it bigger, and deaths and emigration make it smaller.

**Exponential growth.** If there's enough of everything, each generation multiplies by the same factor:

$$
N_t = N_0\cdot q^t
$$

**Example 4. The reindeer.** From 29 to 1,350 in 13 years. What's the factor per year?

$$
q = \left(\frac{1350}{29}\right)^{1/13} = 1.34
$$

Growth of 34% a year: a doubling every $\frac{\log 2}{\log 1.34} = 2.4$ years.

**Logistic growth.** In the real world, food and space run out. The curve bends and levels off at the **carrying capacity K**.

![Two curves over time: a J-shaped one that shoots up, and an S-shaped one that levels off at a dashed line marked K. A third one overshoots the line and crashes.](/figures/growth-curves.svg)

**Example 5.** r = 0.4 per year, K = 1,000. How much is added in a year at N = 100, 500 and 900?

- 100: $0.4\cdot 100\cdot 0.9 = 36$
- 500: $0.4\cdot 500\cdot 0.5 = 100$
- 900: $0.4\cdot 900\cdot 0.1 = 36$

It grows fastest at **half** of the capacity. That matters for fishing: whoever keeps the stock at K/2 can take the most in the long run.

If a population **overshoots** K, as the reindeer did, it destroys its food, and it crashes.

## What holds it back

| Depends on density | Doesn't |
| --- | --- |
| food, space, disease, predators, stress | frost, drought, fire, floods |

The denser it gets, the harder the first ones hit. That's like a brake that works by itself.

## Two life plans

| | **r-strategists** | **K-strategists** |
| --- | --- | --- |
| offspring | very many | few |
| care | none | a lot |
| life | short | long |
| numbers | go up and down wildly | stay near K |
| examples | mice, flies, dandelions, cod | elephants, whales, oaks, people |

A cod lays up to 9 million eggs. On average, two of them have to grow up for the stock to remain the same.

**Survivorship curves** show this: in people, most die old. In birds, it's the same risk at any age. In cod, nearly all of them die in the first few days.

## Us

In 1800, there were 1 billion people, in 1960 3, and in 2022 8 billion. But the growth **rate** has been falling since 1968, from 2.1% to 0.9% a year. Where children survive, where there are schools for girls and doctors, families get smaller. The UN expects a peak of a good 10 billion in the 2080s.

## Your turn

**What's population density?** The number of individuals per area.

**How does mark and recapture work?** You mark some animals, let them mix and catch again. The share of marked ones tells you how large the population is.

**What's the carrying capacity?** The largest number that an environment can support in the long run.

**When does a population with logistic growth grow fastest?** At half of the carrying capacity.

**What's the difference between r- and K-strategists?** r-strategists have many offspring and give them no care. K-strategists have few and look after them.

## What to take away

Density is number per area. We estimate numbers with random squares or with mark and recapture, N = M·C/R. With unlimited resources, growth is exponential, and in reality, it levels off at the carrying capacity. It's fastest at half of it. Food, disease and predators brake harder the denser a population gets. Overshooting leads to a crash.
