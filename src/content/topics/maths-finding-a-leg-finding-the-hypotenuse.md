---
title: "Finding a Leg, Finding the Hypotenuse"
level: 1
subject: maths
unit: "P"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Add when you're looking for the longest side, subtract when you're looking for a short one. Learn to tell which is which before you calculate, and to check the result with a single look."
---
A firefighter's ladder is 13 m long. The foot of it has to stand 5 m away from the wall, or it might tip over. Does it reach a window at a height of 12 m? You can't try it out first when there's a fire. But it takes ten seconds to work out, if you know whether to add or to subtract. And that's exactly where most people go wrong.

## Which side are you looking for?

First find the **right angle**. The side across from it is the hypotenuse, $c$. Then ask whether you're looking for that one, or for a leg.

| You want | Do this |
| --- | --- |
| the hypotenuse | $c = \sqrt{a^2 + b^2}$, **add** |
| a leg | $a = \sqrt{c^2 - b^2}$, **subtract** |

Then check: the hypotenuse has to be longer than each leg, but shorter than both of them together.

![Two right triangles. On the left the legs 6 and 8 are known and the hypotenuse is wanted, so you add. On the right the hypotenuse 13 and one leg 5 are known and the other leg is wanted, so you subtract.](/figures/legorhyp.svg)

**Example 1.** Legs of 6 cm and 8 cm. $c = \sqrt{36 + 64} = \sqrt{100} = 10$ cm.

**Example 2.** The ladder. It's the hypotenuse, 13 m, and one leg is 5 m. $h = \sqrt{169 - 25} = \sqrt{144} = 12$ m. It reaches the window exactly.

If you'd added in Example 2, you'd have found $\sqrt{194} \approx 13.9$ m. So the ladder would reach higher than it's long. One look at the result shows you that it's nonsense.

## What if it doesn't come out even?

Usually it doesn't. Then leave the root as it is, or round at the very end.

**Example 3.** Legs of 4 cm and 7 cm: $c = \sqrt{16 + 49} = \sqrt{65} \approx 8.06$ cm.

**Example 4.** Hypotenuse 9 m, leg 4 m: $\sqrt{81 - 16} = \sqrt{65} \approx 8.06$ m. It's the same root, by chance, from a completely different triangle.

**Don't** pull the root apart. $\sqrt{36 + 64}$ isn't $6 + 8$. If it were, a detour would be just as long as the direct way.

Some triples of whole numbers are worth knowing, because they come up all the time:

| $a$ | $b$ | $c$ |
| --- | --- | --- |
| 3 | 4 | 5 |
| 5 | 12 | 13 |
| 8 | 15 | 17 |
| 7 | 24 | 25 |

You can also multiply them: 6-8-10, 30-40-50 and 1.5-2-2.5 are all the same triangle in other sizes.

**Example 5.** Legs of 27 m and 36 m. You could square them. Or you notice that $27 = 9 \times 3$ and $36 = 9 \times 4$. So $c = 9 \times 5 = 45$ m.

## Where are right triangles hiding?

**Example 6.** *In a rectangle.* The diagonal of a soccer field of 105 m by 68 m is $\sqrt{11{,}025 + 4{,}624} \approx 125.1$ m.

**Example 7.** *In an isosceles triangle.* Sides of 10, 10 and 12 cm. The height cuts the base in half, so there's a right triangle with a leg of 6 cm and a hypotenuse of 10 cm. $h = \sqrt{100 - 36} = 8$ cm, and the area is $12 \times 8 \div 2 = 48$ cm².

**Example 8.** *In an equilateral triangle* with the side $s$: $h = \sqrt{s^2 - \frac{s^2}{4}} = \frac{\sqrt{3}}{2} s \approx 0.866 \, s$. With $s = 20$ cm it's 17.3 cm.

**Example 9.** *In a square.* The diagonal of a square with the side $s$ is $\sqrt{2} \, s \approx 1.414 \, s$. A square table of 80 cm measures 113 cm from corner to corner. That's why it doesn't fit through a door of 90 cm if you turn it the wrong way.

**Example 10.** *Between two points on a grid.* From $(1, 2)$ to $(7, 10)$ you go 6 to the right and 8 up. These are the legs, so the distance is 10. In general:

$$
 d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} 
$$

**Example 11.** *In a circle.* A chord is 24 cm long, and the circle has a radius of 13 cm. How far is the chord from the center? The perpendicular from the center halves the chord. So there's a leg of 12 cm and a hypotenuse of 13 cm. The distance is $\sqrt{169 - 144} = 5$ cm.

## Your turn

**How do you find a leg if you know the hypotenuse and the other leg?** Square both, subtract the leg's square from the hypotenuse's square, and take the root.

**A right triangle has legs of 9 and 12. How long is the hypotenuse?** It's 15. This is the triple 3-4-5, multiplied by 3.

**Somebody finds a hypotenuse that's shorter than one leg. What went wrong?** They subtracted instead of adding. The hypotenuse is always the longest side.

**Is $\sqrt{a^2 + b^2}$ the same as $a + b$?** No. With 3 and 4 the root gives 5, but the sum is 7.

**How long is the diagonal of a square with a side of 10 cm?** It's about 14.1 cm, the side times the root of 2.

## What to take away

Find the right angle first. If you want the hypotenuse, add the squares, and if you want a leg, subtract. The result has to be longer than each leg but shorter than both together. Right triangles are hiding in rectangles, in isosceles triangles, in circles, and between any two points on a grid.
