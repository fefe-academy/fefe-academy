---
title: "Rising, Falling, Highest and Lowest"
level: 2
subject: maths
unit: "H"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Where does a graph climb, where does it fall, and how fast? Learn to describe a curve, find its peaks and valleys, and measure its average rate of change."
---
Two friends describe the same bike trip. "Nice, a hundred meters up," says one. "Horrible," says the other, "first we had to climb 300 meters, then we went down 200." They're both right. The first one only looked at the start and the end. The second one remembers every pedal stroke. If you want to describe a curve properly, you need both.

## Going from left to right

You read a graph like a sentence, from left to right.

- A function is **increasing** on an interval if the curve climbs there: bigger $x$, bigger $y$.
- It's **decreasing** if it falls: bigger $x$, smaller $y$.
- It's **constant** where it's flat.

![The height of a bike tour against the distance. It climbs from 200 to 500 meters between 0 and 10 kilometers, falls to 300 meters at 18 kilometers, stays flat until 22 and climbs to 400 at 30. The peak and the valley are marked.](/figures/bikeprofile.svg)

**Example 1.** The tour in the picture climbs on $(0, 10)$ and on $(22, 30)$, it falls on $(10, 18)$, and it's flat on $(18, 22)$. You always give those intervals in terms of $x$. It's **where** it happens that counts, and not how high you are.

## Peaks and valleys

- A **relative maximum** is a point that's higher than everything around it. A hill, even a small one.
- The **absolute maximum** is the highest point of all.
- It's the same with **relative** and **absolute minimum**, for valleys.

**Example 2.** On the tour, there's a relative maximum at kilometer 10, 500 m high, and it's the absolute one as well. The absolute minimum is at the start, with 200 m. The flat part between 18 and 22 km is the bottom of a valley, 300 m high. It's a relative minimum only, because the start's lower.

Be careful with the words. The maximum is the **height**, $y = 500$. It's reached **at** $x = 10$. If somebody asks "when was it warmest?", they want an $x$, and if they ask "how warm did it get?", they want a $y$.

At a maximum, a curve changes from rising to falling. At a minimum, it's the other way round. That's how you find them if you've only got a table.

| Time | 6:00 | 9:00 | 12:00 | 15:00 | 18:00 | 21:00 |
| --- | --- | --- | --- | --- | --- | --- |
| °C | 8 | 13 | 19 | 22 | 18 | 12 |

It climbs until about 15:00 and then falls. But careful, the real maximum may have been at 14:20. A table only shows what somebody measured.

## How fast does it change?

Between two points, the **average rate of change** is

$$
\frac{\text{change in } y}{\text{change in } x} = \frac{f(b) - f(a)}{b - a}
$$

**Example 3.** From 6:00 to 12:00 the temperature goes from 8 to 19 °C: $\frac{11}{6} \approx 1.8$ degrees per hour. From 15:00 to 21:00: $\frac{12 - 22}{6} \approx -1.7$ degrees per hour. Negative, because it's falling.

It always has a unit: the unit of $y$ per unit of $x$. Kilometers per hour, dollars per kilogram, people per year.

**Example 4.** $f(x) = x^2$. From 1 to 3: $\frac{9 - 1}{2} = 4$. From 3 to 5: $\frac{25 - 9}{2} = 8$. The steps in $x$ are the same, but the second one climbs twice as much. So the curve gets steeper and steeper. With a straight line, you'd get the same number everywhere.

**Example 5.** Average can hide a lot. The bike tour goes from 200 m to 400 m in 30 km, which makes about 6.7 m per kilometer on average. But on the first 10 km, it was 30 m per kilometer, and then $-25$. If you only look at the two ends, you'll miss the mountain.

## Telling the story of a graph

**Example 6.** The water level of a lake over a year, in meters: January 4.0, April 5.2, August 2.6, December 3.8. In words: "It rises until April, when it reaches its highest level, 5.2 m. Then it falls until August, at 0.65 m per month on average, to its lowest level, 2.6 m. In the fall, it recovers, but at the end of the year it's 20 cm lower than at the start." That's how you describe a graph: **where, how far, how fast**, and what it means.

## How many solutions?

One more thing that a drawing can tell you. How often does $f(x) = 350$ happen on the bike tour? Draw a horizontal line at 350 m and count: once on the way up, once on the way down, and once more on the last climb. So three times, and you know it without calculating anything.

## Your turn

**What does "decreasing on (2, 5)" mean?** While x goes from 2 to 5, y gets smaller and smaller.

**Can a relative maximum be lower than a relative minimum?** Yes, if they're in different places. A hill in a deep valley can be lower than a hollow high in the mountains.

**A function has f(2) = 7 and f(6) = 15. What's the average rate of change?** 2. That's 8 divided by 4.

**What does a negative rate of change mean?** At the end, the value's smaller than it was at the start.

**Which function has the same rate of change everywhere?** A linear one. Its graph is a straight line.

## What to take away

Read from left to right: increasing, decreasing or constant, always given as intervals of x. Peaks are maxima, and valleys are minima. The average rate of change is the change in y divided by the change in x, with its unit.
