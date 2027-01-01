---
title: "Comparing Two Phone Plans: Problems with Linear Functions"
level: 1
subject: maths
unit: "L"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Which plan, which gym, which printer is cheaper? It always depends. Learn to turn offers into lines, to find the point where it flips, and to give somebody good advice."
---
"Only \$8 a month!" says one poster. "No monthly fee!" says the one next to it. In the small print, the first one costs 2 cents a minute, and the second one costs 10 cents. Which is cheaper? You can't say that in a word, and that's just what the people who made the posters are hoping for. But you've got everything you need: each offer is a straight line, and two lines show you the truth in a single picture.

## How do you turn an offer into a function?

Look for two things:

- What do you pay **once**, whatever happens? That's $b$.
- What do you pay **for each one**? That's $m$.

With $x$ for the minutes and $y$ for the dollars:

- Plan A: $y = 0.02x + 8$
- Plan B: $y = 0.10x$

Watch the units. It's 2 **cents**, and the 8 is in **dollars**. Put everything in dollars, or you'll get a very cheap phone.

## How do you compare them?

**With a table**, you see what happens for a few values.

| minutes | A | B |
| --- | --- | --- |
| 0 | \$8 | \$0 |
| 50 | \$9 | \$5 |
| 100 | \$10 | \$10 |
| 200 | \$12 | \$20 |
| 400 | \$16 | \$40 |

**With an equation**, you find exactly where they're equal:

$$
0.02x + 8 = 0.10x
$$

$$
8 = 0.08x, \quad x = 100
$$

**With a graph**, you see the whole story.

![Two lines of cost against minutes. Plan A starts at 8 dollars and rises slowly, plan B starts at zero and rises quickly. They cross at 100 minutes and 10 dollars.](/figures/phoneplans.svg)

So now you can give an honest answer: *If you talk for less than 100 minutes a month, take B. If you talk more, take A.* That's called the **break-even point**. And it makes sense: the plan with the higher start has to be flatter, or else nobody would ever take it.

## And with three offers?

**Example 1.** There's also plan C: a flat rate of \$15 for everything. It's a level line: $y = 15$.

- A and C: $0.02x + 8 = 15$, so $x = 350$.
- B and C: $0.10x = 15$, so $x = 150$.

Now go along the graph from left to right, and always stay on the **lowest** line. Up to 100 minutes it's B, from 100 to 350 it's A, and above 350 it's C. At 150 minutes, B and C cross as well, but nobody cares, because A is below both of them.

## Where else does it work?

**Example 2.** *Renting or buying?* Skis cost \$320 to buy, and \$35 a year for having them waxed. Renting costs \$75 a year. $320 + 35t = 75t$, so $40t = 320$ and $t = 8$. If you ski for more than 8 years, buy them. If your feet are still growing, rent.

**Example 3.** *Two printers.* One of them costs \$60, and each page costs 9 cents. The other one costs \$150, and a page costs 3 cents. $60 + 0.09p = 150 + 0.03p$, so $0.06p = 90$ and $p = 1{,}500$ pages. Somebody who prints 20 pages a month gets there after 75 months. By then, the printer will probably be broken. So the cheap one it is.

**Example 4.** *A hot one and a cold one.* A lake has 18° and cools down by 0.5° a day. Another one has 12° and warms up by 0.25° a day. When are they equally warm? $18 - 0.5d = 12 + 0.25d$. So $6 = 0.75d$ and $d = 8$ days, at 14°.

## When does a business start to make money?

Costs are a line, and income is a line. Where they cross, you've got your money back.

**Example 5.** You'd like to sell T-shirts. The machine costs \$240, and each shirt costs you \$6. You sell them for \$14. Costs: $C = 240 + 6x$. Income: $I = 14x$. $14x = 240 + 6x$, so $x = 30$. With the 31st shirt, you start earning. The profit is $P = 14x - (240 + 6x) = 8x - 240$, and that's another line. For 100 shirts it's \$560.

What if you raise the price to \$16? Then it's $10x = 240$, so 24 shirts are enough. But maybe fewer people will buy them. The line can't tell you that.

## How do you read two graphs in the same picture?

- Where one line is **above** the other, it has more: it costs more, it's hotter, it's farther ahead.
- The **vertical gap** between them is the difference. At 200 minutes, it's $20 - 12 = 8$ dollars.
- Where they **cross**, they're equal.
- The **steeper** one grows faster, even if it's still below.

**Example 6.** At which number of minutes does A cost exactly \$3 less than B? $0.10x - (0.02x + 8) = 3$. So $0.08x = 11$ and $x = 137.5$. After about 138 minutes.

## What should you think of besides the numbers?

The smallest number isn't always the best offer. Is there a contract for two years? Do unused minutes expire? Will you really go to the gym three times a week, or do you only think so in January? Gyms make a lot of their money from people who've done the math with the wrong $x$. So don't calculate with what you'd like to do. Calculate with what you did last month.

## Your turn

**An offer costs \$12 a month and \$0.50 for each use. What's the function?** $y = 0.5x + 12$.

**What's the break-even point?** The point where two lines cross, so that both offers cost the same.

**How do you find it exactly?** Set the two rules equal and solve for $x$.

**What does a flat rate look like in a graph?** Like a level line.

**In a graph of costs, the blue line is below the red one at $x = 20$. What does it mean?** For 20 units, the blue offer is cheaper.

## What to take away

Each offer is a line: what you pay once is b, and what you pay for each one is m. Set the two equal to find where it flips, and say who should take which. With several offers, follow the lowest line. Put everything in the same unit, and think about which x is really yours.
