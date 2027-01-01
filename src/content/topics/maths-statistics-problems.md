---
title: "Statistics Problems"
level: 3
subject: maths
unit: "J"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Mixed problems with everything: tables, spread, percentiles, clouds of dots. And a few charts and headlines that want to fool you."
---
"Nine out of ten dentists recommend our toothpaste." Who asked them? How many dentists were there? Ten? And could they name several brands at once? In that case, the other brands may also have had nine out of ten. In statistics, the calculation's rarely the problem. It's the question in front of it. So in this lesson, we'll calculate a lot, and we'll ask even more.

## A plan

1. What's being measured, and with whom? Is it a **sample**, or everybody?
2. Is it a number (**quantitative**) or a quality (**qualitative**)? You can't take the mean of eye colors.
3. Table, chart, parameters.
4. What does the result **mean**? Write a sentence, with the unit.

## Problem 1: the whole way

The battery life of 50 phones in hours:

| Hours | 8–12 | 12–16 | 16–20 | 20–24 | 24–28 |
| --- | --- | --- | --- | --- | --- |
| Phones | 4 | 11 | 19 | 12 | 4 |

Middles: 10, 14, 18, 22, 26. $\sum xf = 40 + 154 + 342 + 264 + 104 = 904$, $\bar x = 18.08$ h. $\sum x^2 f = 400 + 2156 + 6156 + 5808 + 2704 = 17224$. $\sigma = \sqrt{344.48 - 326.89} = 4.19$ h.

Median: the 25th of 50, in the third class: $16 + \frac{10}{19} \cdot 4 = 18.1$ h. It's almost equal to the mean, so the distribution's symmetrical.

"Up to 27 hours of battery life!" says the advertisement. And it's not even a lie. But "up to" means the best single phone, and you'll probably get one with 18.

![A histogram of the battery life with five classes. The mean at 18 hours is marked in the middle, and "up to 27 hours" is far out on the right.](/figures/batteryhist.svg)

## Problem 2: which one do you take?

Two bus lines to the airport. A: mean 40 min, $\sigma = 3$. B: mean 35 min, $\sigma = 10$. Your plane leaves in an hour from when you get on. It's about risk. For A, 60 minutes are $\frac{20}{3} = 6.7$ deviations away, practically impossible. For B, $\frac{25}{10} = 2.5$. That happens about once in 160 trips. And if there are only 45 minutes: A $z = 1.67$, B $z = 1$. Take A, though it's slower on average.

## Problem 3: the average that wasn't

A cyclist rides up a hill at 10 km/h and down the same way at 40 km/h. Average speed? Not 25! Say it's 20 km each way: 2 h and 0.5 h, so 40 km in 2.5 h: 16 km/h. He spends much more **time** at the slow speed, and so it counts for more.

## Problem 4: two tables that disagree

Two hospitals treat easy and difficult cases:

| | Easy, cured | Difficult, cured | Together |
| --- | --- | --- | --- |
| A | 95 of 100 (95%) | 540 of 900 (60%) | 635 of 1,000 (63.5%) |
| B | 810 of 900 (90%) | 50 of 100 (50%) | 860 of 1,000 (86%) |

A's better with the easy cases, **and** with the difficult ones. But all together, it looks much worse! It gets nearly all the difficult patients. This is called **Simpson's paradox**. So before you believe a total, ask what's mixed together in it.

## Problem 5: charts that lie

![The same two values, 48 and 50, drawn twice. On the left, the axis starts at 47 and the second bar looks three times as tall. On the right, it starts at 0, and they look almost the same.](/figures/lyingbars.svg)

- **Axis cut off.** 48% and 50%, drawn from 47 on: the second bar's three times as high.
- **Pictures that grow in both directions.** Twice the sales as a money bag that's twice as wide **and** twice as tall: four times the area.
- **Only the good part.** The price went up in June? Show only June.
- **Percentages without numbers.** "100% more accidents": from one to two.

## Problem 6: reading a cloud

For 30 apartments, size $x$ in m² and rent $y$: $\bar x = 70$, $\sigma_x = 20$, $\bar y = 840$, $\sigma_y = 250$, $r = 0.9$. $b = 0.9 \cdot \frac{250}{20} = 11.25$ per m². $y = 840 + 11.25(x - 70)$. An apartment of 90 m²: 1,065. Yours costs 1,300. Is that too much? The line explains 81%. The rest could be the view, the street or a greedy landlord. The line says: ask why.

## Who was asked?

**Example 1.** An online poll: "Do you use the internet every day?" 99% yes. Of course! The sample has to be like everybody else, and everybody must have the same chance of being in it. A random sample of 1,000 is better than two million people who pushed a button themselves.

**Example 2.** In the Second World War, planes came home with bullet holes in the wings. "Put more metal on the wings!" said the officers. The mathematician Abraham Wald said: "No. Put it where there are **no** holes." The planes that were hit there didn't come home. Always ask which data you **can't** see.

## Your turn

**Can you calculate the mean of eye colors?** No. They're qualities, so only the mode makes sense.

**You drive 30 km at 30 km/h and 30 km at 60 km/h. What's the average speed?** 60 km in 1.5 h: 40 km/h.

**What's wrong with a bar chart that starts at 47?** It makes small differences look huge.

**What's Simpson's paradox?** Something's better in every group, but worse in total, because the groups are mixed differently.

**When's a sample good?** If everybody had the same chance of being chosen, and if it's large enough.

## What to take away

First the question, then the calculation. Who was asked, what was left out, where does the axis start? After that, mean, σ, percentiles and r do their work in a few lines.
