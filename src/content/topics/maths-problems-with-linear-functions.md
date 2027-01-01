---
title: "Problems with Linear Functions"
level: 2
subject: maths
unit: "H"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Break-even points, candles, meeting trains and prices with steps: set up lines from stories and read the answers from where they cross."
---
A gym offers you a deal: "\$120 a year, and then only \$3 a visit!" The other gym next door takes \$8 a visit, and that's it. Which one's cheaper? It depends. And "it depends" is an annoying answer, unless you can say exactly **on what**, and where it flips. For that, you draw two lines and look for the place where they cross.

## The break-even point

**Example 1.** $A(x) = 3x + 120$ and $B(x) = 8x$. Set them equal: $5x = 120$, so $x = 24$. Up to 24 visits a year, B is cheaper. If you really go more often, take A. At 24, they both cost \$192.

![Two lines on a graph of cost against visits. One starts at 120 and climbs slowly, the other starts at zero and climbs quickly. They cross at 24 visits and 192 dollars. Left of it the second one is cheaper, right of it the first.](/figures/gymlines.svg)

You don't need to calculate to see which is cheaper on which side. At $x = 0$, B costs nothing, so B's cheaper on the left, and so A's cheaper on the right.

**Example 2.** Selling something. A student prints T-shirts. The machine costs \$350, each shirt costs \$6, and she sells them for \$13. Costs: $C = 6x + 350$. Income: $R = 13x$. She breaks even when $7x = 350$, at 50 shirts. Her **profit** is $P = 13x - (6x + 350) = 7x - 350$. With 80 shirts, that's \$210.

## When do they meet?

**Example 3.** Two towns are 260 km apart. At 9:00, a truck leaves A for B at 70 km/h. At 10:00, a car leaves B for A at 120 km/h. When and where do they meet? Let $t$ be the hours after 9:00, and measure everything **from A**.

- truck: $d = 70t$
- car: $d = 260 - 120(t - 1) = 380 - 120t$

$190t = 380$, so $t = 2$: at 11:00, 140 km from A. Check: by 11:00 the car has driven for 1 hour, 120 km, and $140 + 120 = 260$.

Two things were important there. Both are measured from the same place, and both use the same clock. The car's late, so it's got $t - 1$.

**Example 4.** Two candles. A is 24 cm high and burns 2 cm an hour. B is thicker, 18 cm, and burns 1.2 cm an hour. When are they the same height? $24 - 2t = 18 - 1.2t$: $0.8t = 6$, $t = 7.5$ hours, and both are 9 cm high. A goes out after 12 hours, B after 15.

## Prices with a bend

**Example 5.** Water costs \$1.50 per m³ for the first 20 m³, and \$4 for every m³ above that. That's two lines glued together:

$$
P(x) = \begin{cases} 1.5x & 0 \leq x \leq 20 \\ 30 + 4(x - 20) & x > 20 \end{cases}
$$

For 26 m³: $30 + 24 = \text{\textdollar}54$. You don't pay \$4 for all 26, only for the last 6. Lots of people get that wrong when they talk about taxes, too. If you get into a higher bracket, only the part above the limit is taxed more, so nobody loses money by earning a dollar more.

**Example 6.** And backward: a bill's \$82. How much water was it? That's more than \$30, so we're on the second piece: $30 + 4(x - 20) = 82$, $x - 20 = 13$, 33 m³.

## A line through real measurements

**Example 7.** Crickets chirp faster when it's warm. Somebody counted 76 chirps a minute at 16 °C and 132 at 24 °C. If it's linear: $m = \frac{56}{8} = 7$ chirps per degree, and $76 = 112 + b$ gives $b = -36$. So $N = 7T - 36$. If you hear 104 chirps, it's $T = \frac{140}{7} = 20$ °C. And at what temperature do they fall silent? $7T = 36$, at about 5 °C. That fits quite well with what people observe in real life.

## How to go about it

1. What are $x$ and $y$, with units?
2. Look for the start, $b$, and for "per" or "for each", $m$. Or look for two points.
3. Write the functions, all measured from the same place and with the same clock.
4. "The same", "meet", "break even": set them equal. "More than": which line's above?
5. Answer with units, and ask for which $x$ it's allowed.

## Does the line tell the truth?

A straight line's always a simplification. Nobody drives at exactly 70 km/h for two hours, and a candle burns a little faster in a draft. So when you've got your answer, ask how much you can trust it. If you've worked out that the gym pays off from 24 visits, and you think you'll go about 25 times, then it really doesn't matter which one you take. If you think you'll go 80 times, it does. The further you're away from the crossing point, the more certain you can be about the decision.

## Your turn

**What's a break-even point?** The place where costs and income are the same, or where two offers cost the same. There, the lines cross.

**One thing costs 5x + 40 and another 9x. Which is cheaper for small x?** The second one. At x = 0 it costs nothing, and the first costs 40.

**A car starts 2 hours later than the clock. What do you write for its time?** t − 2.

**What does the slope of a cost function mean?** What each additional piece costs.

**How do you get the profit?** Income minus costs, with parentheses around all of the costs.

## What to take away

Look for the start and for the "for each", write one line per offer or vehicle, and let them cross. Use one starting place and one clock. For prices with a bend, only the part above the limit costs more.
