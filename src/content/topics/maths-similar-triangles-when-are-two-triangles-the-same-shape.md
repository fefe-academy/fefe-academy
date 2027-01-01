---
title: "Similar Triangles: When Are Two Triangles the Same Shape?"
level: 1
subject: maths
unit: "P"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two equal angles, and you know that one triangle is an enlarged copy of the other. Learn the three tests for similar triangles and how to find a missing side with them."
---
Take a photo of a triangular road sign, and look at it on your phone. The sign is 90 cm wide, and on your screen it's 3 cm. All the lengths have shrunk. But what about the angles? They're still 60°. If the angles had shrunk too, it wouldn't look like a sign any longer. Two figures with the same shape but different sizes are called **similar**. For triangles, it's astonishingly easy to find out whether they are.

## What does similar mean?

Two triangles are similar if

- all matching **angles** are equal, and
- all matching **sides** are in the same ratio, $k$.

You write $\triangle ABC \sim \triangle DEF$. The number $k$ is the **scale factor**.

$$
 \frac{DE}{AB} = \frac{EF}{BC} = \frac{DF}{AC} = k 
$$

**Example 1.** A triangle has sides of 4, 6 and 7 cm. A similar one has 10 cm as its shortest side. $k = 10 \div 4 = 2.5$. So the others are $6 \times 2.5 = 15$ cm and $7 \times 2.5 = 17.5$ cm.

**Matching** sides lie across from equal angles. The shortest belongs to the shortest, and the longest to the longest. Triangles can be turned around or flipped over, so don't trust their position. Write the three sides in order of size, and the mix-ups are gone.

## How little do you need to know?

You don't have to check all three angles and all three sides. There are three tests, and one of them is enough.

| Test | What has to be true |
| --- | --- |
| AA | two angles are equal |
| SSS | all three sides are in the same ratio |
| SAS | two sides are in the same ratio, and the angle between them is equal |

**Two angles** are enough, because the third one is then 180° minus both, so it's equal as well. That's the test that you'll use most often.

![Three pairs of similar triangles, a small one and a large one each. In the first pair, two equal angles are marked, in the second pair all sides are labeled with the same ratio, in the third pair two sides and the angle between them are marked.](/figures/similartests.svg)

**Example 2.** One triangle has angles of 50° and 60°, another has 60° and 70°. Are they similar? The first one's third angle is 70°. The second one's is 50°. So both have 50°, 60° and 70°. Yes.

**Example 3.** Sides 6, 9, 12 and 8, 12, 16. $8 \div 6 = 1.333$, $12 \div 9 = 1.333$, $16 \div 12 = 1.333$. Similar. But 6, 9, 12 and 8, 11, 14? $11 \div 9 = 1.222$. Not similar, although each side is 2 longer. Adding the same amount changes the shape. Only multiplying keeps it.

**Example 4.** All equilateral triangles are similar to each other. So are all right isosceles ones. Right triangles in general aren't, but if they agree in **one** acute angle, they are, because both have 90° already.

## How do you find them in a drawing?

**A parallel line.** If you cut a triangle with a line that's parallel to one side, a small triangle is cut off at the top. It has the same angle at the top, and the other angles are corresponding angles between parallels. So it's similar to the whole.

**Example 5.** In the triangle $ABC$, $AB = 12$ cm, $AC = 15$ cm, $BC = 18$ cm. A line parallel to $BC$ cuts $AB$ at $D$, 4 cm from $A$. How long is the piece $DE$, and how far is $E$ from $A$? $k = 4 \div 12 = \frac{1}{3}$. $DE = 6$ cm, $AE = 5$ cm.

**Two crossing lines.** If two lines cross between two parallels, they make an hourglass out of two triangles. The angles at the crossing are vertical angles, and the others are alternate interior angles. So they're similar.

**Example 6.** In a trapezoid, the parallel sides are 15 cm and 10 cm. The diagonals cross, and cut each other in the ratio $15 : 10 = 3 : 2$. If one diagonal is 20 cm long, its pieces are 12 cm and 8 cm.

**The height in a right triangle.** It cuts the triangle into two smaller ones. Each of them shares an acute angle with the large one, and all three have a right angle. So all three are similar!

**Example 7.** A right triangle has legs of 15 and 20 cm and a hypotenuse of 25 cm. The height $h$ on the hypotenuse: in the large triangle, compare "leg 15 to hypotenuse 25". In the small one that has the 20 as its hypotenuse, the same place is taken by $h$. So $\frac{h}{20} = \frac{15}{25}$, and $h = 12$ cm.

## What about the areas?

If all lengths are multiplied by $k$, areas are multiplied by $k^2$.

**Example 8.** A triangle has an area of 20 cm². A similar one is 3 times as wide. Its area is $9 \times 20 = 180$ cm².

**Example 9.** Two similar triangles have areas of 32 cm² and 50 cm². The smaller one has a side of 8 cm. How long is the matching side? $k^2 = 50 \div 32 = 1.5625$, so $k = 1.25$, and the side is 10 cm.

**Example 10.** In Example 5, the small triangle at the top has $\frac{1}{9}$ of the area. So the trapezoid below it has $\frac{8}{9}$, although the cut was made at a third of the height. Keep that in mind when you share a triangular piece of cake, and when somebody offers you "just the tip".

## Your turn

**How many equal angles do you need to know that two triangles are similar?** Two are enough, because the third one follows from the sum of 180°.

**Sides 5, 7, 8 and 15, 21, 24: are the triangles similar?** Yes. All three ratios are 3, so that's the scale factor.

**If you make each side of a triangle 2 cm longer, is the new one similar?** Usually not. Only multiplying all sides by the same number keeps the shape.

**What does a parallel to one side cut off from a triangle?** A smaller triangle that's similar to the whole one.

**The scale factor is 4. How many times as big is the area?** It's 16 times as big, because areas grow with the square of the scale factor.

## What to take away

Similar triangles have equal angles, and their sides are in one fixed ratio k. Two equal angles are enough to know it. You find them at parallel lines, at crossing lines, and at the height of a right triangle. Areas grow with the square of k.
