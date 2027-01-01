---
title: "Maximum and Minimum with the Derivative: First Problems"
level: 3
subject: maths
unit: "I"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "At the top of a hill, the ground is flat. That simple thought turns the derivative into the best tool there is for finding the largest, the cheapest or the strongest."
---
You've got a sheet of cardboard, 24 by 24 cm, and you want to make a box out of it, without a lid. Cut a square out of each corner, then fold up the sides. Small squares make a flat box. Large squares make a tall, thin tower. Somewhere in between, there's a box that holds the most popcorn. You could build twenty of them and count. Or you could ask where a certain curve is flat.

## Flat at the top

At a peak or in a dip, the tangent's horizontal. So:

$$
f'(x) = 0
$$

These places are called **critical points**. But careful: flat doesn't always mean peak. So you have to look at what happens on both sides.

![A curve with a peak, a flat place on a slope, and a dip. Under it, the sign of the derivative: plus before the peak, minus after it, plus after the dip.](/figures/signslope.svg)

| $f'$ before | $f'$ after | At this point |
| --- | --- | --- |
| + | − | maximum |
| − | + | minimum |
| + | + | neither, just a flat step |

**Example 1.** $f(x) = x^3 - 3x^2 - 9x + 7$. $f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$. Critical points $-1$ and 3. Signs of $f'$: $f'(-2) = 15$, $f'(0) = -9$, $f'(4) = 15$. So plus, minus, plus: a maximum at $(-1, 12)$ and a minimum at $(3, -20)$.

**Example 2.** $f(x) = x^3$: $f'(x) = 3x^2$ is zero at 0, but it's plus on both sides. So it's only a step. That's why you always check the signs.

## A plan for word problems

1. **Draw** it, and give the unknown a name.
2. What should be the largest or smallest? Write it as a formula. That's the **target**.
3. Are there two unknowns? Find a **condition** that connects them, and get rid of one.
4. Say which values are possible: the **domain**.
5. Differentiate, set it to zero, check the signs, and look at the **ends**, too.
6. Answer the question that was asked.

**Example 3.** The box. Squares with side $x$: $V = x(24 - 2x)^2 = 4x^3 - 96x^2 + 576x$, with $0 < x < 12$. $V' = 12x^2 - 192x + 576 = 12(x^2 - 16x + 48) = 12(x - 4)(x - 12)$. At 12, there's nothing left of the box. So $x = 4$: $V = 4 \cdot 16^2 = 1024$ cm³. Check on both sides: with 3, it's 972, and with 5, 980. Good.

![A square sheet with four small corner squares cut out, and the open box that is folded from it.](/figures/boxfold.svg)

**Example 4.** A farmer has 100 m of fence and a long straight river. She wants a rectangular field with the river as one side. Sides $x$, $x$ and $y$: $2x + y = 100$. Area $A = x(100 - 2x) = 100x - 2x^2$. $A' = 100 - 4x = 0$, $x = 25$, $y = 50$: 1,250 m². Twice as long as it's wide, and not a square, because the river's free.

**Example 5.** Two numbers add up to 12. When's $a^2b$ the largest? $b = 12 - a$: $f = 12a^2 - a^3$, $f' = 24a - 3a^2 = 3a(8 - a)$. $a = 8$, $b = 4$: 256.

**Example 6.** A can should hold 1 liter with as little metal as possible. $V = \pi r^2h = 1000$, so $h = \frac{1000}{\pi r^2}$. Metal: $S = 2\pi r^2 + 2\pi rh = 2\pi r^2 + \frac{2000}{r}$. $S' = 4\pi r - \frac{2000}{r^2} = 0$: $r^3 = \frac{500}{\pi}$, $r = 5.42$ cm, $h = 10.84$ cm. Exactly as high as it's wide! Real cans are often slimmer. They're easier to hold, and the lid's thicker than the side, so the real formula has one more number in it.

## Don't forget the ends

**Example 7.** $f(x) = x^3 - 12x$ on $[-3, 5]$. Critical: $\pm 2$, with $f(-2) = 16$ and $f(2) = -16$. But at the ends: $f(-3) = 9$ and $f(5) = 65$. So the largest value's 65, at the edge, where nothing's flat at all. Make a little table with all the candidates, then pick the biggest.

**Example 8.** A 20 cm wire is cut into two. One piece becomes a square, and the other a circle. When's the area together the **largest**? It has a minimum somewhere in the middle, but the maximum's at the edge: use the whole wire for the circle. That gives $\frac{400}{4\pi} = 31.8$ cm², and the square alone gives 25. The calculation with $f' = 0$ would've led you to the worst solution. So always ask: is it a maximum or a minimum?

You'll meet problems like these everywhere, and they're fun. Companies save metal with them, bees save wax, and light takes the fastest way. At school, the only difficult part's the first half, turning words into a formula. The derivative itself is two lines.

## Your turn

**What's true for the derivative at a maximum inside the domain?** It's zero, because the tangent is horizontal.

**$f'$ goes from minus to plus. What's there?** A minimum.

**Is there always an extreme where $f' = 0$?** No. $x^3$ has only a flat step at 0.

**Why do you have to look at the ends of the domain?** The largest or smallest value can be there, without any horizontal tangent.

**What do you do with two unknowns?** Find a condition that connects them, and replace one by the other.

## What to take away

Set f' to zero, check the signs on both sides, and compare with the ends. In word problems: a drawing, a target, a condition, a domain, and only then the derivative.
