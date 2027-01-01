---
title: "Parabolas: Finding the Equation"
level: 3
subject: maths
unit: "H"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "From a picture or a few facts to the formula. Pick the right one of three forms, and a parabola gives you its equation in two lines."
---
A skateboard ramp's being built, and somebody has drawn the curve on a napkin: it's 4 m wide and 1.5 m deep, and it's a parabola. The carpenter needs the height every 20 cm, in numbers. He can't saw a napkin. So you have to find the formula that belongs to the drawing, and this is exactly the opposite of what you usually do.

## Three forms for three kinds of facts

| Form | Equation | Use it if you know |
| --- | --- | --- |
| vertex form | $y = a(x - h)^2 + k$ | the vertex $(h, k)$ |
| factored form | $y = a(x - r_1)(x - r_2)$ | the roots |
| standard form | $y = ax^2 + bx + c$ | any three points |

In each of them, one number stays open at the end, the $a$. It says how wide or narrow the parabola is, and whether it opens upward. To find it, put in **one more point**.

![Three small parabolas. In the first, the vertex and one point are marked, in the second, the two roots and one point, and in the third, three points.](/figures/threefacts.svg)

**Example 1.** The ramp. Put the vertex at the origin: $y = ax^2$. At the edge, 2 m from the middle, it's 1.5 m high: $1.5 = 4a$, $a = 0.375$. So $y = 0.375x^2$. At 20 cm: 1.5 cm high. At 1 m: 37.5 cm. The carpenter can start. You may put the axes wherever you like, so choose the place where the formula's the shortest.

**Example 2.** Vertex $(3, -2)$, through $(5, 6)$: $y = a(x - 3)^2 - 2$. $6 = 4a - 2$, $a = 2$. $y = 2(x - 3)^2 - 2$. Multiplied out: $2x^2 - 12x + 16$.

**Example 3.** Roots $-1$ and 4, through $(0, -8)$: $y = a(x + 1)(x - 4)$. $-8 = -4a$, $a = 2$.

**Example 4.** Through $(0, 3)$, $(1, 0)$ and $(4, 3)$. The first gives $c = 3$ for free. Then $a + b = -3$ and $16a + 4b = 0$, so $b = -4a$, $-3a = -3$, $a = 1$, $b = -4$. $y = x^2 - 4x + 3$.
But look twice: $(0, 3)$ and $(4, 3)$ are at the same height! So the axis is in the middle, at $x = 2$. Symmetry saves you half of the work.

## From one form to another

**Example 5.** $y = 2x^2 - 12x + 16$. Roots: $x^2 - 6x + 8 = 0$: 2 and 4, so $y = 2(x - 2)(x - 4)$. Vertex: in the middle, $x = 3$, $y = -2$: $y = 2(x - 3)^2 - 2$. One parabola, three coats. The $a$ is the same in all three.

The $x$ of the vertex is always $-\frac{b}{2a}$. Here, $\frac{12}{4} = 3$.

**Example 6.** Without roots, there's no factored form. $y = x^2 - 2x + 5$: discriminant $4 - 20 = -16$. But the vertex form always exists: $(x - 1)^2 + 4$. And now you can see why there aren't any roots: its lowest point's at height 4.

## From real life

**Example 7.** A water jet leaves the ground at $x = 0$ and comes down at $x = 6$ m. Its highest point's 4.5 m. $y = ax(x - 6)$. The top's in the middle, at 3: $4.5 = a \cdot 3 \cdot (-3)$, $a = -0.5$. So $y = -0.5x(x - 6)$. Does it clear a fence that's 2 m high and 1 m from the nozzle? $y(1) = 2.5$. Yes, by half a meter.

![The parabola of a water jet from 0 to 6 meters with its top at 3 meters across and 4.5 meters high. A fence 2 meters high stands at 1 meter.](/figures/waterarc.svg)

**Example 8.** A bridge has an arch 40 m wide and 10 m high. A boat with a mast of 8 m wants to pass. How wide's the place where there's enough room? With the top at the origin: $y = -\frac{10}{400}x^2 = -0.025x^2$. 8 m above the water is 2 m below the top: $0.025x^2 = 2$, $x = \pm 8.94$. So there's a lane of 17.9 m.

**Example 9.** A business sells 200 cups a day at a price of 3, and 150 at a price of 4. The demand's linear: $q = 350 - 50p$. The income's $E = p(350 - 50p) = -50p(p - 7)$. Now you can see the roots: nobody pays at $p = 0$, and nobody buys at $p = 7$. The best price's in the middle, 3.50. You don't even need the formula for the vertex.

Whenever you've found an equation, put in one of the points you started from, and one that you can read from the picture. If both fit, it's right. That takes less time than worrying about it.

**Example 10.** How can you tell from a table that it's a parabola? Look at the differences, and then at the **differences of the differences**. Take 5, 2, 1, 2, 5 for $x = 0, 1, 2, 3, 4$. The differences are $-3, -1, 1, 3$. Their differences are 2, 2, 2, always the same. With a line, the first differences are equal, and with a parabola, the second ones are. And this constant number's $2a$, if $x$ goes up in steps of 1. So $a = 1$, and the lowest value's at $x = 2$: $y = (x - 2)^2 + 1$.

One more warning. Not every curve that looks like a parabola is one. A hanging chain looks like it, and so does the top of a hill, or half of an ellipse. Before you trust your equation, test it with a fourth point. If that fits as well, and if there's a good reason for it, like gravity pulling evenly at a ball, then it's most likely a real one.

## Your turn

**You know the vertex and one other point. Which form do you take?** The vertex form, $y = a(x - h)^2 + k$.

**What does a negative $a$ mean?** The parabola opens downward.

**The roots are 2 and 10. Where's the axis of symmetry?** At $x = 6$, in the middle.

**Find $a$: $y = ax^2$ goes through $(3, 18)$.** $a = 2$.

**How many points do you need for a parabola if you know nothing else?** Three, and they mustn't be on one line.

## What to take away

Vertex, roots or three points: pick the form that uses what you know, and get the a from one more point. In every form, it's the same a.
