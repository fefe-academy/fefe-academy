---
title: "Problems with Parabolas"
level: 2
subject: maths
unit: "H"
order: 12
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The highest point of a jump, the largest fence, the best price: wherever something gets bigger and then smaller again, look for the vertex."
---
If you sell lemonade for 10 cents, you'll sell a lot and earn almost nothing. If you ask for \$10, you'll earn nothing at all, because nobody comes. Somewhere between them there's a best price. The same goes for how you throw a ball, and for a fence with a fixed length. Too little's bad, and too much is bad. In the middle there's a top, and if it's a parabola, you know exactly where: at the vertex.

## The throw

**Example 1.** A ball's height after $t$ seconds is $h(t) = -5t^2 + 15t + 2$ (rounded, in meters).

- *Where does it start?* $h(0) = 2$ m.
- *When's it highest?* $t_V = \frac{-15}{-10} = 1.5$ s. $h(1.5) = -11.25 + 22.5 + 2 = 13.25$ m.
- *When does it land?* $-5t^2 + 15t + 2 = 0$: $t = \frac{15 + \sqrt{265}}{10} \approx 3.13$ s. The other solution's negative. That would be before the throw.
- *When's it at 12 m?* $5t^2 - 15t + 10 = 0$, $t^2 - 3t + 2 = 0$: after 1 s, going up, and after 2 s, coming down.

Notice how each question turns into something you know: the value at 0, the vertex, a zero, an equation.

## The fence

**Example 2.** A farmer has 60 m of fence and wants a rectangular field by the river, where no fence is needed. How should he build it, to get the largest area? Two sides of length $x$ go away from the river, so $60 - 2x$ is left for the third.

![A rectangular field beside a river. Two sides of length x run away from the water, and the side opposite is 60 minus 2x. Beside it, a small downward parabola of the area with its top at x equals 15.](/figures/riverfence.svg)

$$
A(x) = x(60 - 2x) = -2x^2 + 60x
$$

$x_V = \frac{-60}{-4} = 15$ m, and $A = 15 \cdot 30 = 450$ m². So it's 15 m by 30 m, twice as long as it's wide. If he'd built a square, 20 m by 20 m, he'd have only 400 m².

You can find the vertex without the formula, too. The zeros are 0 and 30, and the middle's 15.

## The best price

**Example 3.** At \$4, a school sells 200 pizza slices. For each 50 cents more, 20 fewer are sold. Which price brings in the most? Let $x$ be the number of 50-cent steps.

$$
R(x) = (4 + 0.5x)(200 - 20x)
$$

Zeros: $x = -8$ and $x = 10$. So the vertex is in the middle, at $x = 1$: a price of \$4.50, 180 slices, and \$810. That's only \$10 more than before. The parabola's flat at the top, so near the best price it hardly matters.

**Example 4.** But each slice costs the school \$1.50 to make. Now it's the profit that counts: $P(x) = (2.5 + 0.5x)(200 - 20x)$. Zeros: $-5$ and 10, so the middle's 2.5. Price \$5.25, 150 slices, and $3.75 \cdot 150 = \text{\textdollar}562.50$. Before, it was $2.5 \cdot 200 = \text{\textdollar}500$. With costs, the best price is always higher.

## Numbers

**Example 5.** Two numbers add up to 30. How large can their product get? $x(30 - x)$, zeros 0 and 30, vertex at 15: 225. When the sum's fixed, the product is largest if the two are **equal**. That's why, of all rectangles with the same perimeter, the square has the largest area.

**Example 6.** Find the number that's the most above its own square. $y = x - x^2$: zeros 0 and 1, vertex at $\frac{1}{2}$. It's $\frac{1}{2}$, and it's above its square by $\frac{1}{4}$.

## The basketball

**Example 7.** A player shoots from 2 m high. The hoop's 3.05 m high and 6 m away. The ball's highest point is 4 m high, when it's 3.5 m away from her. Does it go in? Vertex form: $y = a(x - 3.5)^2 + 4$. At $x = 0$: $2 = 12.25a + 4$, $a \approx -0.163$. At $x = 6$: $y = -0.163 \cdot 6.25 + 4 \approx 2.98$ m. It's 7 cm too low, so it hits the front of the rim. And with a highest point of 4.15 m? Then $a \approx -0.1755$ and $y(6) \approx 3.05$. In!

## When it isn't at the vertex

Always look at the domain. If the best price is \$4.37 but you only have quarters, compare the neighbors. If the vertex is at $x = 12.5$ people, try 12 and 13. And if the vertex lies outside of what's allowed, the best point is at the **edge**.

**Example 8.** In the fence problem, there's only room for 10 m away from the river. Then $x \leq 10$, and the area climbs all the way up to there: the best is $x = 10$, $A = 400$ m².

## A plan

Every problem here went the same way. What's supposed to be as large or as small as possible? Write it as a formula. If there are two letters in it, use the other fact in the text to get rid of one of them. Then it's a parabola, and you know where its vertex is. At the end, answer the question that was asked: sometimes that's the $x$, sometimes the $y$, and sometimes something else, such as the price.

## Your turn

**Where's the largest value of y = −x² + 10x?** At x = 5, and it's 25.

**How do you find the vertex from the zeros?** It's exactly in the middle between them.

**A ball's height is 20t − 5t². When does it land?** After 4 seconds: 5t(4 − t) = 0.

**Two numbers have the sum 18. What's their largest product?** 81. Both are 9.

**What do you do if the vertex isn't in the domain?** Look at the edge of the domain that's closest to it.

## What to take away

Something that grows and then shrinks often is a parabola, and its best value is at the vertex: −b/(2a), or the middle between the zeros. Write one quantity in terms of one x, and check that the answer's allowed.
