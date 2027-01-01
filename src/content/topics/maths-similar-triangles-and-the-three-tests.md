---
title: "Similar Triangles and the Three Tests"
level: 2
subject: maths
unit: "I"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Same shape, different size. Learn three quick ways to know that two triangles are similar, and use the scale factor to find every missing side."
---
Two photos of the same house, one on a postage stamp and the other on a billboard. Every angle's the same, and every length is, let's say, 200 times as long. Nobody would say that these are two different houses. Mathematicians call figures like these **similar**, and it's a much stricter word than in everyday life. If you say your cousin's similar to you, a mathematician would take out a ruler.

## What similar means

Two figures are similar if

- all the matching **angles** are equal, and
- all the matching **sides** have the same quotient, the **scale factor** $k$.

For a triangle, you write $ABC \sim A'B'C'$. The order of the letters matters, because it says who belongs to whom.

![Two triangles with the same angles. The small one has the sides 4, 5 and 6, the large one 8, 10 and 12. Matching angles have the same color.](/figures/similarpair.svg)

**Example 1.** Sides of 4, 5, 6 and 8, 10, 12: $\frac{8}{4} = \frac{10}{5} = \frac{12}{6} = 2$. So $k = 2$.

With most shapes, you need both conditions. A square and a long rectangle have the same angles, and they aren't similar. But triangles are special. With them, a little information is already enough.

## Three tests

1. **AA:** two angles are equal. (Then the third one's equal as well, since they add up to 180°.)
2. **SSS:** all three pairs of sides have the same quotient.
3. **SAS:** two pairs of sides have the same quotient, and the angle **between** them is equal.

**Example 2. AA.** Triangle 1 has the angles 50° and 60°. Triangle 2 has 60° and 70°. Similar? The third angles are 70° and 50°. So both have 50°, 60° and 70°. Yes.

**Example 3. SSS.** 6, 9, 12 and 10, 15, 20. Sort them from short to long, then divide: $\frac{10}{6} = \frac{15}{9} = \frac{20}{12} = \frac{5}{3}$. Similar. And 3, 4, 5 and 6, 8, 11? $2, 2, 2.2$. No, close isn't good enough.

**Example 4. SAS.** Both triangles have an angle of 40°. In the first, the sides next to it are 6 and 10, and in the second, 9 and 15. $\frac{9}{6} = \frac{15}{10} = 1.5$. Similar.

Most of the time, you'll need AA. Look for parallel lines, for an angle that both triangles **share**, for right angles and for vertical angles.

## Finding a missing side

**Example 5.** Two triangles are similar. The first has the sides 5, 7 and 9, and the second one's longest side is 13.5. $k = \frac{13.5}{9} = 1.5$. The others are 7.5 and 10.5.

**Example 6.** An hourglass shape: two lines cross at $X$, and they're cut by two parallels. The top triangle has sides of 6 on the parallel and 4 and 5 on the lines. The bottom parallel is 15 long. The angles at $X$ are vertical angles, and the others are alternate angles, so it's AA. $k = \frac{15}{6} = 2.5$, and the lower pieces are 10 and 12.5. Watch out: the side that's on the top **left** belongs to the one on the bottom **right**.

## Inside a right triangle

Draw the height from the right angle onto the longest side. It cuts the triangle in two, and **all three** triangles are similar. Each has a right angle and shares one more angle with the big one.

![A right triangle with its height drawn onto the hypotenuse. The height is h, and it cuts the hypotenuse into the pieces p and q. The two small triangles are shown again beside it, turned so that you can see that they have the same shape.](/figures/threeright.svg)

From this come three handy formulas. With the hypotenuse $c$ cut into $p$ and $q$:

$$
h^2 = p \cdot q \qquad a^2 = c \cdot p \qquad b^2 = c \cdot q
$$

**Example 7.** The height cuts the hypotenuse into 4 cm and 9 cm. $h = \sqrt{36} = 6$ cm. The legs: $a = \sqrt{13 \cdot 4} \approx 7.2$ and $b = \sqrt{13 \cdot 9} \approx 10.8$.

And look what happens if you add the last two: $a^2 + b^2 = cp + cq = c(p + q) = c^2$. That's the Pythagorean theorem, proved in one line.

## Who belongs to whom?

The hardest thing about similar triangles isn't the calculation. It's finding out which sides belong together, especially when one of the triangles has been turned or flipped. There are two safe ways.

**By size.** The shortest side belongs to the shortest, and the longest to the longest. So sort them.

**By angles.** A side belongs to the one that's opposite the same angle. Mark equal angles with the same color. Then the side opposite the red angle in one triangle goes with the side opposite the red angle in the other.

**Example 8.** In one triangle, the sides 6, 8 and 11 are opposite the angles α, β and γ. In a similar one, the side opposite β is 12. So $k = \frac{12}{8} = 1.5$, the side opposite α is 9 and the one opposite γ is 16.5. It doesn't matter how crookedly the second triangle's been drawn. And if $k$ is smaller than 1, the second triangle's simply the smaller one.

And if $k = 1$? Then the triangles have the same size, too. They're called **congruent**, and you could lay one exactly on top of the other.

## Your turn

**When are two triangles similar by AA?** When two angles of one are equal to two angles of the other.

**Are triangles with 2, 3, 4 and 5, 7.5, 10 similar?** Yes. Every quotient is 2.5.

**Where must the angle be for SAS?** Between the two sides that you compare.

**Two triangles are similar with k = 3. How much bigger are the angles?** Not at all. Angles don't change, only lengths do.

**The height onto the hypotenuse cuts it into 2 and 8. How long is it?** 4, because 2 · 8 = 16.

## What to take away

Similar means equal angles and one scale factor for all sides. For triangles, AA, SSS or SAS is enough. Match the sides by the angles opposite them. In a right triangle, the height gives h² = pq.
