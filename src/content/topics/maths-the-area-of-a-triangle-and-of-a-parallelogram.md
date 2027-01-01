---
title: "The Area of a Triangle and of a Parallelogram"
level: 1
subject: maths
unit: "O"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Cut off one corner of a slanted shape, push it over to the other side, and you've got a rectangle. That one cut gives you two formulas that you'll use for the rest of your life."
---
A stack of cards on the table, seen from the front, is a rectangle. Push the stack so that it leans to one side. Now it's a parallelogram. You haven't added any cards, and you haven't taken any away. So has the area at the front changed? It can't have. The stack is still as long and still as **high** as before. Only its slanted edge has become longer, and the area doesn't care about that one.

## How do you find the area of a parallelogram?

Cut off the triangle on one side, along a height, and push it over to the other side. It fits exactly, and you've got a rectangle.

![A parallelogram with base b and height h. The triangle on its left side is cut off along the height and moved to the right side, so that a rectangle with the same base and the same height appears.](/figures/parallelogramcut.svg)

$$
 A = b \cdot h 
$$

The base is $b$, and $h$ is the **height**, perpendicular to it. It isn't the slanted side! That's the mistake that everybody makes at least once.

**Example 1.** A parallelogram has a base of 9 cm, a slanted side of 5 cm, and a height of 4 cm. $A = 9 \times 4 = 36$ cm². You don't need the 5 cm for the area, only for the perimeter: $2 \times (9 + 5) = 28$ cm.

**Example 2.** You can use **any** side as the base, if you take the height that belongs to it. In the same parallelogram, take the 5 cm side as the base. The area's still 36 cm², so that height is $36 \div 5 = 7.2$ cm.

**Example 3.** Four sticks of 10, 6, 10 and 6 cm are joined at the corners. Standing upright, they make a rectangle with 60 cm². If you push them over, the perimeter stays at 32 cm, but the height gets smaller. At a height of 3 cm, it's 30 cm². When they lie flat, it's zero. So the perimeter tells you nothing about the area.

## And of a triangle?

Take any triangle. Make a copy, turn it by half a turn, and put it against the original. You get a parallelogram, with the same base and the same height. So the triangle is half of it.

$$
 A = \frac{b \cdot h}{2} 
$$

**Example 4.** Base 12 cm, height 7 cm: $A = \frac{12 \times 7}{2} = 42$ cm².

**Example 5.** In a right triangle, the two legs are the base and the height. With 6 cm and 8 cm: 24 cm². You don't need the third side.

**Example 6.** In an obtuse triangle, the height may lie outside. Base 5 cm, and the top is 4 cm above the line of the base, but far off to the right. The area is still $\frac{5 \times 4}{2} = 10$ cm². Move the top along a line parallel to the base, as far as you like. The triangle gets long and thin, and its area never changes.

## Can you go backward?

Yes. Double the area first, and then divide.

$$
 h = \frac{2A}{b} 
$$

**Example 7.** A triangular sail has an area of 15 m², and it's 5 m wide at the bottom. How high is it? $2 \times 15 \div 5 = 6$ m.

**Example 8.** In a right triangle with sides of 9, 12 and 15 cm, how long is the height on the longest side? The area is $9 \times 12 \div 2 = 54$ cm². With 15 cm as the base: $2 \times 54 \div 15 = 7.2$ cm.

## What if you only know the three sides?

Then you can't see any height. But a Greek engineer named Heron wrote down a formula almost 2,000 years ago that does without one. First take half of the perimeter, and call it $s$:

$$
 s = \frac{a + b + c}{2}, \qquad A = \sqrt{s(s - a)(s - b)(s - c)} 
$$

**Example 9.** A piece of land has sides of 13 m, 14 m and 15 m. $s = 42 \div 2 = 21$. Then $A = \sqrt{21 \times 8 \times 7 \times 6} = \sqrt{7{,}056} = 84$ m². Surveyors like that one, since it's easy to walk along the sides of a field, and hard to find a height in the middle of the corn.

**Example 10.** *On the grid.* A triangle has the corners $(1, 1)$, $(7, 2)$ and $(3, 6)$. There's no level side. So draw a rectangle around it, from 1 to 7 and from 1 to 6: 30 squares. Now cut off three right triangles: $\frac{6 \times 1}{2} = 3$, $\frac{4 \times 4}{2} = 8$ and $\frac{2 \times 5}{2} = 5$. That leaves $30 - 16 = 14$ square units.

## Your turn

**Which length do you multiply by the base in a parallelogram?** The height that's perpendicular to it. The slanted side only counts for the perimeter.

**Why is a triangle half of a parallelogram?** Because two copies of it, one of them turned by half a turn, fit together to make one with the same base and height.

**A triangle has a base of 10 cm and an area of 35 cm². How high is it?** It's 7 cm high: twice the area is 70, and 70 divided by 10 is 7.

**What happens to the area if you move the top of a triangle parallel to its base?** Nothing at all. The base and the height stay the same, so the area does too.

**When do you use Heron's formula?** When you know the three sides of a triangle but none of its heights.

## What to take away

A parallelogram has the area base times height, because you can cut it and turn it into a rectangle. A triangle has half of that. The height is always perpendicular to the base, never the slanted side. To find a height, double the area and divide by the base.
