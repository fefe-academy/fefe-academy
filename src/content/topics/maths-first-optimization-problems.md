---
title: "First Optimization Problems"
level: 4
subject: maths
unit: "I"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The largest area, the cheapest can, the shortest way: turn the question into a function, and look for the place where its derivative is zero."
---
A kid wants to get as far away from a bath as possible, and a mother wants the shortest way to the kid. A can should hold as much as possible and cost as little as possible. A cell phone plan, a bridge, the wing of a plane: the whole world's looking for the best. And nearly always, the best is at a place where the curve lies flat for a moment, before it goes the other way.

## The recipe

1. Draw it. Give names to the quantities.
2. Write down what should be largest or smallest. That's the **objective function**.
3. Look for a **condition** in the text, and use it to get rid of one variable.
4. In which interval does the variable make sense?
5. Set the derivative to zero.
6. Check that it's really a maximum or a minimum, and compare with the ends.
7. Answer the **question**.

## Rectangles

**Example 1.** With 60 m of fence, make a rectangular pen with the largest area. $2x + 2y = 60$: $y = 30 - x$. $A(x) = x(30 - x)$, $0 \le x \le 30$. $A' = 30 - 2x = 0$: $x = 15$, $y = 15$: 225 m². $A'' = -2 < 0$: a maximum.

**Example 2.** Now there's a river on one side, so you only need three sides: $2x + y = 60$: $A = x(60 - 2x)$: $A' = 60 - 4x$: $x = 15$, $y = 30$: 450 m². Twice as much! And it isn't a square anymore. The side along the river is as long as the other two together.

![A rectangular pen on a riverbank with the sides x and y, and next to it the graph of its area with the peak at x equals 15.](/figures/riverpen.svg)

## Boxes and cans

**Example 3.** From a sheet of 30 cm by 30 cm, you cut squares of side $x$ out of the corners and fold up an open box. $V = x(30 - 2x)^2$, $0 \le x \le 15$. $V' = (30 - 2x)^2 - 4x(30 - 2x) = (30 - 2x)(30 - 6x)$: $x = 5$ (at $x = 15$, there's nothing left). $V = 2000$ cm³.

**Example 4.** A can for 330 mL with as little metal as possible. $V = \pi r^2h = 330$: $h = \frac{330}{\pi r^2}$. $S = 2\pi r^2 + 2\pi rh = 2\pi r^2 + \frac{660}{r}$. $S' = 4\pi r - \frac{660}{r^2} = 0$: $r^3 = \frac{165}{\pi}$: $r = 3.74$ cm, $h = 7.49$ cm. So $h = 2r$: as tall as it's wide.

![The amount of metal of a can as a function of its radius: it falls, has its lowest point at 3.7 centimeters, and rises again.](/figures/cancost.svg)

Take a look at a real soda can. It's taller. So does the company not know how to differentiate? It does. But the lid's thicker than the wall, tall cans stack well, and a slim one fits into your hand. The mathematics was right, and the question was too simple.

## Distances

**Example 5.** Which point of $y = \sqrt x$ is closest to $(3, 0)$? $d^2 = (x - 3)^2 + x = x^2 - 5x + 9$. Minimize the **square**, since the root doesn't change the place: $2x - 5 = 0$: $x = 2.5$: $(2.5, 1.58)$. $d = 1.66$.

**Example 6.** A lifeguard at $A$, 30 m from the water on the sand, sees somebody in the water, 20 m from the shore and 50 m farther along. They run at 7 m/s and swim at 1.8 m/s. Time: $t(x) = \frac{\sqrt{900 + x^2}}{7} + \frac{\sqrt{400 + (50 - x)^2}}{1.8}$. $t' = 0$ means $\frac{\sin\alpha}{7} = \frac{\sin\beta}{1.8}$. Light does the same when it goes from air into water. With the computer: $x = 45.9$ m, 19.2 s. In a straight line, it'd be 21.8 s.

## Numbers and money

**Example 7.** Two positive numbers with the product 36 and the smallest possible sum: $S = x + \frac{36}{x}$: $1 - \frac{36}{x^2} = 0$: 6 and 6: 12. $S'' = \frac{72}{x^3} > 0$: a minimum.

**Example 8.** A movie theater sells 400 tickets at 8 dollars. For each dollar more, 25 people fewer come. $R = (8 + x)(400 - 25x)$: $R' = 200 - 50x = 0$: $x = 4$: 12 dollars, 300 people, 3,600 dollars instead of 3,200.

## Don't forget the ends

**Example 9.** A wire of 100 cm is cut into two. One piece is bent into a square, and the other into a circle. When's the total area the largest and when the smallest? $A(x) = \frac{x^2}{16} + \frac{(100 - x)^2}{4\pi}$. $A' = \frac x8 - \frac{100 - x}{2\pi} = 0$: $x = \frac{800}{2\pi + 8} = 56.0$ cm. But that's a **minimum**: 350 cm². The largest is at an end: everything into the circle: 796 cm². Whoever only sets the derivative to zero gives the worst answer here.

| Check with | Good for |
| --- | --- |
| $f''(x_0) < 0$ maximum, $> 0$ minimum | easy second derivatives |
| sign of $f'$ before and after | always |
| comparing values, with the ends | closed intervals |

## Your turn

**What's the objective function?** The quantity that should become as large or as small as possible.

**What do you need the condition for?** To get rid of one variable, so that only one is left.

**Which rectangle with a given perimeter has the largest area?** The square.

**Why may you minimize $d^2$ instead of $d$?** Because both have their smallest value at the same place.

**Where else can the largest value be, apart from where $f' = 0$?** At the ends of the interval.

## What to take away

Name the quantities, write down what should be best, use the condition to get down to one variable, and set the derivative to zero. Then check what you've found, look at the ends, and answer the question that was asked.
